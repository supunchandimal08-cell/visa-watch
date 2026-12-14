# VisaWatch Client Records — සරල Setup Guide (සිංහල)

> **වැදගත්:** Company management approval, privacy review සහ security tests අවසන් වන තුරු සැබෑ client details ඇතුළත් කරන්න එපා. `TEST-001` වැනි fictional test records පමණක් භාවිත කරන්න.

## 1. මුලින් අවශ්‍ය දේ

- Company එකේ නමින් පාලනය කරන Supabase account/project එකක්.
- Project owner සහ backup administrator කෙනෙක්.
- Admin account සඳහා MFA (multi-factor authentication).
- Database setup බලන developer/technical person කෙනෙක්.
- Management approval, hosting location සහ retention policy පිළිබඳ ලිඛිත තීරණ.

මේවා නැත්නම් setup එක නවත්වන්න. පුද්ගලික account එකකින් company client database එකක් තනිවම ආරම්භ කරන්න එපා.

## 2. Supabase project එක

1. Company-approved Supabase account එකෙන් අලුත් project එකක් සාදන්න.
2. Hosting region එක තෝරන්න කලින් company privacy/legal reviewer ගෙන් අනුමැතිය ගන්න.
3. Project administrators සඳහා MFA ක්‍රියාත්මක කරන්න.
4. Authentication settings තුළ public sign-up disable කරන්න. Staff accounts admin විසින් පමණක් invite/provision කළ යුතුයි.
5. Website එකේ Project URL සහ **publishable key** පමණක් භාවිත කරන්න. `service_role` හෝ secret key browser, GitHub, chat හෝ public website එකට දාන්න එපා.

## 3. SQL files ධාවනය කළ යුතු අනුපිළිවෙළ

Supabase Dashboard → SQL Editor වෙත ගොස් පහත files එකින් එක review කර run කරන්න. එක file එක සාර්ථක වූ පසුව පමණක් ඊළඟ එක run කරන්න.

1. `client-records-schema.sql`
2. `client-records-hardening.sql`
3. `supabase-schema.sql`
4. `course-records-access-hardening.sql`
5. ඉහත files හතර සාර්ථක වූ පසු `client-records-security-tests.sql`

SQL Editor එකට සැබෑ client names, passport numbers, bank details හෝ වෙනත් client data paste කරන්න එපා.

## 4. පළමු Admin account එක

1. Supabase Authentication තුළ company-approved admin email එකට user account එකක් invite/provision කරන්න.
2. එම Auth user එකේ UUID එක dashboard එකෙන් copy කරන්න.
3. Technical owner විසින් පහත SQL එකේ placeholder එක UUID එකෙන් replace කර run කරන්න:

```sql
insert into public.team_members (user_id, role, is_active)
values ('REPLACE-WITH-ADMIN-AUTH-USER-UUID', 'admin', true);
```

4. UUID එක සහ admin access approval එක දෙවැනි බලධාරියෙක් verify කරන්න.
5. දෙවැනි admin account එකක්ද සකස් කරගන්න. අවසාන active admin account එක අහිමි නොවන ලෙස database protections තිබෙනවා.

Admin password හෝ MFA recovery codes share කරන්න එපා.

## 5. Counsellor accounts

1. Management විසින් access එක ලිඛිතව approve කළ යුතුයි.
2. Admin විසින් Supabase Auth තුළ company email එකට invite කරන්න.
3. Auth UUID එක ලබාගෙන admin විසින් `team_members` table එකට `counsellor` role එකෙන් add කරන්න.
4. Staff member තමන්ගේම account එකෙන් sign in කරලා පරීක්ෂා කරන්න.
5. සේවයෙන් ඉවත් වූ විට හෝ access අවශ්‍ය නැති විට membership එක deactivate කරන්න.

Shared login එකක් භාවිත කරන්න එපා.

## 6. Website එක connect කරලා test කිරීම

1. VisaWatch → Client assessment → Company client-record workspace වෙත යන්න.
2. Approved Supabase Project URL සහ publishable key ඇතුළත් කර **Connect approved project** ඔබන්න.
3. Company work email සහ password එකෙන් **Sign in** කරන්න.
4. `TEST-001` වැනි fictional reference එකක් යොදා test record එකක් සාදන්න.
5. Checklist එකට `Academic transcript received` වැනි document label එකක් පමණක් දාන්න. Document එක upload/paste කරන්න එපා.
6. Sign out කරලා refresh කරන්න. Sign out වූ විට client list එක නොපෙනිය යුතුයි.

## 7. අනිවාර්ය security tests

`SECURITY-TEST-PLAN.md` එකේ සම්පූර්ණ test list එක භාවිත කරන්න. අඩුම තරමින්:

- Signed-out user කෙනෙකුට client data කියවන්න හෝ වෙනස් කරන්න බැහැ.
- Counsellor A ට Counsellor B ගේ unrelated case එක කියවන්න/වෙනස් කරන්න බැහැ.
- Counsellor කෙනෙකුට staff roles වෙනස් කරන්න හෝ case delete කරන්න බැහැ.
- Admin කෙනෙකුට අවසර ඇති staff සහ audit records පමණක් කළමනාකරණය කළ හැකියි.
- Checklist verification එක signed-in reviewer ට සම්බන්ධ විය යුතුයි.
- SQL assertions PASS වුණත්, වෙන වෙනම Auth accounts/browser sessions භාවිත කරන access tests සියල්ලත් PASS විය යුතුයි.

## 8. Real client data භාවිතයට පෙර අවසාන අනුමැතිය

Management, privacy/legal reviewer සහ technical owner විසින් ලිඛිතව අනුමත කළ යුතුයි:

- Hosting region, provider terms සහ data-processing arrangements.
- Staff access list, MFA, password recovery සහ staff offboarding.
- SSL, Security Advisor findings, backup සහ restore test.
- Data retention/deletion policy සහ incident-response process.
- Browser/API access tests සහ database security assertions.
- Website deployment සහ approved database connection.

මෙම checklist එක සම්පූර්ණ වන තුරු real client data ඇතුළත් නොකරන්න. මේ guide එක හෝ SQL tests PASS වීම legal compliance certification එකක් නොවේ.

## දැනට ඇතුළත් නොකළ යුතු දත්ත

Passport/NIC numbers, full date of birth, phone numbers as client references, bank statements, account/card details, medical reports, passwords, document scans සහ document contents මේ starter module එකට ඇතුළත් කරන්න එපා. පළමු release එකේ අවශ්‍ය අවම case metadata පමණක් භාවිත කරන්න.
