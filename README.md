# VisaWatch — Counsellor dashboard and official-source monitor

## What this project does
- Responsive dashboard covering the 12 selected destinations: UK, Canada, Australia, New Zealand, UAE/Dubai, USA, Malta, Finland, Ireland, Switzerland, Germany and Russia. Russia is treated separately from the Schengen/European routes.
- Rules Library, official-source registry, counsellor checklist, Sinhala/English interface controls and a first-year budget calculator for the 12 selected destinations.
- Python script checks visible text on listed official pages and records monitoring results.
- GitHub Actions workflow is scheduled daily at **09:00 Sri Lanka time (03:30 UTC)**. You can also run it manually from the Actions tab.
- The public Version 1 website is published through GitHub Pages. The Cloudflare Worker configuration is retained separately and should not be treated as the primary public link unless independently re-verified.

## Live website and automated checks
- Primary website: https://supunchandimal08-cell.github.io/visa-watch/
- Country budget calculator: https://supunchandimal08-cell.github.io/visa-watch/country-budget.html
- Country rules review: https://supunchandimal08-cell.github.io/visa-watch/country-rules-review.html
- Repository: https://github.com/supunchandimal08-cell/visa-watch
- Daily monitoring workflow: `.github/workflows/daily-monitor.yml`
- Website validation checks JSON structure, required source entries, Python syntax, data paths and required safety labels.
- Latest GitHub Pages deployment and live smoke test completed successfully on 16 December 2026. The smoke test checks the homepage, country budget calculator (12 selected destinations), country rules review, client guide, training page, Dubai calculator and monitoring JSON.

## Client records — pre-deployment only

The current client assessment and document tracker are demonstration/intake aids stored in the open browser page; they are **not** a shared company client database. Do not enter real client personal or financial information into the demo.

A proposed Supabase database foundation and security setup guide are in:
- `database/client-records-schema.sql`
- `database/client-records-hardening.sql`
- `database/client-records-setup.md`

These files are not a live database connection. Before using real client data, the company must approve and create its own Supabase project, complete privacy/security review, configure staff accounts and MFA, apply the SQL migrations, and pass signed-out/admin/two-counsellor RLS tests. The static website must use only the public publishable key; never place a service-role/secret key in browser code. A gated client-record workspace exists in the repository, but it has no configured company database and is not ready for real client data.

## Important accuracy limits
- A page-text change is a detection signal, **not** proof that immigration law or policy changed. Layout, menus, timestamps and unrelated text may trigger it.
- A successful HTTP response only means the page was reachable; it does not mean every rule was reviewed.
- All detected items require a human to verify the exact official page, rule scope, publication date, effective date, exceptions and source evidence before counselling use.
- A failed fetch is recorded as a monitor error and is not equivalent to “no updates.” Some official sites may block automated requests or time out.
- The Rules Library is a counselling research checklist, not legal advice or an approval guarantee. Verify each applicant's situation against current official instructions.
- Never promise visa approval, a job, or part-time work. Confirm the applicant's course, institution, visa conditions, dates and individual eligibility.

## Human review workflow
1. Open the official source link from the dashboard.
2. Compare the relevant official wording, not just the website's appearance.
3. Record the exact rule/topic, source owner, jurisdiction, publication/effective date (if published), date checked, reviewer and evidence/reference.
4. Mark a rule as verified only after a qualified human reviewer confirms it applies to the applicant's intended application date and circumstances.
5. If the page is unreachable or automated access is blocked, leave it marked for manual review. Never interpret a timeout or HTTP 403 as “no change.”

## Run locally
1. Extract this repository or ZIP to a folder.
2. Open a terminal in that folder and run `python monitor.py`.
3. Run `python -m http.server 8000`.
4. Open `http://localhost:8000` in Chrome.

Opening `index.html` directly with a `file://` address may prevent JSON data from loading; use the local server steps above.

## Current deployment configuration
- GitHub Pages is the primary public Version 1 hosting target.
- GitHub Actions validates the repository and runs a live smoke test against the published GitHub Pages site after relevant changes.
- The daily monitor checks source availability and visible-page text fingerprints; it does **not** perform legal interpretation, approve rules, or replace counsellor review.
- Cloudflare Worker configuration may remain in the repository, but the GitHub Pages URL above is the verified primary link for this release.
