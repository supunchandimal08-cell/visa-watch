# VisaWatch Client Records — Access Test Results Worksheet

> **Use fictional records only.** Do not enter real client names, phone numbers, identity/passport details, financial records or document contents in this worksheet.

## 1. Test session details

- Company / team:
- Supabase project reference (not a key or password):
- Test date (UTC):
- Tester:
- Technical reviewer:
- Approved test environment:
- Website version / Git commit:
- SQL assertion result: PASS / FAIL / NOT RUN
- SQL assertion run by:
- SQL assertion date:

## 2. Test accounts

Record role labels only. Do not write passwords, recovery codes or authentication tokens.

| Label | Expected role | Active? | Separate sign-in/session confirmed? |
|---|---|---|---|
| Admin A | admin | Yes | |
| Admin B | admin | Yes | |
| Counsellor A | counsellor | Yes | |
| Counsellor B | counsellor | Yes | |
| Disabled user | inactive / not allow-listed | No | |
| Signed-out session | no authenticated user | N/A | |

## 3. Access test results

For each test, record the observed result and mark PASS only when it matches the expected result in `SECURITY-TEST-PLAN.md`.

| ID | Test | Expected result | Observed result / evidence reference | Status |
|---|---|---|---|---|
| T01 | Signed-out user reads client records | Denied / no rows | | NOT RUN |
| T02 | Disabled user reads client records | Denied / no rows | | NOT RUN |
| T03 | Counsellor A creates a case assigned to self | Allowed | | NOT RUN |
| T04 | Counsellor A creates or reassigns a case to Counsellor B | Denied | | NOT RUN |
| T05 | Admin assigns a case to an active counsellor | Allowed | | NOT RUN |
| T06 | Admin assigns a case to a disabled/non-member | Denied | | NOT RUN |
| T07 | Counsellor A reads their own/assigned case | Allowed | | NOT RUN |
| T08 | Counsellor A reads Counsellor B's unrelated case | Denied | | NOT RUN |
| T09 | Counsellor A updates B's unrelated case by UUID | Denied / zero rows changed | | NOT RUN |
| T10 | Counsellor changes creator or creation timestamp | Denied | | NOT RUN |
| T11 | Client record insert supplies a fake creation timestamp | Replaced by database timestamp | | NOT RUN |
| T12 | Counsellor changes checklist parent or creator | Denied | | NOT RUN |
| T13 | Counsellor impersonates another checklist reviewer | Denied | | NOT RUN |
| T14 | Counsellor directly inserts/updates/deletes audit rows | Denied | | NOT RUN |
| T15 | Counsellor reads audit rows | Denied | | NOT RUN |
| T16 | Counsellor changes team member role/status | Denied | | NOT RUN |
| T17 | Counsellor deletes a client record or checklist item | Denied | | NOT RUN |
| T18 | Active counsellor reads/updates shared course records | Allowed | | NOT RUN |
| T19 | Active counsellor deletes shared course records | Denied | | NOT RUN |
| T20 | Active admin deletes shared course records | Allowed | | NOT RUN |
| T21 | Admin reads cases and audit rows | Allowed | | NOT RUN |
| T22 | Admin manages another team member | Allowed, subject to safeguards | | NOT RUN |
| T23 | Admin attempts to remove/demote the last active admin | Denied | | NOT RUN |
| T24 | Reassignment: A creates, admin assigns to B | A retains creator access; B gains assignee access under current policy | | NOT RUN |

## 4. Production readiness checks

| Check | Evidence / reference | Status |
|---|---|---|
| Company management approval recorded | | NOT CONFIRMED |
| Privacy/legal approval for provider and hosting region | | NOT CONFIRMED |
| Company-owned Supabase project owner and backup owner assigned | | NOT CONFIRMED |
| Public sign-up disabled; staff invitation controlled | | NOT CONFIRMED |
| MFA and account recovery policy reviewed | | NOT CONFIRMED |
| SSL and Supabase Security Advisor findings reviewed | | NOT CONFIRMED |
| Backup and successful restore test completed | | NOT CONFIRMED |
| Retention/deletion policy approved | | NOT CONFIRMED |
| Incident response and staff offboarding process approved | | NOT CONFIRMED |
| Browser/API tests completed with separate accounts | | NOT CONFIRMED |
| No secret/service-role key in frontend, repository or logs | | NOT CONFIRMED |
| Management release approval recorded | | NOT CONFIRMED |

## 5. Defects and retest log

| Issue ID | Failed test / finding | Severity | Owner | Fix commit / reference | Retest result |
|---|---|---|---|---|---|
| | | | | | |

## 6. Sign-off

- Technical owner: ____________________ Date: __________
- Privacy/legal reviewer: ______________ Date: __________
- Company management approver: ________ Date: __________

## Release decision

Choose one:

- [ ] **BLOCKED** — tests or approvals remain incomplete.
- [ ] **TESTING ONLY** — synthetic data only; no real client data.
- [ ] **APPROVED FOR LIMITED PRODUCTION** — all applicable tests and written approvals are attached and verified.

A completed worksheet is evidence tracking, not a security certification or legal compliance guarantee. Never mark a test PASS without observing the expected result in the actual company-owned Supabase project and separate authenticated sessions.
