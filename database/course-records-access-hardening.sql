-- VisaWatch shared course-record access hardening
-- Prerequisite: run database/client-records-schema.sql first so the
-- team_members allow-list and vw_is_active_member()/vw_is_admin() exist.
-- Then run database/supabase-schema.sql, followed by this migration.
-- Disable Supabase public sign-ups in Authentication settings as well.
-- RLS is still the enforcement boundary; UI sign-up removal is not security.

drop policy if exists "Authenticated team can read course records"
  on public.course_verification_records;
drop policy if exists "Authenticated team can add course records"
  on public.course_verification_records;
drop policy if exists "Authenticated team can update course records"
  on public.course_verification_records;
drop policy if exists "Authenticated team can delete course records"
  on public.course_verification_records;

drop policy if exists "Active VisaWatch members read course records"
  on public.course_verification_records;
create policy "Active VisaWatch members read course records"
  on public.course_verification_records
  for select to authenticated
  using (public.vw_is_active_member());

drop policy if exists "Active VisaWatch members add course records"
  on public.course_verification_records;
create policy "Active VisaWatch members add course records"
  on public.course_verification_records
  for insert to authenticated
  with check (
    public.vw_is_active_member()
    and created_by = auth.uid()
  );

drop policy if exists "Active VisaWatch members update course records"
  on public.course_verification_records;
create policy "Active VisaWatch members update course records"
  on public.course_verification_records
  for update to authenticated
  using (public.vw_is_active_member())
  with check (public.vw_is_active_member());

drop policy if exists "Only VisaWatch admins delete course records"
  on public.course_verification_records;
create policy "Only VisaWatch admins delete course records"
  on public.course_verification_records
  for delete to authenticated
  using (public.vw_is_admin());


-- Protect course-record identity and update provenance. The reviewer label is
-- descriptive text only; it is not an authenticated identity or audit proof.
create or replace function public.vw_guard_course_record_changes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.vw_is_active_member() then
    raise exception 'An active VisaWatch team account is required';
  end if;

  if tg_op = 'INSERT' then
    if new.created_by is distinct from auth.uid() then
      raise exception 'created_by must match the signed-in user';
    end if;
  else
    if new.id is distinct from old.id then
      raise exception 'Course record id cannot be changed';
    end if;
    if new.created_by is distinct from old.created_by then
      raise exception 'created_by cannot be changed';
    end if;
  end if;

  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end;
$$;

revoke all on function public.vw_guard_course_record_changes() from public;

drop trigger if exists guard_course_record_changes
  on public.course_verification_records;
create trigger guard_course_record_changes
before insert or update on public.course_verification_records
for each row execute function public.vw_guard_course_record_changes();


-- Explicit Data API grants for the shared course-research table.
-- RLS policies further restrict these operations to active team members;
-- only admins pass the DELETE policy.
revoke all on table public.course_verification_records from anon, authenticated;
grant select, insert, update, delete on table public.course_verification_records to authenticated;

-- Revoke direct execution from the base-schema timestamp trigger helper.
revoke all on function public.set_course_record_updated_at() from public, anon, authenticated;

-- Trigger-only provenance guard must not be callable as a browser RPC.
revoke all on function public.vw_guard_course_record_changes() from public, anon, authenticated;

comment on table public.course_verification_records is
  'Shared VisaWatch course research. Access requires an active team_members allow-list entry; deletion is admin-only. Human verification is required before counselling use.';
