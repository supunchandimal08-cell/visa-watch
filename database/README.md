# VisaWatch shared course research database

This folder contains the starter PostgreSQL schema for a future shared course-research workspace.

## Important status

- The current website still saves course records in the current browser only.
- Adding this SQL file does **not** connect the website to a database.
- Do not enter client passport, bank, medical, or other sensitive personal data.
- A database should not be used for live company records until authentication, access controls, backups, and a privacy review are completed.

## Setup steps

This is a pre-deployment plan, not a live database connection. Obtain management and privacy approval first.

1. Create a company-owned Supabase project and enable MFA for project administrators.
2. Run `client-records-schema.sql` to create the staff allow-list and client-record foundation.
3. Run `client-records-hardening.sql` immediately after the client-record schema.
4. Run `supabase-schema.sql` to create the shared course-research table.
5. Run `course-records-access-hardening.sql` to require active team membership and protect creator/update provenance.
6. Disable public sign-ups in Supabase Authentication settings. Provision only named company staff through the approved admin process.
7. Configure the first admin using the controlled bootstrap procedure in `client-records-setup.md`; add counsellors only after management approval.
8. Test admin, two separate counsellors, inactive staff and a signed-out browser using `SECURITY-TEST-PLAN.md`. Test through the browser client, not only SQL Editor.
9. Complete MFA/session, password recovery, backup/restore, retention, incident response and provider/privacy reviews before any real client data is entered.

Use only a Supabase project URL and publishable key in browser JavaScript. Never place a secret/service-role key in the website, GitHub, or chat.

## Current schema behaviour after both hardening migrations

- The client-record schema requires an active staff allow-list entry for client records and their checklist.
- Counsellors can access cases they created or that are assigned to them; admins can access all cases.
- Only admins can delete client cases, manage staff membership and read the client audit log.
- Active team members can read and update shared course research; only admins can delete shared course records.
- The course-record hardening trigger prevents changing the original creator or record ID and assigns update metadata from the signed-in user.
- `checked_by` on shared course records is a free-text reviewer label. It is not proof of identity or a tamper-evident verification audit.
- All access policies must be tested in the actual Supabase project before launch. SQL files alone do not create a connection to the website.


## Security assertion script

After both client-record migrations, run `client-records-security-tests.sql` in the Supabase SQL Editor as a project administrator. It checks table RLS, direct API grants, audit write restrictions, policy presence and trigger installation. A PASS does not prove user-to-user row isolation; complete every separate-session browser/API test in `SECURITY-TEST-PLAN.md` before production use.



## Explicit course table grants

The course-record hardening migration revokes direct table privileges from `anon` and `authenticated`, then grants only the operations required by the signed-in workspace. RLS limits all operations to active team members and restricts deletion to admins. The SQL security assertion script checks this configuration as well.
