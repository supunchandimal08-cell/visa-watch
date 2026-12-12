-- VisaWatch client-record workflow hardening
-- Run only after database/client-records-schema.sql in the company-owned project.
-- This migration prevents inactive/non-team assignment and counsellor self-reassignment.
-- It does not replace browser/RLS testing or management/privacy approval.

create or replace function public.vw_guard_client_record_changes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    if new.created_by is distinct from auth.uid() then
      raise exception 'created_by must match the signed-in user';
    end if;
  else
    if new.created_by is distinct from old.created_by then
      raise exception 'created_by cannot be changed';
    end if;
    if new.id is distinct from old.id then
      raise exception 'client record id cannot be changed';
    end if;
    if new.assigned_to is distinct from old.assigned_to
       and not public.vw_is_admin() then
      raise exception 'Only an admin can reassign a client record';
    end if;
    -- Preserve the original server timestamp unless the staff confirmation changes.
    -- Browser-supplied consent timestamps are never trusted.
    if new.consent_method is distinct from old.consent_method then
      if nullif(btrim(new.consent_method), '') is not null then
        new.consent_recorded_at := now();
      else
        new.consent_recorded_at := null;
      end if;
    else
      new.consent_recorded_at := old.consent_recorded_at;
    end if;
  end if;

  if tg_op = 'INSERT' then
    if nullif(btrim(new.consent_method), '') is not null then
      new.consent_recorded_at := now();
    else
      new.consent_recorded_at := null;
    end if;
  end if;

  if new.assigned_to is not null and not exists (
    select 1
    from public.team_members tm
    where tm.user_id = new.assigned_to
      and tm.is_active = true
  ) then
    raise exception 'assigned_to must be an active VisaWatch team member';
  end if;

  return new;
end;
$$;

revoke all on function public.vw_guard_client_record_changes() from public;

drop trigger if exists guard_client_record_changes on public.client_records;
create trigger guard_client_record_changes
before insert or update on public.client_records
for each row execute function public.vw_guard_client_record_changes();

comment on function public.vw_guard_client_record_changes() is
  'Validates active team assignment and protects client-record creator and assignment provenance.';

-- Protect checklist item provenance as well as the parent client record.
-- A checklist item cannot be moved to another case or have its creator rewritten.
-- The checked_by field can only identify the currently authenticated staff member.
create or replace function public.vw_guard_client_checklist_changes()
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
      raise exception 'Checklist created_by must match the signed-in user';
    end if;
    if new.checked_by is not null and new.checked_by is distinct from auth.uid() then
      raise exception 'checked_by must match the signed-in user';
    end if;
  else
    if new.id is distinct from old.id then
      raise exception 'Checklist item id cannot be changed';
    end if;
    if new.created_by is distinct from old.created_by then
      raise exception 'Checklist created_by cannot be changed';
    end if;
    if new.client_record_id is distinct from old.client_record_id then
      raise exception 'A checklist item cannot be moved to another client record';
    end if;
    if new.checked_by is distinct from old.checked_by
       and new.checked_by is distinct from auth.uid() then
      raise exception 'checked_by must identify the signed-in reviewer';
    end if;
  end if;

  -- Verification must be attributed to the signed-in reviewer and timestamped
  -- by the database whenever an item becomes Verified or its verification is changed.
  if new.item_status = 'Verified' then
    if tg_op = 'INSERT'
       or old.item_status is distinct from new.item_status
       or new.checked_at is distinct from old.checked_at
       or new.checked_by is distinct from old.checked_by then
      new.checked_by := auth.uid();
      new.checked_at := now();
    end if;
  else
    new.checked_by := null;
    new.checked_at := null;
  end if;

  return new;
end;
$$;

revoke all on function public.vw_guard_client_checklist_changes() from public;

drop trigger if exists guard_client_checklist_changes on public.client_checklist_items;
create trigger guard_client_checklist_changes
before insert or update on public.client_checklist_items
for each row execute function public.vw_guard_client_checklist_changes();

comment on function public.vw_guard_client_checklist_changes() is
  'Protects checklist creator, parent case linkage and reviewer identity.';


-- Ensure update provenance is assigned by the database on both insert and update.
create or replace function public.vw_set_client_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end;
$$;

drop trigger if exists set_client_record_updated_at on public.client_records;
create trigger set_client_record_updated_at
before insert or update on public.client_records
for each row execute function public.vw_set_client_updated_at();
