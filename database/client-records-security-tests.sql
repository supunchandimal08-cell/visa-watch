-- Run after client-records-schema.sql and client-records-hardening.sql
-- in the company-owned Supabase SQL Editor as project administrator.
-- Configuration assertions only; separate browser/API tests are still mandatory.
do $$
declare
  t text;
  tr text;
  v_definition text;
  tbls text[] := array['team_members','client_records','client_checklist_items','client_record_audit','course_verification_records'];
  triggers text[] := array['guard_client_record_changes','guard_client_checklist_changes','audit_client_record_changes','audit_client_checklist_changes','set_client_record_updated_at','guard_team_member_changes','guard_course_record_changes','set_course_record_updated_at'];
begin
  foreach t in array tbls loop
    if to_regclass('public.'||t) is null then raise exception 'FAIL missing table public.%',t; end if;
    if not exists(select 1 from pg_class where oid=to_regclass('public.'||t) and relrowsecurity) then
      raise exception 'FAIL RLS disabled on public.%',t;
    end if;
    if has_table_privilege('anon','public.'||t,'SELECT')
       or has_table_privilege('anon','public.'||t,'INSERT')
       or has_table_privilege('anon','public.'||t,'UPDATE')
       or has_table_privilege('anon','public.'||t,'DELETE') then
      raise exception 'FAIL anon has table privilege on public.%',t;
    end if;
  end loop;

  if has_table_privilege('authenticated','public.team_members','DELETE') then
    raise exception 'FAIL authenticated can delete team_members';
  end if;
  if not has_table_privilege('authenticated','public.team_members','SELECT')
     or not has_table_privilege('authenticated','public.team_members','INSERT')
     or not has_table_privilege('authenticated','public.team_members','UPDATE')
     or not has_table_privilege('authenticated','public.client_record_audit','SELECT')
     or not has_table_privilege('authenticated','public.course_verification_records','SELECT')
     or not has_table_privilege('authenticated','public.course_verification_records','INSERT')
     or not has_table_privilege('authenticated','public.course_verification_records','UPDATE')
     or not has_table_privilege('authenticated','public.course_verification_records','DELETE') then
    raise exception 'FAIL required authenticated table grants are missing';
  end if;
  if has_table_privilege('authenticated','public.client_record_audit','INSERT')
     or has_table_privilege('authenticated','public.client_record_audit','UPDATE')
     or has_table_privilege('authenticated','public.client_record_audit','DELETE') then
    raise exception 'FAIL authenticated can mutate audit rows directly';
  end if;
  if not has_table_privilege('authenticated','public.client_records','SELECT')
     or not has_table_privilege('authenticated','public.client_records','INSERT')
     or not has_table_privilege('authenticated','public.client_records','UPDATE')
     or not has_table_privilege('authenticated','public.client_checklist_items','SELECT')
     or not has_table_privilege('authenticated','public.client_checklist_items','INSERT')
     or not has_table_privilege('authenticated','public.client_checklist_items','UPDATE') then
    raise exception 'FAIL required authenticated client/checklist grants missing';
  end if;

  if has_function_privilege('anon','public.vw_is_active_member()','EXECUTE')
     or has_function_privilege('anon','public.vw_is_admin()','EXECUTE') then
    raise exception 'FAIL anon can execute team membership helper functions';
  end if;
  if not has_function_privilege('authenticated','public.vw_is_active_member()','EXECUTE')
     or not has_function_privilege('authenticated','public.vw_is_admin()','EXECUTE') then
    raise exception 'FAIL authenticated cannot execute required membership helper functions';
  end if;
  if has_function_privilege('anon','public.vw_set_client_updated_at()','EXECUTE')
     or has_function_privilege('authenticated','public.vw_set_client_updated_at()','EXECUTE')
     or has_function_privilege('anon','public.set_course_record_updated_at()','EXECUTE')
     or has_function_privilege('authenticated','public.set_course_record_updated_at()','EXECUTE') then
    raise exception 'FAIL browser role can execute a timestamp trigger helper';
  end if;
  if has_function_privilege('anon','public.vw_audit_client_changes()','EXECUTE')
     or has_function_privilege('authenticated','public.vw_audit_client_changes()','EXECUTE') then
    raise exception 'FAIL browser role can execute audit writer';
  end if;
  foreach t in array ARRAY['vw_guard_client_record_changes()','vw_guard_client_checklist_changes()','vw_guard_team_member_changes()'] loop
    if has_function_privilege('anon','public.'||t,'EXECUTE')
       or has_function_privilege('authenticated','public.'||t,'EXECUTE') then
      raise exception 'FAIL browser role can execute trigger-only function %',t;
    end if;
  end loop;

  if (select count(*) from pg_policies where schemaname='public' and tablename=any(tbls)) < 15 then
    raise exception 'FAIL expected RLS policies missing';
  end if;
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='client_record_audit'
      and cmd='SELECT' and policyname='Only admins read client audit') then
    raise exception 'FAIL admin-only audit read policy missing';
  end if;
  if exists(select 1 from pg_policies where schemaname='public' and tablename='client_record_audit'
      and cmd in ('INSERT','UPDATE','DELETE','ALL')) then
    raise exception 'FAIL direct audit mutation policy exists';
  end if;


  if not exists(select 1 from pg_policies where schemaname='public'
      and tablename='course_verification_records' and cmd='SELECT'
      and policyname='Active VisaWatch members read course records')
     or not exists(select 1 from pg_policies where schemaname='public'
      and tablename='course_verification_records' and cmd='INSERT'
      and policyname='Active VisaWatch members add course records')
     or not exists(select 1 from pg_policies where schemaname='public'
      and tablename='course_verification_records' and cmd='UPDATE'
      and policyname='Active VisaWatch members update course records')
     or not exists(select 1 from pg_policies where schemaname='public'
      and tablename='course_verification_records' and cmd='DELETE'
      and policyname='Only VisaWatch admins delete course records') then
    raise exception 'FAIL shared course-record active-member/admin policies missing';
  end if;
  if has_function_privilege('anon','public.vw_guard_course_record_changes()','EXECUTE')
     or has_function_privilege('authenticated','public.vw_guard_course_record_changes()','EXECUTE') then
    raise exception 'FAIL browser role can execute course-record trigger guard';
  end if;

  foreach tr in array triggers loop
    if not exists(select 1 from pg_trigger tg join pg_class c on c.oid=tg.tgrelid
      join pg_namespace n on n.oid=c.relnamespace
      where n.nspname='public' and tg.tgname=tr and not tg.tgisinternal and tg.tgenabled<>'D') then
      raise exception 'FAIL trigger missing or disabled: %',tr;
    end if;
  end loop;
  -- Verify that installed trigger functions actually enforce field-level provenance.
  v_definition := lower(pg_get_functiondef('public.vw_guard_client_record_changes()'::regprocedure));
  if position('new.created_by is distinct from auth.uid()' in v_definition) = 0
     or position('new.created_by is distinct from old.created_by' in v_definition) = 0
     or position('new.id is distinct from old.id' in v_definition) = 0
     or position('new.assigned_to is distinct from old.assigned_to' in v_definition) = 0
     or position('not public.vw_is_admin()' in v_definition) = 0
     or position('new.consent_recorded_at := now()' in v_definition) = 0
     or position('new.consent_recorded_at := old.consent_recorded_at' in v_definition) = 0
     or position('new.created_at := now()' in v_definition) = 0
     or position('client record creation timestamp cannot be changed' in v_definition) = 0 then
    raise exception 'FAIL client-record trigger does not protect creator, id, assignment, creation time and consent timestamp provenance';
  end if;

  v_definition := lower(pg_get_functiondef('public.vw_guard_client_checklist_changes()'::regprocedure));
  if position('new.created_by is distinct from auth.uid()' in v_definition) = 0
     or position('new.created_by is distinct from old.created_by' in v_definition) = 0
     or position('new.client_record_id is distinct from old.client_record_id' in v_definition) = 0
     or position('new.checked_by := auth.uid()' in v_definition) = 0
     or position('new.checked_at := now()' in v_definition) = 0
     or position('new.created_at := now()' in v_definition) = 0
     or position('checklist creation timestamp cannot be changed' in v_definition) = 0 then
    raise exception 'FAIL checklist trigger does not protect creator, parent linkage, creation time and verification provenance';
  end if;

  v_definition := lower(pg_get_functiondef('public.vw_set_client_updated_at()'::regprocedure));
  if position('new.updated_at := now()' in v_definition) = 0
     or position('new.updated_by := auth.uid()' in v_definition) = 0 then
    raise exception 'FAIL client updated_at/updated_by provenance trigger is incomplete';
  end if;

  v_definition := lower(pg_get_functiondef('public.vw_audit_client_changes()'::regprocedure));
  if position('changed_fields' in v_definition) = 0
     or position('old_values' in v_definition) > 0
     or position('new_values' in v_definition) > 0 then
    raise exception 'FAIL client audit function must store changed field names, not old/new values';
  end if;

  -- Assert the named client and checklist access policies are present with
  -- the expected commands. A generic policy count alone can hide a missing rule.
  if not exists(select 1 from pg_policies where schemaname='public' and tablename='team_members'
      and policyname='Members can read own membership or admins all' and cmd='SELECT')
     or not exists(select 1 from pg_policies where schemaname='public' and tablename='team_members'
      and policyname='Admins manage team membership' and cmd='ALL')
     or not exists(select 1 from pg_policies where schemaname='public' and tablename='client_records'
      and policyname='Active team read assigned or created cases' and cmd='SELECT')
     or not exists(select 1 from pg_policies where schemaname='public' and tablename='client_records'
      and policyname='Active counsellors create own cases' and cmd='INSERT')
     or not exists(select 1 from pg_policies where schemaname='public' and tablename='client_records'
      and policyname='Assigned counsellor creator or admin update cases' and cmd='UPDATE')
     or not exists(select 1 from pg_policies where schemaname='public' and tablename='client_records'
      and policyname='Only admins delete cases' and cmd='DELETE')
     or not exists(select 1 from pg_policies where schemaname='public' and tablename='client_checklist_items'
      and policyname='Team read checklist for accessible cases' and cmd='SELECT')
     or not exists(select 1 from pg_policies where schemaname='public' and tablename='client_checklist_items'
      and policyname='Team add checklist for accessible cases' and cmd='INSERT')
     or not exists(select 1 from pg_policies where schemaname='public' and tablename='client_checklist_items'
      and policyname='Team update checklist for accessible cases' and cmd='UPDATE')
     or not exists(select 1 from pg_policies where schemaname='public' and tablename='client_checklist_items'
      and policyname='Only admins delete checklist items' and cmd='DELETE') then
    raise exception 'FAIL one or more expected team, client-record or checklist RLS policies are missing';
  end if;

  raise notice 'PASS: RLS, grants, audit restrictions, policies and integrity triggers configured.';
end $$;

-- A PASS here does not test row isolation between users. Follow
-- database/SECURITY-TEST-PLAN.md using synthetic TEST-* records only.
