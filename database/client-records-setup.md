# VisaWatch secure client-record setup (pre-deployment)

## Status

This is a proposed database foundation only. It is **not connected to the live VisaWatch website** and is not ready for real client data. No database account or project has been created by this repository change.

The company currently has no client-record system. Management must first approve the service owner, budget, data location, access list, retention policy and privacy/security review. A Supabase project is a candidate implementation, not a decision already made for the company.

## What the starter schema provides

Run `client-records-schema.sql` only in a new, company-owned Supabase project after technical review.

- Individual staff accounts linked to an explicit `team_members` allow-list.
- Two roles: `admin` and `counsellor`. A person who is not on the active allow-list cannot access client records.
- Counsellors can read cases they created or are assigned; admins can read all cases.
- Counsellors can create and update their accessible cases. Only admins can delete cases or manage team membership.
- Case metadata, application stage, assigned counsellor and follow-up action/date.
- Document checklist metadata (Pending / Received / Verified / Not required), not the documents themselves.
- An audit table recording actor, time, action and changed field names. It deliberately does not copy old/new field values.
- Verified checklist status is timestamped by the database and attributed to the signed-in reviewer; non-verified statuses clear reviewer/timestamp fields.
- Client record updated-at and updated-by values are assigned by the database, not trusted from browser input.
- Privacy/consent confirmation timestamps are assigned by a database trigger; the browser submits only the staff confirmation method, not a timestamp.
- Row-level security (RLS) policies on all client-related tables.

These policies are a starting point and must be tested in the actual project. They are not a certification or guarantee of legal compliance.

## Setup sequence (admin/technical owner)

1. Obtain written management approval. Decide who owns the account and who is the privacy/security contact.
2. Review the provider's current terms, data-processing terms, available hosting region, subprocessors, backup options and incident process. Confirm the selected hosting location is acceptable for the company's legal obligations, including applicable Sri Lankan data-protection requirements. Get qualified legal advice where needed.
3. Create a company-owned Supabase project with MFA enabled for project administrators. Do not use a personal employee account as the sole owner.
4. In SQL Editor, review and run `client-records-schema.sql` in that project. This creates the active staff allow-list and helper functions. Do not run it in the public GitHub repository or paste client data into SQL.
5. Run `client-records-hardening.sql` to validate active staff assignment, prevent counsellor reassignment, protect client-record creator identity, and prevent checklist items being moved between cases or having their creator/reviewer identity spoofed. This migration depends on the client-record schema having been run first.
6. Run `supabase-schema.sql` to create the shared course-research table, then run `course-records-access-hardening.sql` to restrict it to active allow-listed VisaWatch members and make deletion admin-only. The course-record hardening migration also depends on the client-record schema having been run first.
7. In Supabase Authentication settings, disable public sign-up. The website's shared course panel now offers sign-in only; staff accounts must be provisioned through the approved admin process. Do not rely on hiding a sign-up button as a security control.
8. Bootstrap the first admin from the SQL Editor using the exact Auth user UUID after the admin account has been created:

   ```sql
   insert into public.team_members (user_id, role, is_active)
   values ('REPLACE-WITH-ADMIN-AUTH-USER-UUID', 'admin', true);
   ```

   Only an existing admin should add other staff. Never allow users to set their own role. Keep a controlled record of who approved each access grant.
9. Add each authorised counsellor as `role = 'counsellor'`. Deactivate access promptly when staff leave or change roles.
10. Run `client-records-security-tests.sql` in the Supabase SQL Editor as a project administrator after all four schema/hardening SQL files above. A PASS checks database configuration only; it does not prove row-level isolation between real Auth sessions.
11. Test with at least: an admin account, two counsellors assigned different cases, and a signed-out/incognito browser. Confirm the signed-out user sees no client data; counsellor A cannot read counsellor B's unassigned case; counsellors cannot manage members or delete cases; only admins can read audit entries.
12. In the Supabase project, enforce SSL for database connections and configure network restrictions where compatible with the company hosting model. Review Database Security Advisor findings and resolve or document each item. Enable email confirmation, use a company-controlled SMTP sender, set short OTP/link expiry (one hour or less where suitable), require MFA for project administrators and staff where supported, and review Auth rate limits and recovery settings.
13. Arrange and test backups and restoration, account recovery, MFA, session expiry, incident response, retention/deletion, and periodic access reviews before launch.

## Data minimisation rules

- Use a generated company client reference. Do not use passport number, NIC number, date of birth or a phone number as the client reference.
- Store only age range, broad study/case details, funding category, stage and follow-up information needed for counselling.
- Do not put passport scans, bank statements, card details, passwords, medical reports, or full identity numbers in these tables, notes, GitHub, chat, or public pages.
- The checklist stores only a document label and status. If document storage is later approved, use a private storage bucket with separate access policies, short-lived signed access, encryption, malware scanning, retention controls and audit logging. That storage is not included in this starter.
- Obtain and record an appropriate privacy notice/consent or other lawful basis before collecting client data. Consent wording and legal basis must be reviewed for the company's actual process.
- Define a retention period and secure deletion process. Do not keep cases indefinitely by default.

## Shared course-record access hardening

The client records table must use `database/client-records-hardening.sql` immediately after its base schema. It protects creator identity, prevents counsellors from changing case assignment, and requires assignments to point to active team members.

The shared course research table must use `database/course-records-access-hardening.sql` after both schemas above. Active allow-listed staff can read and update shared course records; inserts must identify the signed-in creator; only admins can delete. The browser panel no longer offers account creation. Public sign-up must also be disabled in Supabase settings, and actual role/RLS tests remain mandatory.

## Website integration status — initial gated module implemented

The repository now contains supabase-client-records.js and a gated client-record workspace in index.html. The first implementation supports:
- Supabase project connection using only a publishable key in the browser.
- Existing staff sign-in and sign-out; no public sign-up flow.
- Session-change handling and hiding/clearing the client list after sign-out.
- Create, list and update of minimal client case metadata; new cases are assigned to the signed-in counsellor.
- Required client reference, age range, destination, application stage and privacy/consent confirmation.
- No document upload, passport/NIC fields, bank details, phone-number fields, or client document contents.

This is code in the repository, not a live database connection. No Supabase project credentials have been configured. The workspace remains behind sign-in and the page explicitly warns that real client data must not be entered before approval and testing.

The static GitHub Pages / Cloudflare Assets website must never connect using a Supabase service_role or secret key. Only the project URL and publishable key may be used in the browser. Never put secret keys in JavaScript, GitHub, Worker assets or chat.

Still required before production:
- Company approval, privacy/provider review and a company-owned project.
- Run and review both client-record SQL migrations in that project.
- Disable public sign-up and provision named staff accounts; verify MFA and session expiry.
- Password recovery and account-offboarding procedures.
- RLS tests using separate admin, counsellor A, counsellor B, inactive and signed-out accounts, through the browser client.
- The repository now contains the gated checklist editor, database-attributed verification metadata, an administrator-only checklist audit view, and an administrator-only staff role/active-status panel. These are implemented in code but still require end-to-end testing in a disposable Supabase project with separate accounts.
- Backup/restore, retention/deletion, incident response and written production sign-off.

Do not switch the existing local-browser tracker or this gated module to real client data until all checks pass. The current dashboard and interview worksheet remain demonstration/intake aids only; they do not become an approved company client system merely because this UI is present.


## Administrator staff management hardening

The website's administrator-only Staff access panel manages role and active status for existing Auth accounts already approved and provisioned through the company's controlled process. It does not create Auth accounts, invite staff or expose email addresses. A database trigger prevents an administrator from changing their own role/active flag and prevents demoting, deactivating or deleting the last active administrator. A second active admin is required for those changes. Apply the updated client-records-hardening.sql after the base schema. Test these rules in a disposable project before any production use.

### Adding a new staff member (controlled process)

1. Management approves the person's access and role in writing.
2. A project owner/admin invites the staff member from Supabase Authentication using the company's approved email address. Keep public sign-up disabled.
3. After the invited user has been created, obtain that user's Auth UUID from the Supabase dashboard.
4. An authorised existing admin adds the membership in the SQL Editor (replace the UUID and role with the approved values):

   ```sql
   insert into public.team_members (user_id, role, is_active)
   values ('REPLACE-WITH-INVITED-AUTH-USER-UUID', 'counsellor', true);
   ```

5. The staff member signs in to VisaWatch. An admin can subsequently change the role or deactivate the account from the Staff access panel. Do not share accounts or credentials.

The website panel intentionally cannot invite Auth users or create membership rows. This avoids placing privileged account-provisioning operations in browser code. If membership insertion is later automated, it must use a separately reviewed server-side function with admin authorization and audit controls.
