# VisaWatch client-record security test plan

## Do not use live client data during this test

Use synthetic names and references such as TEST-001 only. Do not use real passport details, bank data, phone numbers, identity numbers, scans or medical information.

## Required test accounts

- Admin A: active admin.
- Counsellor A: active counsellor.
- Counsellor B: active counsellor.
- Disabled user: auth account with no active team_members row, or is_active=false.
- Signed-out browser: private/incognito session with no authenticated session.

## Expected access results

| Test | Expected result |
|---|---|
| Signed-out user reads client_records | Denied / no rows |
| Authenticated user not on active team allow-list reads client_records | Denied / no rows |
| Counsellor A creates a case assigned to self | Allowed |
| Counsellor A creates a case assigned to Counsellor B | Denied |
| Counsellor A tries to reassign an existing case to B | Denied |
| Admin assigns a case to an active counsellor | Allowed |
| Admin assigns a case to a disabled/non-member account | Denied |
| Counsellor tries to change created_by or created_at on an existing case | Denied |
| Browser attempts to set a fake created_at on a new client record | Replaced by database timestamp |
| Counsellor tries to change checklist created_at | Denied |
| Counsellor A reads a case created by or assigned to A | Allowed |
| Counsellor A reads B's unrelated case | Denied |
| Counsellor A attempts to update B's unrelated case by UUID | Denied / zero rows changed |
| Signed-out user attempts to insert, update or delete a client record | Denied |
| Inactive staff account attempts to insert, update or delete a client record | Denied |
| Counsellor attempts to move a checklist item to another client record | Denied |
| Counsellor attempts to change checklist created_by or impersonate another checked_by reviewer | Denied |
| Counsellor attempts to insert, update or delete audit rows directly | Denied |
| Counsellor B reads B's own/assigned case | Allowed |
| Counsellor tries to change team_members role | Denied |
| Authenticated account not in active team_members allow-list reads shared course records | Denied |
| Active counsellor reads and updates shared course records | Allowed |
| Active counsellor deletes shared course records | Denied |
| Active admin deletes shared course records | Allowed |
| Counsellor tries to delete a client record | Denied |
| Counsellor tries to read client_record_audit | Denied |
| Admin reads all cases and audit rows | Allowed |
| Admin provisions or deactivates a team member | Allowed |
| Checklist access for inaccessible case | Denied |
| Checklist access for accessible case | Allowed |
| Checklist deletion by counsellor | Denied |

## Access semantics when a case is reassigned

The current client-record RLS policy intentionally allows an active counsellor to access a case when they are either its creator or its current assignee. Therefore, reassigning a case from Counsellor A to Counsellor B does **not** remove Counsellor A's access if A originally created the case. This preserves creator history and is the current documented policy, not an accidental promise of confidentiality between counsellors.

Before production, management must explicitly approve this behaviour. If reassignment is intended to revoke the former counsellor's access, change both the client-record and checklist parent-record policies to current-assignee-only access (with admin access retained), then update this test plan and test reassignment in separate authenticated sessions. Do not change this policy silently.

Additional reassignment test:
- Counsellor A creates a case; Admin reassigns it to B; verify A retains access as creator and B gains access as assignee under the current policy. Admin retains access.

## Additional checks before any production launch

1. Verify RLS is enabled on all three client tables and the shared course table; inspect every policy and both hardening triggers in the Supabase dashboard. Verify client/checklist creation timestamps are database-controlled and immutable after insert.
2. Test the policies through the actual browser client using the publishable key, not only the SQL Editor (SQL Editor commonly runs with elevated privileges and does not prove browser restrictions).
3. Confirm there is no public sign-up, no anonymous read/write policy, and no secret/service-role key in website files, GitHub history, browser bundles, or logs.
4. Confirm the first admin bootstrap procedure is controlled and independently approved. Do not share admin credentials.
5. Confirm MFA policy, session expiry, password recovery, staff offboarding, backups and a successful restore test.
6. Confirm audit events are created for insert/update/delete and are readable only by admins. Verify audit entries do not contain old/new field values or document content.
7. Review retention/deletion and incident-response procedures with management.
8. Enforce SSL for database connections, configure network restrictions where appropriate, review Supabase Security Advisor findings, require MFA for project administrators and staff where supported, and verify email confirmation, recovery, OTP expiry and Auth rate limits.
9. Obtain privacy/legal approval for the selected provider, hosting region, data-processing terms and the company's obligations before collecting real client data.

## Release gate

Do not connect the public VisaWatch interface to real client records until every applicable test passes, the company formally approves the service and its owner, and the privacy/security review is recorded. A passing test plan is not itself a security certification.

| Admin attempts to change their own role or active status | Denied; another admin must perform the change |
| Admin attempts to deactivate, demote or delete the last active admin | Denied |
| Admin changes another existing member's role or active status | Allowed, subject to RLS and database trigger |
| Counsellor attempts to list or update team_members | Denied |

## Explicit SQL privilege checks

The hardening migration revokes table privileges from both anon and authenticated before granting back only the required authenticated operations. Verify these privileges in addition to RLS policies:

- anon: no privileges on team_members, client_records, client_checklist_items or client_record_audit.
- authenticated: membership select/insert/update only; client and checklist CRUD is further restricted by RLS; audit select is admin-only by RLS, with no direct insert/update/delete.
- The audit trigger writer function is not directly executable by browser roles.

A successful RLS policy review alone is insufficient if SQL grants are broader than intended. Supabase's current guidance explicitly requires checking grants as well as RLS and adding automated allow/deny tests for each operation. See https://supabase.com/docs/guides/database/row-level-security.

## Automated SQL configuration assertions

Run client-records-security-tests.sql after both client-record migrations in the company-owned Supabase SQL Editor. It asserts RLS is enabled, anon has no direct table privileges, authenticated grants are restricted, audit/guard functions are not browser-callable, the admin-only audit policy exists, and integrity/audit triggers are installed and enabled. A passing SQL assertion is only a configuration check. It does not impersonate Supabase Auth users or prove row-level allow/deny behaviour. Continue the separate browser/API tests with synthetic records and distinct sessions.

## Shared course table grant checks

The automated SQL assertion suite also checks course_verification_records: anon has no direct table privileges, authenticated has only the required CRUD table grants (with RLS limiting rows and admin-only deletion), the four active-member/admin policies exist, and the trigger-only provenance guard cannot be called through the browser API.

## Trigger-only helper functions

The migrations revoke direct browser-role execution from timestamp, audit and provenance trigger helpers. The automated SQL configuration assertion checks these execute privileges and confirms that membership helper functions are executable by authenticated users but not by anon. Triggers still invoke their functions as part of the protected table operation.

## Manual test execution record (complete in the company-owned test project)

Do not mark a test PASS based only on the SQL Editor result. Run each row below from a separate authenticated browser session using the publishable key and synthetic data. Record the test project reference (never credentials), operator, date/time and evidence location in the company's approved internal record.

| Test ID | Session / action | Expected result | Actual result (PASS/FAIL/NOT RUN) | Evidence / issue reference |
|---|---|---|---|---|
| AUTH-01 | Signed-out session opens client workspace | No client data is shown; writes are denied | NOT RUN | |
| AUTH-02 | Unlisted or inactive Auth user signs in and queries client records | No client data; writes are denied | NOT RUN | |
| RLS-01 | Counsellor A creates a synthetic case assigned to A | Insert succeeds; creator and assignment are A | NOT RUN | |
| RLS-02 | Counsellor A queries Counsellor B's unrelated case by list and exact UUID | No row is returned | NOT RUN | |
| RLS-03 | Counsellor A attempts to assign a new or existing case to B | Denied by policy/trigger | NOT RUN | |
| RLS-04 | Admin assigns a case to active Counsellor B | Update succeeds | NOT RUN | |
| RLS-05 | A (creator) and B (assignee) query the reassigned case | Both can read under the documented creator-or-assignee rule | NOT RUN | |
| RLS-06 | Counsellor attempts to delete a case or checklist item | Denied | NOT RUN | |
| AUD-01 | Counsellor attempts direct audit read/write; admin reads audit | Counsellor denied; admin can read; direct writes denied | NOT RUN | |
| TEAM-01 | Counsellor attempts to list/change team membership | Denied except own membership read | NOT RUN | |
| TEAM-02 | Admin tries to remove/demote the last active admin | Denied | NOT RUN | |
| TEAM-03 | Admin manages another approved member | Allowed and recorded | NOT RUN | |
| DATA-01 | Browser submits fake created_at / created_by / checked_by values | Database controls provenance; spoofing is rejected or overwritten as designed | NOT RUN | |
| COURSE-01 | Unlisted user and active counsellor access shared course records | Unlisted denied; active counsellor allowed per policy | NOT RUN | |
| SESSION-01 | Staff signs out, then uses browser back/reloads workspace | Client data remains hidden; authenticated session is ended | NOT RUN | |

### Sign-off

- Technical owner: NOT APPROVED
- Management/service owner: NOT APPROVED
- Privacy/legal review: NOT APPROVED
- Backup and restore test: NOT RUN
- Incident response and offboarding review: NOT RUN

Change each status only after the named reviewer has checked the evidence. Any FAIL or NOT RUN means the client-record module remains test-only; do not enter real client information.
