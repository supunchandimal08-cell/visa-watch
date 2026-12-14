# Schengen student-route final accuracy audit — refreshed 14 December 2026

**Status:** Structural audit in progress — all country rules remain Pending human review.  
**Scope:** The 29 Schengen countries only. Ireland and Cyprus are not part of this 29-country Schengen list; do not mix EU membership with Schengen membership.

## 1. Correct counselling principle
There is no single long-stay “Schengen student visa” that grants a Sri Lankan student the right to reside and study in every Schengen country. For study longer than 90 days, the student generally needs the destination country's national long-stay visa and/or student residence permit. Short-stay Schengen C visas are for short visits and are not substitutes for national long-stay student permission. The competent national authority in the destination country makes the decision and issues the residence permission. EU Immigration Portal information is a starting point; national authorities and current national law control the case.

## 2. 29-country scope
The 29 Schengen countries are 25 EU countries — Austria, Belgium, Bulgaria, Croatia, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Italy, Latvia, Lithuania, Luxembourg, Malta, Netherlands, Poland, Portugal, Romania, Slovakia, Slovenia, Spain and Sweden — plus Iceland, Liechtenstein, Norway and Switzerland.

## 3. Structural findings in VisaWatch
- The dashboard's `index.html` has a dedicated `initialSources` source-register array used by the Rules Library. Before this audit, several researched countries had rule references (for example `gr1`, `hu1`, `is1`, `lv1`, `li1`, `lt1`, `lu1`, `mt1`) without corresponding source-register objects. That caused broken/missing source metadata in the dashboard.
- The `data/sources.json` file is consumed by `monitor.py` as the automated change-detection URL list. It is not the full legal source register. It had grown to 240 entries because detailed research references were appended to it. This would cause the monitor to fetch many non-monitoring URLs and create excessive load / unreliable monitoring.
- Corrective action in this audit: restore `data/sources.json` to the eight configured monitoring sources; add missing source metadata for Greece, Hungary, Iceland, Latvia, Liechtenstein, Lithuania, Luxembourg and Malta to `initialSources`. The full detailed country references remain in the country review Markdown files and relevant dashboard rules.
- This audit does not confirm that a URL is reachable, that legal interpretation is correct, or that every country has complete counsellor guidance.

## 4. Country coverage status at audit start
| Country | Existing country-specific review / evidence | Audit finding |
|---|---|---|
| Austria | Dedicated review and four dashboard source records | Review exists; source links available |
| Belgium | Dedicated review and six dashboard source records | Review exists; source links available |
| Bulgaria | Dedicated review and dashboard records | Review exists |
| Croatia | Dedicated review and dashboard records | Review exists; 2026 law amendment needs human confirmation |
| Czechia | Dedicated review and dashboard records | Review exists |
| Denmark | Dedicated review and dashboard records | Review exists; national opt-out from EU immigration directives must be explicit |
| Estonia | Dedicated review and dashboard records | Review exists |
| Finland | Dedicated review and dashboard records | Review exists |
| France | Dedicated review and dashboard records | Review exists |
| Germany | Dedicated country review file and official source records exist | Keep review refreshed against current federal and Colombo mission guidance |
| Greece | Dedicated review exists; source objects were missing from dashboard register | Source metadata restored in this audit |
| Hungary | Dedicated review exists; source objects were missing from dashboard register | Source metadata restored in this audit |
| Iceland | Dedicated review exists; source objects were missing from dashboard register | Source metadata restored in this audit |
| Italy | Dedicated country review file and official sources exist | Refresh the dated country review and verify current application-year thresholds |
| Latvia | Dedicated review exists; source objects were missing from dashboard register | Source metadata restored in this audit |
| Liechtenstein | Dedicated review exists; source objects were missing from dashboard register | Source metadata restored in this audit |
| Lithuania | Dedicated review exists; source objects were missing from dashboard register | Source metadata restored in this audit |
| Luxembourg | Dedicated review exists; source objects were missing from dashboard register | Source metadata restored in this audit |
| Malta | Dedicated review exists; source objects were missing from dashboard register | Source metadata restored in this audit |
| Netherlands | Dedicated review and dashboard records exist | Review exists |
| Norway | Dedicated review and dashboard records exist | Review exists; non-EU Schengen state, national rules apply |
| Poland | Dedicated country review file and official source records exist | Continue date refresh and confirm New Delhi jurisdiction for Sri Lankan applicants |
| Portugal | Dedicated review and dashboard records exist | Review exists |
| Romania | Dedicated country review file exists | Refresh current minimum-wage-linked funds, D/SD process and Colombo mission route |
| Slovakia | Dedicated country review file exists | Reconfirm New Delhi national D/temporary residence process and legalisation instructions |
| Slovenia | Dedicated country review file exists | Resolve current sufficient-means discrepancy against enacted law and administrative practice |
| Spain | Dedicated country review file and official source records exist | Refresh national rules and confirm Sri Lanka/New Delhi filing procedure |
| Sweden | Dedicated review and dashboard records exist | Review exists |
| Switzerland | Dedicated review added 14 Dec 2026; dashboard source records ch1–ch7 exist | Cantonal financial means and work authorisation must be checked for the exact canton; not a uniform national threshold |

## 5. High-risk audit checks required for every country
1. Long-stay route and threshold: D visa, residence permit, direct residence application, or special route; exact 90-day / six-month distinction.
2. Institution and course eligibility: recognised institution, full-time status, qualification level, language and programme conditions.
3. Funds: current national amount, calculation period, family members, acceptable evidence, sponsor/parent rules and tuition/accommodation treatment.
4. Insurance: minimum cover, territory, dates, deductible and exemptions.
5. Work: hourly/week limits, academic-year/holiday rules, employer permit, student permit wording and transitional dates.
6. Post-study: qualification level, duration, deadline, financial conditions and whether it permits work or only job search.
7. Dependants: eligibility, financial and accommodation thresholds.
8. Sri Lanka route: competent embassy, VFS/consulate jurisdiction, appointment and document legalisation.
9. Fees and processing: government fee, VFS fee, service fee and non-guaranteed processing estimates.
10. Current legislation and transition provisions: compare national legal text and authority guidance; record publication date separately from effective date.

## 6. Non-negotiable counsellor warnings
- Never say a Schengen tourist visa can automatically be converted into a student residence permit.
- Never quote one country's funds or work-hours rule for another country.
- Never imply a national student residence permit gives a right to work or settle in all Schengen states.
- A valid residence permit from one Schengen country may permit short visits to other Schengen states within the 90/180 rule; it does not authorise long-term study or employment in another country.
- Student work is conditional; no job or visa outcome is guaranteed.
- Keep every rule Pending human review until the designated reviewer records approval and audit evidence.

## 7. Official cross-country references
- European Commission — EU immigration competence and national authority roles: https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/who-does-what_en
- European Commission — student category, common minimum framework and national variation: https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/what-category-do-i-fit_en
- European Commission — Schengen 29-country list and short/long stay student visa distinction: https://education.ec.europa.eu/uk/news/student-visas-in-europe-what-you-need-to-know

---
This is an operational data-quality audit, not legal approval. National legal sources and Sri Lanka consular instructions must be rechecked at each client's intended filing date.


## 7. Follow-up structural verification — 26 November 2026

This follow-up is a repository/data-integrity check, not a legal opinion or approval of immigration rules.

- The current `index.html` contains **279 unique source IDs**. No duplicate IDs were found.
- The dashboard contains **244 rule objects** across **35 country/jurisdiction labels** (including the Europe / Schengen overview and Ireland, which is not in Schengen).
- The 244 rule objects use **153 distinct primary source references**; every referenced ID resolves to a source ID present in the deployed HTML. No missing primary source references were found.
- Rule-status labels currently include: **229 Pending human review**, **11 Needs official-country verification**, **2 Country-specific**, **1 Scope check**, and **1 Proposed — not yet in force**. The remaining entries use computed/derived status labels. Do not convert any of these to approved merely because the structural validation passes.
- `data/sources.json` contains **20 unique HTTPS monitoring URLs**. This is the monitor list, not the complete Rules Library source register. This check confirms URL shape and uniqueness, not live reachability or legal currency.
- The repository contains country review documents for the main destinations and Schengen countries, plus Ireland and a separate USA F-1 review. The detailed review files are supporting research records; they do not replace a qualified human review of each rule.
- GitHub Actions for commit `75a32ed8f5f741fe27e07cd763199f7893048569` completed successfully: Website Validation, Daily Monitoring, and GitHub Pages build/deployment. This confirms those workflows completed for that commit; it does not certify legal accuracy or the separate Cloudflare Worker deployment.

### Release decision

**Technical website deployment: passed for the above commit. Legal/content release: not yet approved.** Before presenting the Rules Library as verified advice, a designated senior reviewer must resolve the 11 country-verification items, review the 229 pending rules and the special-status entries, confirm the underlying official URLs and effective dates, and record reviewer/date/decision in the system. In particular, conflicting or time-sensitive items identified in the country review files (including Latvia funds/work/post-study, Lithuania insurance and Sri Lanka application route, Romania student work hours, Slovenia funds, and Croatia's 2026 amendment) require explicit source-level sign-off.

**Client records: not released.** The company has no approved client-record system yet. The documented workflow remains a proposal; do not store real client data until management/privacy approval, authentication, database row-level security, role-based security tests, backup/restore tests, staff training and written release sign-off are complete.


## 8. Targeted official-source recheck — 26 November 2026

The following live official pages were reopened after the structural audit. These findings refine the unresolved-risk list; they do not approve the dashboard entries.

### Romania — student work-hours discrepancy can be narrowed
- The Romanian General Inspectorate for Immigration (IGI) current dedicated “Studies” page states that a foreign student holding temporary residence for study may work under an individual part-time employment contract for **up to 6 hours per day without a separate work permit**. It also describes the long-stay study visa, visa-stage funds at the national gross minimum salary for the visa period, EUR 30,000 medical insurance, residence-stage funds for at least six months, and a 9-month post-graduation job-search / employment / business-formalities extension.
- Official page: https://igi.mai.gov.ro/en/studies/
- The older alternate IGI English page still contains a 4-hour statement, so the country review should retain the discrepancy note and direct counsellors to recheck the current dedicated Studies page and current legal text at the client's filing date. Do not use the old 4-hour text as the current rule without explaining the conflict.

### Latvia — current general residence subsistence table
- PMLP's “The necessary subsistence” page is updated **16 March 2026** and says that from **1 April 2026** the general amount for cases not otherwise specified is **EUR 780/month**, with EUR 234/month for a minor child. The page sets out different amounts for employment and other categories.
- Official page: https://www.pmlp.gov.lv/en/necessary-subsistence-0
- This strengthens the basis for using EUR 780 as a cautious planning reference, but does **not by itself establish that this is the student-specific legal threshold or the required evidence period**. Keep the dashboard rule marked for official-country verification until PMLP confirms the student category and calculation in writing or the primary legal provision is mapped.

### Slovenia — student-specific guidance remains lower and conflicts with general minimum-income figures
- The Study in Slovenia student permit page currently displays **EUR 484.88/month** as the student financial-means figure and lists the student permit fee / application fee / card printing fee. Official page: https://studyinslovenia.si/live/visa-and-residence-permit/temporary-residence-permit-for-studies/
- The broader Study in Slovenia guide still displays EUR 494.09/month in its FAQ. The two national student-information pages are inconsistent, and a higher general minimum-income amount should not automatically be substituted for a student-specific threshold without confirming the applicable statutory calculation. Keep funds unresolved and request written confirmation from the competent Administrative Unit / InfoTujci.

### Lithuania — remain unresolved
- The current review's key risks remain: Singapore as the listed overseas TRP / national visa service point for a Sri Lankan applicant (individual eligibility must be confirmed), different insurance figures on EU and university pages, and 2026 work-hour changes by Bachelor year and TRP issue date. No change to the release decision is justified from this targeted search alone.

### Release effect

The Romania evidence is now stronger for the 6-hour-per-day rule on the current IGI Studies page, but should still be signed off by a reviewer. Latvia's EUR 780 and Slovenia's student-specific EUR 484.88 are recorded as evidence, not universal guaranteed visa-fund requirements. All affected dashboard records remain in human-review status. No immigration rule is marked legally approved by this follow-up.

## 9. Targeted official-source recheck — 26 November 2026

### Latvia
- Rechecked PMLP's necessary-subsistence page: updated 16 March 2026; from 1 April 2026 it states EUR 780/month in cases not otherwise specified and EUR 234/month for a minor child. This is not an explicit student-specific determination. Retain EUR 780 as a cautious planning reference only; request written PMLP confirmation of the student calculation, evidence period and accepted sponsor/bank evidence.
- Rechecked the Integration and Inclusion Agency's international-student guidance: full-time Bachelor's students may work up to 20 hours/week during studies and 40 hours/week during study holidays; full-time Master's and PhD students may work without an hours restriction. Confirm programme status, permit conditions and current law. Do not include assumed wages in proof-of-funds calculations.

### Slovenia
- Rechecked the Study in Slovenia student-permit page: it still displays EUR 484.88/month. GOV.SI's 2026 basic minimum-income table states EUR 507.43 from 1 March 2026. The available official material does not reconcile the student-specific test. The October 2026 proposal to increase general sufficient means is not proof of enactment. No definitive amount is approved; obtain the competent Administrative Unit's written calculation, evidence period and sponsor rules.

### Romania
- Rechecked the current dedicated IGI Studies page and Study in Romania government work page: both state up to 6 hours/day for a non-EU student holding study residence, under the applicable individual part-time employment contract without a separate work permit. An older/alternate IGI English page has displayed 4 hours; retain the discrepancy and request IGI confirmation where material. This does not authorise full-time work, self-employment or guarantee a job.

### Dashboard changes
- Added three country-specific recheck records to `index.html`, all marked **Pending human review** and linked to existing national sources: Latvia funds/work, Slovenia funds discrepancy, Romania 6-hour work rule.
- No rule was marked legally approved. No final Slovenia student-funds threshold was asserted. No Latvia EUR 780 student-specific legal conclusion was asserted.
- Website validation and Pages deployment for the new commit must complete successfully before treating this dashboard revision as published.


## 10. Poland official-source research — 26 November 2026

A dedicated Poland student-route review was added at `database/POLAND-STUDENT-SOURCE-REVIEW-2026-11-26.md`. This closes the missing-document gap identified in section 4, but does not certify Poland's dashboard entries.

Key evidence and controls:
- Current MOS / Office for Foreigners study guidance gives PLN 1,010 per month for a single applicant and PLN 823 for the applicant and each dependant, with actual housing costs and return funds assessed separately. The older EU Immigration Portal page dated 16 September 2025 displays PLN 776 / PLN 600; retain this as a documented discrepancy and do not quote the older figures as current without authority confirmation.
- The government-supported study.gov.pl page says that from 27 April 2026, study-purpose temporary residence applications are submitted electronically through MOS. This must not be confused with initial national D-type visa filing.
- Study.gov.pl guidance describes a work-permit exemption for eligible non-EU full-time students whose stay is based on a Polish study D visa or study residence permit; part-time / other residence categories may differ. Studies remain the main purpose; no expected wages are to be counted as proof of funds.
- Study.gov.pl describes a possible one-time nine-month graduate temporary residence permit for job-search / business purposes, subject to eligibility. A work-permit exemption after graduation does not itself extend lawful stay.
- The official Poland-in-India D-study visa page lists Sri Lanka within the New Delhi Embassy's jurisdiction and gives e-Konsulat / in-person VAC instructions. Recheck current appointment and VAC details before advising or payment.

Official source URLs are recorded in the Poland review document. All Poland entries must remain **Pending human review** until a senior reviewer confirms the current law, programme eligibility, funds calculation, insurance checklist, consular route and exact work conditions.

### Release effect
Poland now has a dedicated source review file. No Poland rule has been marked legally approved, and no dashboard change is claimed in this section. This is a research/documentation improvement only. Website validation and Pages deployment status must be checked for the latest repository commit before describing any new content as live.


## 9. Portugal targeted official-source recheck — 26 November 2026

- Existing Portugal review file was re-opened and checked against current AIMA, Diário da República and gov.pt pages.
- AIMA's means-of-subsistence page still displays the 2025 minimum wage (€870). The 2026 statutory minimum wage is €920 under Decreto-Lei n.º 139/2025; use the latter for 2026 calculations and flag AIMA's annual figure as stale.
- Portaria n.º 1563/2007 Article 5(4) requires means for 12 months (or exchange-programme duration), calculated by reference to minimum wage. The amount may be reduced by half where accommodation is provided, or up to 90% where both accommodation and food are provided, subject to acceptable evidence and assessment.
- AIMA Article 91 confirms higher-education permit requirements, three-year validity (or programme duration if shorter), and work rights for the relevant permit category under Article 97. The current consolidated Article 97 does not set a general weekly-hour cap in paragraph 1.
- Lei n.º 62/2026 is effective 11 September 2026 and revoked Article 91(4). Do not advise the former in-country higher-education conversion route without a prior residence visa.
- gov.pt's D4 page warns it may be outdated; use current MNE / Embassy instructions for filing. For Sri Lankan applicants, confirm New Delhi filing and VFS residence eligibility directly before booking or legalising originals.
- Dashboard source pt11 now records the primary Portaria legal text. Source pt2 explicitly warns that AIMA's page still displays the 2025 wage figure. Existing Portugal rules remain Pending human review.

### Portugal release status

**Research refresh completed; legal approval not granted.** The 2026 funds benchmark is €11,040 for one adult over 12 months before any evidence-based reduction; it is a calculation from the statutory €920 monthly minimum wage, not a universally published fixed bank-balance requirement. The Article 91 work rule must not be extended to secondary students, unpaid trainees or volunteers. Embassy/VFS filing eligibility for Sri Lankan residents remains a live operational confirmation.



## 10. Slovakia targeted official-source recheck — 26 November 2026

- Rechecked Slovak MFA residence guidance and Ministry of Labour indexation. Section 24 study residence may cover the expected study duration up to six years; university study has a separate checklist. The one-adult subsistence minimum effective 1 July 2026 is EUR 295.22/month, making EUR 3,542.64 the 12-month statutory means calculation. This is not tuition or a realistic all-in living-cost budget.
- Rechecked the New Delhi Embassy university D visa checklist: EUR 90 administrative fee, passport, admission decision in Slovak, criminal records with required legalisation/translation, flight reservation and 120-day health cover. The EUR 56/day amount belongs to the separate language-school checklist, not the university D visa checklist.
- Added a source record for the Embassy 10 August 2026 academic-year 2025/2026 appointment notice. Institution submits appointment request; applicants/agents cannot request directly. After BLS/VFS submission, mandatory Embassy interview is scheduled for the following day. Confirm the 2026/2027 procedure before filing.
- Sri Lankan public documents require relevant Sri Lankan MFA legalisation followed by Slovak Embassy New Delhi superlegalisation. Italy representation in Colombo applies to short-stay Schengen visa applications only; it does not establish Slovak national D visa handling.
- University students holding study-purpose temporary residence may work up to 80 hours/month without an employment permit. Eligible university graduates may apply for a nine-month job-search/business extension subject to requirements. Neither work nor post-study extension guarantees employment.
- Slovakia dashboard remains **Pending human review**. The current academic-year appointment schedule and applicant-specific consular acceptance remain operational checks.


## 11. Spain targeted official-source recheck — 26 November 2026

- Rechecked the Spanish Ministry of Inclusion study-stay guidance, New Delhi Embassy's current English study-visa checklist, and Royal Decree 1155/2024 on BOE. The national study visa is for eligible stays exceeding 90 days; it must not be conflated with a Schengen short-stay C visa.
- New Delhi's official checklist explicitly gives the 2026 maintenance reference as EUR 600/month for the student, EUR 450/month for the first accompanying family member and EUR 300/month for each additional family member. It requests original sponsor bank statements for the previous six months, signed and stamped. A 12-month student-only calculation is EUR 7,200; tuition and return costs remain separate, and pre-paid accommodation may reduce the maintenance amount under the applicable rule.
- Article 57 provides automatic employed/self-employed work permission for eligible higher-education study authorisations where work is compatible with studies. General limit: 30 hours/week, subject to the intensive vocational-training exception; work is geographically limited to the autonomous community of the study authorisation, with the statutory neighbouring-locality exception. This is not a job or income guarantee.
- The New Delhi Embassy confirms Sri Lanka is in its consular district; Colombo is an honorary consulate. The Embassy's current study-visa page directs applicants to BLS VAC by prior appointment, but the exact currently designated centre and acceptance procedure for Sri Lankan residents must be confirmed directly. Do not infer that an India-based VAC is accessible.
- Current checklist requires Spain-authorised health insurance with broad public-health-equivalent cover and, for adult applicants staying over 180 days, criminal-record certificates covering the previous five years of residence and a medical certificate. Indian PCC/apostille instructions must not be copied to Sri Lankan applicants; confirm Sri Lankan issuing, legalisation and translation steps with the Embassy.
- Eligible graduates reaching at least EQF level 6 may qualify for the job-search/business-project residence route under Article 190(10) and Law 14/2013. It is not automatic for every course and does not itself authorise work.
- Dashboard sources es1–es3 were refreshed to the current New Delhi checklist, English Ministry study-stay page and BOE consolidated regulation. A Sri Lanka-specific document/insurance review rule was added. All Spain records remain **Pending human review**; no legal approval or automated monitoring coverage is claimed.


## 12. Sweden targeted official-source recheck — 26 November 2026

- Rechecked the live Swedish Migration Agency higher-education page, the 11 June 2026 new-rules notice, the 1 October 2026 student-family notice, the post-study job-search guidance, and the Sweden Abroad Sri Lanka residence-permit page.
- 2026 maintenance requirement remains SEK 10,656/month (calculated SEK 127,872 for 12 months). Qualifying free food reduces the monthly requirement by SEK 2,960 and qualifying free accommodation by SEK 4,736. Bank statements must be no more than four months old on the requested permit start date; private individuals are not formal sponsors and family funds must be transferred to the applicant's accessible account. Employment income needs an employment certificate and payslips; a job offer is insufficient.
- For applicable Bachelor's/Master's permits granted on or after 11 June 2026, paid work is generally limited to 15 hours/week during semesters. June–August and specified education/institution-related exceptions apply. Overwork may cause revocation or refusal of extension. Do not repeat the former unrestricted-work advice.
- The same 2026 reforms require 37.5 credits in the first study year and 45 credits per subsequent year, plus address notification within 30 days, subject to transitional/population-registration provisions.
- From 1 October 2026, accompanying family members staying up to one year need comprehensive health insurance; the legal-guardian condition applies to specified children. Student-family maintenance amounts remain unchanged.
- Sri Lanka biometrics must be submitted at the Embassy of Sweden in New Delhi. The Sweden Abroad Sri Lanka page lists Colombo permit-card collection by appointment Tue–Thu, 10:00–12:00; confirm card arrival and appointment before travel.
- Sweden dashboard source notes and financial rule updated; expected future part-time earnings and job offers are expressly excluded from proof-of-funds calculations. All Sweden rules remain **Pending human review**.


## 13. Switzerland targeted official-source recheck — 26 November 2026

- Rechecked the Embassy of Switzerland in Sri Lanka national-visa landing page and jurisdiction page (both published 31 August 2026), the student D-visa checklist (printed 02/2026; the current document page lists the PDF as updated 9 June 2026), SEM FAQ Working / Entry and the cantonal student guidance.
- Sri Lankan residents apply for national visas at the Embassy of Switzerland in Colombo. Student applications are forwarded to the competent canton; the Embassy may issue the visa only after cantonal approval.
- The checklist requires personal appearance by prior appointment, three signed D forms, four photos, academic/CV evidence, study rationale and future plan, admission and tuition-payment proof, sponsor undertaking, six months of bank movements and balance proof, sponsor ID and relationship proof, language test and official translations. Sinhala/Tamil/Dhivehi documents need official translation into English, German, French or Italian. Two A4 copy sets are required. Listed visa fee is free.
- Processing-time discrepancy: the current Embassy web page estimates 8–12 weeks total, varying by canton and case; the PDF printed 02/2026 says approximately three months for cantonal decision plus up to five further days for visa after authorisation. Neither is a guarantee; confirm directly before client commitments.
- The checklist contains no universal CHF amount. Federal and cantonal sources require sufficient means but the amount/evidence must be confirmed for the intended canton. Do not quote CHF 21,000/30,000 as a national student threshold.
- Non-EU/EFTA university/UAS students may seek cantonal work approval no earlier than six months after course start, generally max 15 hours/week outside holidays, with university compatibility confirmation and employer application. Work is not automatic. Eligible Swiss higher-education graduates may have up to six months to seek qualified work, subject to the overriding scientific/economic interest test.
- All Switzerland rules remain **Pending human review**; no job, visa or processing outcome is guaranteed.


## 14. Liechtenstein official-source recheck — 26 November 2026

- Rechecked the Liechtenstein Migration and Passport Office study L-permit page, general third-country residence page, University of Liechtenstein FAQ/housing guidance and the joint 2026 Swiss Embassy Colombo student D-visa checklist.
- The Article 19 study L-permit is expressly described as available to all nationalities; max 12 months at a time, renewable before expiry if studies continue. Full application due at least 14 days before study/training starts; visa-required applicants should apply earlier. Third-country applicants must wait abroad for visa assurance/issuance.
- The general third-country residence page's discretionary permit policy must not be misrepresented as a student L-permit quota. The special Article 19 route must be assessed on its own requirements and the exact programme.
- Work: non-EEA/non-Swiss students at the University of Liechtenstein may work up to 35% only where work is study-related, and all employment requires prior authorisation. The University says the employer submits the employment-commencement request. Do not promise unrestricted holiday work.
- University admission as a guest student is insufficient for residence. Published non-EU tuition is CHF 1,250/semester for degree programmes; estimated living costs CHF 1,500/month; dormitory rooms around CHF 400–600/month. These are budgeting references, not a statutory maintenance amount. University CHF 3,000 deposit/bank guarantee is a separate institution arrangement, not a government fee.
- Joint Colombo D-visa checklist requires three D forms, four photos, academic/CV evidence, personal study/future/departure letter, admission and tuition payment, sponsor undertaking and six-month bank evidence, sponsor ID/relationship, language-test proof (with stated scholarship exception), family-bond evidence, two A4 copy sets and official translations.
- CHF 30/day is a short-stay student border reference only, not a long-stay L-permit funds rule. No official universal student maintenance amount was located.
- All Liechtenstein rules remain **Pending human review**; do not promise visa, work, or post-study outcomes.


## 15. Luxembourg official-source corrections — 26 November 2026

- **Funds correction:** the current FNS table at June 2026 index 992.24 gives a one-adult maximum REVIS inclusion allowance of EUR 1,944.40 (adult base EUR 972.20 + household common-cost component EUR 972.20). 80% arithmetic reference = EUR 1,555.52/month. The old EUR 777.76 figure was only 80% of the adult base component and must not be used as the single-adult total. Guichet does not define the REVIS household base for foreign students, so no fixed threshold is certified; obtain Immigration confirmation.
- **Sri Lanka route:** New Delhi Embassy updated 23 November 2026 says Sri Lankan long-stay D applications are processed by New Delhi and couriered through Honorary Consulate Colombo. EUR 50 fee is listed for new D process. The 25–30 working-day recommendation is under the old AST transitional section only, not a new-route service guarantee.
- **Arrival:** first residence card page updated 1 October 2026 requires commune arrival declaration within 3 days, medical/TB screening and first residence permit filing no later than 3 months before Visa D expiry. Residence card issuance fee EUR 80; biometrics and suitable accommodation evidence required.
- **Work:** current Guichet page sets average 15 hours/week over a month outside studies; paid school-holiday work, doctoral research and University of Luxembourg assistant contracts are exceptions. Employer must submit declaration before hiring/contract changes and notify start within 3 working days. Older EU Portal first-two-semester Bachelor restriction remains an unresolved discrepancy; no automatic harmonisation.
- **Post-study:** current Guichet page states a non-renewable 12-month job-search/business-creation permit for eligible Luxembourg Master's graduates and doctoral graduates. Apply at least 30 days before expiry; funds at 80% REVIS and comprehensive insurance. This supersedes the 9-month statement in the prior draft. Ordinary Bachelor's graduates are not listed.
- **Separate graduate work route:** current student renewal page describes a simplified salaried/self-employed route for graduates completing a university course of at least 5 years, with work directly related to academic training. Keep separate from the 12-month search permit.
- **Renewal:** student permit renewal due at least 2 months before expiry; EUR 80 card fee.
- All Luxembourg rules remain Pending human review.


### Family reunification — do not state a blanket refusal or entitlement
- The current Guichet family Visa D page (updated 1 October 2026) lists a spouse/registered partner aged over 18 and unmarried children under 18 as potential family-reunification applicants joining a third-country sponsor. The sponsor must show stable and sufficient resources (assessed against the average monthly social minimum wage over 12 months), suitable accommodation and health-insurance coverage for the family.
- The student Visa D page does not expressly confirm whether every student permit holder may sponsor dependants or whether additional conditions apply. The correct counselling status is **case-specific / unconfirmed**, not "automatic entitlement" and not a categorical "not eligible". Obtain written confirmation from Immigration before promising spouse/child applications.
- Official page: https://guichet.public.lu/en/citoyens/immigration/vivre/non-luxembourg/immigration/pays-tiers/membre-famille/regroupement-familial.html

### Medical screening source
- The current Guichet medical page confirms that third-country nationals staying over 3 months generally need a medical examination and tuberculosis screening; the health certificate is required before the residence-permit application can be processed. Official page: https://guichet.public.lu/en/citoyens/immigration/vivre/luxembourg/autres/controle-medical.html


## 16. Malta official-source recheck — 26 November 2026

- Separate the visa-stage Student National Visa checklist funds (75% of national minimum wage per study month; 2026 arithmetic reference EUR 745.68/month) from the post-arrival study residence FAQ funds (60% of annual minimum wage or poverty line, whichever higher, adjusted for household and duration). The exact poverty-line amount and case calculation require Identità confirmation.
- Visa-stage MQF 5+ travel insurance in the August 2025 checklist is at least EUR 30,000 for 91 consecutive days; the current residence FAQ describes full-study-period private insurance of at least EUR 100,000, with University of Malta/MCAST/ITS exemption. Do not conflate these.
- Residence accommodation evidence can include registered lease/Housing Authority approval and a Lease Agreement Attestation Form; institution accommodation/free host evidence differs.
- Current Identità Expatriates Unit page confirms full-time MQRIC-recognised MQF 5+ qualification at MFHEA-licensed institution; EUR 50 study residence application fee.
- Current Identità work page: qualifying MQF 5+ full-time higher-education students may work up to 20 hours/week from first year after residence permit and Jobsplus licence. Other >90-day courses not under S.L. 217.22 may be considered only after 3 months, subject to Jobsplus conditions and sectors.
- Timing: Identità FAQ says up to 8 weeks and apply at least 8 weeks before course; VFS Sri Lanka says minimum 6–8 weeks; August 2025 checklist says 9 weeks. Use 9 weeks as conservative planning, not a guarantee.
- Fees: VFS Standard EUR 100 + EUR 100 service fee; Extended EUR 150 + EUR 150 service fee. Residence permit fee EUR 50. Recheck live fees.
- One-time post-study route: up to 9 months for eligible MQF 5+ graduates, apply before student permit expiry; it is not a work permit.
- All Malta rules remain Pending human review.


## 17. Netherlands official-source recheck — 26 November 2026

- 2026 IND study norm for university/HBO: EUR 1,130.77/month; 12-month arithmetic EUR 13,569.24. Tuition is excluded. MBO norm EUR 928.58/month. Amount changes annually.
- Student residence route requires accredited full-time programme and an IND-recognised sponsor; institution submits the application and MVV where required. Minimum study progress generally 50% of annual credits. IND fee EUR 254 and 60-day decision period, subject to extensions.
- Work: TWV required for employment; student chooses up to 16h/week during academic year or full-time June–August. Study-related internship exemption requires the prescribed agreement. No job guarantee.
- Sri Lanka: if IND decision letter directs MVV collection in Sri Lanka, appointment at Dutch Embassy Colombo within 3 months; passport valid at least 6 months and 2 blank pages; sticker may take up to 10 working days.
- Study-only students generally need private/home-country cover, not Dutch public basic insurance. Paid work triggers Dutch basic health-insurance obligation; self-employed students should seek SVB Wlz assessment.
- Orientation year: eligible graduates/researchers may receive a non-renewable 1-year permit; detailed Dutch-degree / designated foreign-institution criteria and 3-year application window apply. It allows work without TWV.
- IND says a student's institution can apply for family-member residence permits; family members under this student route are not allowed to work. Do not promise automatic family approval.
- All Netherlands rules remain Pending human review.


## 18. Norway official-source recheck — 26 November 2026

- UDI Sri Lanka-personalised university/higher-education study route: NOK 15,488/month or NOK 170,368/year for 2026/27; semester funds NOK 77,440 autumn / NOK 92,928 spring. Tuition is separate and current 2026/27 invoice or exemption must be obtained; UDI's personalised page still has a 2025/26 tuition reference.
- UDI adult study-permit fee NOK 5,400; under 18 NOK 2,700.
- Work permission attached to granted study permit: up to 20 hours/week during study, full-time during holidays; no self-employment; no work, including remote work, before permit grant.
- Eligible graduate job-seeker permit: apply before current student permit expiry, at least one month before expiry; funds NOK 28,448/month or NOK 341,373/year; own funds, usually Norwegian bank account; max one year; may work full-time/part-time while seeking skilled work; no self-employment.
- Sri Lanka residence permit submissions through VFS Colombo, forwarded to Norwegian Embassy New Delhi and UDI. Police residence-card appointment after arrival, normally within 7 days or first available.
- Fee discrepancy: Norway in Sri Lanka mission page still lists EUR 17 service + EUR 5.50 courier (July 2026), while current VFS page lists EUR 20 service, EUR 18 passport resubmission if requested, and LKR 4,950 mandated fee for Sri Lankan passport holders. Verify live VFS checkout and do not treat optional charges as automatic.
- All Norway rules remain Pending human review.


## 19. Cyprus official-source review — 26 November 2026 (EU, non-Schengen)

- Cyprus is an EU/euro-area member but is **not yet fully applying the Schengen acquis** and does not issue Schengen visas. The student route is a Cyprus national entry permit and temporary residence permit, not a Schengen student visa; Cyprus residence documents do not themselves provide visa-free Schengen travel.
- The Migration Department states that a recognised higher-education institution submits the entry-permit application; the application must be lodged while the student is outside Cyprus or holds a valid residence permit, not while in Cyprus as a tourist. After arrival, register in the Aliens Register and apply for the temporary residence permit within 7 days. Permit is up to one year, renewable annually subject to study progress.
- General Government student page does not publish a single universal financial threshold. University of Cyprus requires EUR 7,000 (reduced to EUR 5,000 for 50%+ scholarship; waived for full scholarship) as an institution-specific example. Do not generalise to all institutions.
- Work under 2026 Decree KDP 126/2026: eligible full-time students must complete first academic semester and enrol in second (not Foundation/high-school); only specified occupations/sectors; maximum 20h/week in classes and 38h/week in breaks; employer contract and Department of Labour approval required.
- Post-study residence permit up to 12 months only for EQF level 7 (Master's or higher), with proposed work/business corresponding to study level. Not a general Bachelor's graduate route.
- Fees: entry+residence EUR 70; with ARC EUR 140; residence issuance/renewal EUR 55; first Aliens Register registration EUR 70. Complete entry-permit target one month; residence-permit target three months.
- Sri Lankan applicants: Cyprus High Commission New Delhi has parallel accreditation; VFS contract from 21 July 2026 includes Sri Lanka but lists India centres only. Institution submits entry-permit application. Exact passport endorsement/VFS route must be confirmed directly with university and High Commission.
- University of Cyprus documents (criminal record, health tests, insurance, local bank balance, certified housing) are institution-specific examples, not universal national requirements.
- All Cyprus rules remain **Pending human review**.


## 20. Europe dashboard country-rule gap remediation — 26 November 2026

A final dashboard review found that several country research files existed while the dashboard still showed only a generic "Needs official-country verification" placeholder. The following entries have now been replaced with country-specific rules and linked to the existing official source registry:

- **Bulgaria:** Type D / Article 24c study residence; 2026 EUR 620.20 minimum-wage funds benchmark; 20-hour work rule and employer registration; nine-month eligible graduate route; New Delhi Sri Lanka jurisdiction.
- **Latvia:** OCMA invitation / D visa / VFS Colombo and Hello Verify route; EUR 780 general subsistence amount flagged as not confirmed student-specific; Bachelor versus Master's/doctoral work discrepancy; conditional post-study extension.
- **Poland:** 27 April 2026 MOS e-filing; current PLN 1,010 / PLN 823 funds and PLN 2,500 Sri Lanka return funds; full-time work exemption; nine-month graduate route; New Delhi D-visa/VFS process.
- **Romania:** D/SD visa and Letter of Acceptance; separate visa and residence funds; current IGI six-hours/day work rule with older four-hour source conflict; nine-month graduate extension; Colombo Embassy route.
- **Slovakia:** up-to-six-year university study residence; EUR 295.22 monthly statutory subsistence minimum; 80-hours/month versus 20-hours/week work discrepancy; nine-month graduate extension; New Delhi national D-visa route.
- **Slovenia:** study residence up to one year; EUR 484.88 student page versus EUR 507.43 general basic-income discrepancy and un-enacted EUR 1,014.86 proposal; student-service versus ordinary employment distinction; nine-month job-search route; New Delhi national D visa.
- **Switzerland:** Colombo national D visa and cantonal authorisation; no universal national student funds figure; 15-hours/week after six months with cantonal approval; six-month qualified job-search period; 14-day registration and health insurance.

All added dashboard rules remain **Pending human review**. Existing country research documents remain the supporting detailed record; this remediation does not constitute legal approval. The automated source validator confirms unique source IDs and all rule-source references resolve.


## 8. Cross-border legal framework rechecked — 14 December 2026
The European Commission confirms 29 Schengen countries, with Bulgaria and Romania joining 1 January 2025. Cyprus participates in Schengen cooperation but internal border controls have not yet been abolished; Ireland is not in Schengen and maintains its own visa/border policy. The EU common immigration framework for relevant long-stay categories including students applies in all EU countries except Denmark and Ireland. The Schengen 90/180-day rule concerns short stays only.

Directive (EU) 2016/801 Articles 24 and 25 provide a baseline in participating states: student employment access subject to national rules, with a minimum 15-hours/week equivalent limit floor; and a separate post-study job-search/entrepreneurship residence permit possibility of at least nine months for eligible graduates. These are not guaranteed jobs, automatic extensions or identical national conditions. Confirm national implementation, exceptions and the exact student's permit.

Official sources rechecked 14 December 2026:
- https://home-affairs.ec.europa.eu/policies/schengen/schengen-area_en
- https://european-union.europa.eu/live-work-study/immigration-eu_en
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016L0801
- https://education.ec.europa.eu/news/student-visas-in-europe-what-you-need-to-know

The 29-country coverage table above remains a structural inventory, not proof that all 29 country rules have been fully researched or legally approved. In particular, Romania, Slovakia and Slovenia have now received dated official-source rechecks on 14 December 2026; Switzerland's standalone review was added on the same date. These are research refreshes, not legal approval. All country rules remain Pending human review.


## 9. Switzerland standalone review added — 14 December 2026
A dedicated Switzerland review file has now been added at `database/SWITZERLAND-STUDENT-SOURCE-REVIEW-2026-12-14.md`. It consolidates the Colombo 2026 Student Visa D checklist, national D visa / cantonal approval route, no universal nationwide financial figure, six-month/15-hour student work authorisation conditions, six-month graduate job-search possibility, and registration/insurance checks. All rules remain Pending human review.

The earlier table is corrected where a standalone Poland, Italy and Spain review file is now present in the repository tree. The repository tree contains dedicated country review files for Romania, Slovakia and Slovenia as well. The audit therefore finds that all 29 Schengen destinations now have at least a country-specific review file or country evidence record; this does not mean every rule has been freshly reverified or approved. The next work is to refresh older-dated national reviews, resolve identified discrepancies and complete human sign-off.


## 10. Romania, Slovakia and Slovenia official-source recheck — 14 December 2026
Three country review files were refreshed against official government/immigration sources:

- **Romania:** IGI's current dedicated “Studies” page confirms residence-permit filing at least 30 days before expiry, the six-month gross-minimum-salary support test for the residence stage, part-time work up to 6 hours/day, and a 9-month post-graduation job-search/employment/business-formalities extension. The work-hour discrepancy in older IGI wording remains noted for human/mission confirmation. Do not hard-code a RON minimum-wage amount; calculate from the rate in force at filing.
- **Slovakia:** MFA guidance updated 15 August 2026 confirms study residence documentation and a maximum six-year university-study permit. University students may work up to 80 hours/month. The subsistence minimum is EUR 295.22/month from 1 July 2026 (EUR 3,542.64 for 12 months). New Delhi's national study visa instructions were updated 6 October 2026 and use institution-arranged RegVIS appointments; Sri Lankan jurisdiction and legalisation must be confirmed directly.
- **Slovenia:** InfoTujci confirms the study residence route for stays over 90 days, normally up to one year and renewable. The 2026/2027 University of Ljubljana guidance publishes EUR 507.43/month. The Government's 22 October 2026 announcement describes a proposal to double the general sufficient-means figure to EUR 1,014.86; it is not treated as enacted or as the confirmed student threshold without checking the law's adoption and commencement.

Country files refreshed:
- `database/ROMANIA-STUDENT-SOURCE-REVIEW-2026-11-25.md`
- `database/SLOVAKIA-STUDENT-SOURCE-REVIEW-2026-11-25.md`
- `database/SLOVENIA-STUDENT-SOURCE-REVIEW-2026-11-25.md`

**Audit status:** country-specific research exists and was refreshed; all country rules remain **Pending human review**. These updates do not establish that every visa checklist, consular appointment channel, fee, or legal amendment has been independently confirmed for every applicant.


## 11. France official-source recheck — 14 December 2026
France's student source review and dashboard rule were refreshed. Decree No. 2026-526 of 22 June 2026 sets the student sufficient-means threshold at 47% of gross monthly SMIC and entered into force on 1 August 2026. Following the SMIC revaluation on 1 December 2026, official State Prefecture notices and Service-Public confirm **EUR 891.80/month** for applications filed from that date, superseding EUR 877.50. The France-Visas published EEF country list does not include Sri Lanka; use the country-specific France-Visas route and do not assert EEF is mandatory for Sri Lanka. The Sri Lanka page confirms Embassy of France in Colombo decision authority and VFS Global Colombo 9 submission; normal processing is 15 calendar days and may extend up to 60. General student work limit is 964 hours/year, subject to nationality exceptions and status conditions.

Updated files:
- `database/FRANCE-STUDENT-SOURCE-REVIEW-2026-11-25.md`
- `data/sources.json`
- `index.html` France financial rule fr-FR entry

Official sources: https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054300340 ; https://www.cote-dor.gouv.fr/layout/set/print/Demarches/Titres-de-sejour-Asile-Parcours-d-integration-republicaine/Titres.-documents-de-sejour/Titre-de-sejour-pour-etudes-actualisation-du-montant-minimum-des-ressources-au-1er-decembre-2026 ; https://france-visas.gouv.fr/web/france-visas/etudiant ; https://www.france-visas.gouv.fr/en/web/france-visas/sri-lanka .

**Status remains Pending human review.** The 2026 amount is SMIC-indexed and must be rechecked for the actual application filing date. The review does not guarantee a visa or employment.


## 12. Germany official-source recheck — 14 December 2026
Germany's dedicated student review was refreshed against the German Embassy Colombo and Federal Government guidance. The Embassy's current 2026 student checklist confirms EUR 11,904/year (EUR 992/month), two identical application sets, original documents, EUR 75 visa fee payable in LKR, and processing of at least several weeks. The Embassy's 15 June 2026 notice confirms online student visa submission through the Consular Services Portal while retaining an in-person appointment for biometrics, original-document checks and payment. Federal guidance confirms 140 full/280 half workdays (or up to 20 hours/week under the applicable counting method) and an application-based post-study job-search residence permit of up to 18 months for eligible graduates. The separate 2026 university-place-seeking route uses EUR 1,091/month and must not be confused with the admitted-student route's EUR 992/month.

Updated file: `database/GERMANY-STUDENT-SOURCE-REVIEW-2026-11-25.md`.

Official sources: https://colombo.diplo.de/lk-en/service/2702864-2702864 ; https://colombo.diplo.de/lk-en/2775148-2775148 ; https://www.make-it-in-germany.com/en/visa-recognition/visa-types/studying ; https://www.make-it-in-germany.com/en/study-vocational-training/studying-in-germany/prospects-after .

**Status remains Pending human review.** Consular checklists, financial evidence, fee conversion, insurance and appointments require case-date confirmation; this is not legal approval or a visa guarantee.


## 13. Italy official-source recheck — 14 December 2026
Italy's country review was refreshed against the Universitaly national procedures for 2026/27 and 2027/28, MAECI's Study in Italy FAQ, Embassy Colombo's Study Visa Checklist Version 3/2026, the Embassy's direct VFS appointment instructions and the live VFS Sri Lanka fee table. The national ordinary-degree visa deadlines are 30 November 2026 for 2026/27 (now passed as at this audit) and 31 October 2027 for 2027/28. Other categories have no single national deadline but applications cannot be later than teaching start; earlier institution deadlines apply. MAECI confirms EUR 10,179.85 first-year means plus return travel for university-enrolment visa routes, while Colombo's checklist asks for evidence of funding/traceability for the entire course: this wording discrepancy requires written case-specific clarification and must not be simplified in counselling. VFS currently lists LKR 18,200 Type D student visa fee plus LKR 6,370 Colombo service charge. The Embassy says processing may take up to three months and applicants must book directly. MAECI confirms 8 working days for the residence-permit application after arrival and up to 20 hours/week / 1,040 hours/year subordinate work.

Updated file: `database/ITALY-STUDENT-SOURCE-REVIEW-2026-11-25.md`.

Official sources: https://www.universitaly.it/it/studenti-stranieri ; https://www.esteri.it/en/ministero/sportello_info/domandefrequenti/studiare-in-italia/ ; https://ambcolombo.esteri.it/it/servizi-consolari-e-visti/servizi-per-il-cittadino-straniero/visti/moduli-richiesta-visti/study-visa-checklist/ ; https://visa.vfsglobal.com/one-pager/italy/srilanka/english/ .

**Status remains Pending human review.** The 2026/27 ordinary-degree deadline has passed; no late filing should be promised without written confirmation. This review is not legal approval or a visa guarantee.


## 14. Poland official-source recheck — 14 December 2026
Poland's dedicated review was refreshed against the Embassy of Poland in India, Office for Foreigners/MOS and Study.gov.pl. The Embassy's national D-study visa page explicitly includes Sri Lanka under New Delhi jurisdiction (not Mumbai); applicants register through e-Konsulat and submit in person at the designated VAC. The page links the 14 May 2026 study checklist and gives a normal 15-day national visa decision period, extendable to 30 days in justified cases. Do not confuse this with Schengen C visa representation in Colombo.

For in-country study temporary residence, MOS continues to state PLN 1,010/month after actual accommodation costs for a single applicant, or PLN 823/month for the student and each dependant, plus PLN 2,500 return funds for Sri Lanka under the non-neighbouring-country band; tuition and actual housing costs are additional. From 27 April 2026 study temporary residence applications are submitted electronically through MOS, with university-signed annex, applicant electronic signature and UPO. This does not replace initial D visa filing through e-Konsulat/VAC.

Study.gov.pl confirms eligible non-EU full-time students holding a Polish study D visa or study temporary residence permit may work without a separate work permit. Eligible full-time graduates may apply once for a nine-month graduate residence permit to seek employment or prepare a business; neither work nor post-study residence is guaranteed. MOS lists PLN 340 stamp duty and Study.gov.pl lists a separate PLN 100 standard residence-card fee (possible PLN 50 reduction for eligible students).

Updated file: `database/POLAND-STUDENT-SOURCE-REVIEW-2026-11-25.md`.

Official sources: https://www.gov.pl/web/india/d-type-national-visa---study2 ; https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/study/permit-studies/ ; https://study.gov.pl/visa-application ; https://study.gov.pl/work-and-internships .

**Status remains Pending human review.** Confirm current consular appointment, VAC, checklist, funds, insurance and fees for each applicant. This is not legal approval or a visa guarantee.


## 15. Portugal D4 student route — official-source recheck 14 December 2026
Portugal's New Delhi Embassy D4 checklist has been rechecked. It states a four-month (120-day), two-entry residence visa and a standard processing period of 60 calendar days counted from receipt by the Embassy Consular Section; an interview may be requested. Do not substitute a generic 15-day/30-day national visa processing estimate for the D4-specific period. The D4 checklist explicitly requires Sri Lankan-issued certificates to be authenticated by Sri Lanka's Ministry of Foreign Affairs and then legalised by the relevant Embassy/High Commission in New Delhi. It also asks for six months of original bank-issued, stamped and signed bank statements and three years of ITRs. Reconfirm checklist currency with the Embassy.

The Sri Lanka MFA diplomatic directory lists the Embassy of Portugal in New Delhi. This confirms the diplomatic post listing but does not by itself prove VFS India residence eligibility or the accepted D4 filing channel for a Sri Lankan resident. Obtain written confirmation from the Consular Section before directing an applicant to VFS or arranging legalisation. Do not assume VFS Colombo accepts national D4 applications.

The 2026 financial benchmark remains a calculated €11,040 (12 × €920) under Portaria 1563/2007 and Decreto-Lei 139/2025, subject to evidenced accommodation/food reductions and any specifically applicable exemption. AIMA's generic means page still displays €870 for 2025; do not quote it as the 2026 amount. Separate this statutory calculation from the D4 checklist's bank-statement/ITR evidence. Eligible Article 91 permit holders may work under Article 97; the up-to-one-year Article 122(1)(p) post-study route is limited to eligible master's/doctoral graduates and research-permit holders. Lei 62/2026 effective 11 September 2026 revoked the former Article 91(4) in-country route.

Updated file: `database/PORTUGAL-STUDENT-SOURCE-REVIEW-2026-11-25.md`.

Official sources: https://www.vfsglobal.com/one-pager/portugal/india/english/pdf/d4-checklist.pdf ; https://www.mfa.gov.lk/diplomatic-missions/diplomatic-corps ; https://diariodarepublica.pt/dr/detalhe/decreto-lei/139-2025-992879809 ; https://diariodarepublica.pt/dr/detalhe/portaria/1563-2007-628798 ; https://aima.gov.pt/en/estudar/autorizacao-de-residencia-emitida-a-estudantes-do-ensino-superior-art-o-91 .

**Status remains Pending human review.** D4 appointment, VFS eligibility, document legalisation, current checklist and fee must be confirmed per applicant. No visa or employment outcome is guaranteed.


## 16. Czechia student route — official-source recheck 14 December 2026
The Embassy of the Czech Republic in New Delhi's long-stay page explicitly lists Sri Lanka within its jurisdiction for long-term visa and long-term residence applications. Study appointments use timed email-registration windows and randomized allocation. The Embassy's repeat notice for January–March 2027 was published 7 December and updated 10 December 2026; the repeat registration took place on 9 December 2026 from 11:00 to 17:00 India local time and the notice expired on 11 December. That window is closed as of this audit. Do not advise applicants to send a registration email now or reuse historic dates. The Embassy's 2026 study notice listed 360 applications for the year; the next registration period must be checked on the live Embassy website.

IPC confirms the proof-of-funds formula based on CZK 3,130 subsistence minimum: 15 × CZK 3,130 for the first month plus 2 × CZK 3,130 for each full month thereafter; six months CZK 78,250 and 12 months CZK 115,810. MPSV's 1 October 2026 update confirms CZK 3,130/month. This is not an all-in budget; accommodation, tuition, travel and insurance remain separate unless covered by accepted evidence. Study-related public/legal-person support, school coverage or eligible grants may substitute only under the IPC conditions.

Eligible full-time students in accredited university programmes have free access to the labour market; do not generalise this to all private, part-time, language or non-accredited programmes. Eligible graduates holding a study long-term residence permit who complete a Czech university-accredited programme may apply for a non-extendable residence permit of up to nine months to seek employment/start a business. This is not automatic and must be applied for before the current permit expires.

Updated file: `database/CZECHIA-STUDENT-SOURCE-REVIEW-2026-11-25.md`.

Official sources: https://mzv.gov.cz/newdelhi/en/ko/visa_information/long_term_visa_long_term_residence ; https://mzv.gov.cz/newdelhi/en/ko/news/important_information_repeat.html ; https://ipc.gov.cz/en/forms-and-documents/documents/proof-of-funds-for-the-residence-finances/ ; https://mpsv.gov.cz/en/living-and-subsistence-minimum ; https://ipc.gov.cz/en/visa-and-residence-permit-types/third-country-nationals/long-term-residence-permits/long-term-residence-permit-for-the-purpose-of-seeking-employment-or-starting-a-business/ .

**Status remains Pending human review.** Appointment dates and consular requirements change; verify current Embassy instructions and applicant-specific eligibility before counselling.


### Czechia appointment calendar correction — 14 December 2026
The current English Embassy page for the Sri Lanka/Bangladesh/Bhutan/Maldives/Nepal group now publishes the 2027 registration calendar. The 9 December 2026 repeat window for Jan–Mar 2027 is closed. The next registration is **8 March 2027, 11:00–17:00 India local time**, for April–May submissions. Further windows: 3 May (June), 7 June (July), 7 July (August), 2 August (September), and 6 September (October–December), all 11:00–17:00 India time. Maximum 360 applications in 2027. Each window is an email registration, not an appointment guarantee; allocation is randomized. Follow the exact live page, one email per applicant, passport number only as subject, required PDF attachments, no duplicate or automated submissions.

Controlling official page: https://mzv.gov.cz/newdelhi/en/ko/visa_information/long_term_visa_long_term_residence/booking_appointments_for_submission_of_1.html


## 17. Croatia student route — official-source recheck 14 December 2026
Croatia's 2026 Aliens Act amendment NN 55/2026 Article 16 amended Article 89: university-study temporary-stay holders may work as employees, self-employed or student workers up to **25 hours per week**, except where internship is an integral part of the study programme. The amendment entered into force 4 June 2026. Older MUP and European Commission student pages still display 20 hours/week and are stale on this specific point; the later enacted law controls.

MUP's 2026 funds calculation previously recorded in the country review remains €362.25/month subsistence (25% of the €1,449 average net salary base) plus €869.40 return funds (60%), subject to any accepted scholarship evidence and current MUP salary-base updates. This is not an all-in budget and excludes tuition and actual living costs.

The Croatian MFA confirms D visa is an entry document after temporary-stay approval (or the limited statutory exception), valid up to six months with approved stay up to 30 days. Personal application and fingerprints are required; the D checklist includes 30-day Schengen medical insurance with EUR 30,000 minimum, travel evidence, approved temporary stay and a EUR 93 fee. Register with the competent police station within 30 days from the visa validity start. Sri Lanka is covered by the Embassy in New Delhi; a Colombo honorary consulate is listed. Although MFA lists a Colombo VFS for visa applications, D-specific filing route must be confirmed in writing; do not infer that short-stay C visa procedures apply to D visa.

The EU portal (15 Sep 2025) describes one year post-study stay renewable once, but the current MUP guidance reviewed here does not independently confirm its current statutory conditions. Retain post-study option as unconfirmed pending Croatian legal reviewer verification. Keep the country review Pending human review.

Updated file: `database/CROATIA-STUDENT-SOURCE-REVIEW-2026-11-25.md`.

Official sources: https://narodne-novine.nn.hr/clanci/sluzbeni/2026_05_55_692.html ; https://mvep.gov.hr/consular-information-259678/visas-264601/issuance-procedure-264602/applying-for-long-stay-visa-d-and-supporting-documents-264607/264607?big=1 ; https://mvep.gov.hr/embassies-and-consulates/embassies-of-the-republic-of-croatia-in-the-world/244601?country=130 ; https://mup.gov.hr/stranci-281595/281595 .

**Status remains Pending human review.** Confirm exact D-visa filing channel, current fees, current salary base and post-study route with competent Croatian authorities before advising a client.


## 18. Hungary student route — NDGAP and Sri Lanka Embassy recheck 14 December 2026
Hungary's current NDGAP student factsheet confirms eligibility for full-time study at state-recognised higher-education institutions (and specified preparatory programmes), required language ability, admission/student status and tuition payment evidence. Financial evidence is assessed for subsistence, accommodation, health care and return travel; the current factsheet gives no universal monthly HUF/EUR minimum. Acceptable evidence includes applicant bank/savings and transaction statements, notarised family support declaration with sponsor-capacity evidence, regular income or scholarship. Do not invent a fixed funds threshold or count anticipated part-time earnings.

Study residence permits may be issued for at least one year or shorter course duration, maximum three years per document; extension one to three years subject to current status and presence requirements. A visa-required Sri Lankan applicant files the residence application at the competent mission; the application includes the entry visa. Following approval, the D visa is single-entry, valid three months, permits up to 30 days to enter and collect the permit; failure to enter and start residence within three months invalidates approval. Decision on merits is stated within 60 days. Study permit holders may work up to 30h/week during study periods and full-time up to 90 days/year outside study periods; general family reunification is not available to study permit holders.

The Embassy of Hungary in New Delhi's Sri Lanka-specific D-visa instruction was checked: Sri Lankan applicants request an appointment at **appointment.del@mfa.gov.hu**; on the Embassy-allocated appointment, the application and biometrics are lodged at **VFS Colombo, 675 Dr Danister De Silva Mawatha, Colombo 09**. The Embassy may conduct an online consular interview. Germany represents Hungary for Sri Lankan residents only for short-stay C Schengen visas; it is not the national study D-visa channel. The Embassy page's 2025 employment/guest-worker nationality restriction is not a blanket ban on the separate study route.

Post-study: eligible graduates may apply for the job-search/business-start permit only while their study permit remains valid, after successful completion and where the intended job/business matches the qualification level. Apply in Hungary through Enter Hungary at least 15 days before expiry; maximum nine months, non-extendable.

Updated review: `database/HUNGARY-STUDENT-SOURCE-REVIEW-2026-11-25.md`. Sources: https://oif.gov.hu/en/residence-of-the-student-pupil ; https://oif.gov.hu/en/residence-permit-for-the-purpose-of-seeking-a-job-or-starting-a-business ; https://delhi.mfa.gov.hu/en/3-d-type-long-term-resident-permit-application ; https://delhi.mfa.gov.hu/en/21-short-term-stay-in-hungary-not-exceeding-the-90-days-period .

**Status remains Pending human review.** Verify current D-visa fee, appointment availability, checklist/legalisation and named programme eligibility before counselling.


## 19. Greece student route — Law 5275/2026 and Sri Lanka D visa recheck 14 December 2026
Government Gazette Series A Issue 17, published 6 February 2026, confirms Articles 30–32 changed the student pathway:
- H.1 study residence permit is valid for the maximum duration of the specific programme and renewable while student status and statutory requirements continue. Programme-length permit holders must submit enrolment/exam participation and academic progress evidence every two years; permit can be revoked for failure to meet this reporting duty. An extra year for Greek-language study may be added where requested by the institution. Residence permit fee EUR150.
- H.1 students may work only part-time, outside study hours, up to **20 hours/week**. This replaces any old claims of 15-hour minimum or 25/30-hour work ceilings.
- Eligible H.1 graduates may obtain H.11 for one year to seek employment or start a business matching their study level. At least three months after H.11 issuance, they must demonstrate a genuine possibility of employment/business corresponding to qualification. H.5.2 college-study graduates are expressly included by the 2026 amendment, subject to conditions.

Funds: Attica Decentralized Administration currently publishes EUR400/month minimum for H.1 study residence applications, with renewable-funds declaration and bank statements/transfers/scholarship evidence; it also lists EUR150 permit fee and EUR16 card fee. Record EUR400 as an official Attica checklist figure only; it is not yet independently confirmed as a uniform nationwide statutory minimum. Do not use unverified EUR650 claims as the law.

Sri Lanka: Greek MFA confirms New Delhi Embassy is competent authority and links directly to GVCW Sri Lanka. GVCW National D page accepts long-stay D for study; passport validity at least 18 months; PCC no older than three months and attested by Sri Lanka MFA Colombo; processing at Embassy discretion; interview may be scheduled after application receipt; insurance must cover D visa validity with specified start date. Confirm current study-specific document checklist, D fee and insurance before client filing. Do not substitute Schengen C visa fee/timing.

Updated review: `database/GREECE-STUDENT-SOURCE-REVIEW-2026-11-25.md`.
Official sources: https://www.mfa.gr/media/2026/05/%CE%9D-5275.2026-%CE%9D%CE%9F%CE%9C%CE%99%CE%9C%CE%97-%CE%9C%CE%95%CE%A4%CE%91%CE%9D%CE%91%CE%A3%CE%A3%CE%97-1.pdf ; https://apdattikis.gov.gr/en/documents/ ; https://www.mfa.gr/missionsabroad/en/india-en/visas ; https://lk-gr.gvcworld.eu/en/visa-info-long-term-national-d-visa ; https://www.mfa.gr/en/bilateral-relations/sri-lanka/ .

**Status: Pending human review.**


## 20. Iceland student residence and Sri Lanka entry-visa route — rechecked 14 December 2026
Official Directorate of Immigration guidance remains current for the 2026 amended framework:
- Maintenance funds: ISK259,951/month individual; ISK415,922/month married couple; +ISK129,976/month per additional adult family member. The revised individual/couple amounts apply to applications received from 18 May 2026. Student applicants must demonstrate independent funds for the entire permit period; third-party support is generally not accepted except a legally resident marital spouse supporting both. Cash, real estate and uncertain investment income are not accepted.
- Student application: 18+; 30 ECTS per semester for full-time university study; original paper application and supporting documents sent to Directorate of Immigration. Receipt deadline 1 May for fall and 1 October for spring. Processing fee ISK70,000, non-refundable, by bank transfer.
- Insurance: valid in Iceland for at least three months from domicile registration; minimum cover ISK2,000,000. National health insurance generally starts after three months of registered domicile.
- Renewal: up to one year at a time; every renewal requires at least 75% of a full-time course load during academic year.
- Work: valid permit holders may work as employees up to 60% of full-time across all employers; full-time during scheduled academic breaks; no self-employment. First-time applicants cannot work until permit issued; report employment at renewal. Do not invent weekly hour conversion.
- Post-study: eligible Bachelor's/Master's/Doctoral graduates of Icelandic universities may renew student permit up to 18 months to seek specialist employment. Doctoral graduates may qualify for a separate 12-month specialist job-seeking permit.
- Sri Lanka: official entry visa list routes Colombo through Royal Norwegian Embassy / VFS Global. MFA sends entry D-visa request after student residence approval. Do not confuse this with short-stay Schengen C-visa filing.

Official sources: https://island.is/en/residence-permit-students/requirements ; https://island.is/en/residence-permit-students ; https://island.is/en/residence-permit-students/residence-rights ; https://island.is/en/o/directorate-of-immigration/news/new-residence-and-work-permit-rules-take-effect ; https://island.is/en/o/directorate-of-immigration/news/student-residence-permits-work-permits-no-longer-required ; https://island.is/en/embassies-issuing-entry-visas .

**Status: Pending human review.** Confirm current bank transfer instructions, Norwegian Embassy/VFS D-visa appointment/fees, Sri Lankan PCC legalisation, insurance and course eligibility for each applicant.


Iceland post-approval step verified 14 Dec 2026: after approval the Directorate sends an entry D-visa request to the designated embassy. The student must then attend a photo appointment, submit domicile notification, and complete a medical examination within two weeks of arrival if applicable. These steps must be completed within 90 days of approval or the residence permit may not be issued; serious consequences may include unlawful stay, expulsion or re-entry ban. Official page: https://island.is/en/residence-permit-students/permit-granted .
