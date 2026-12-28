# External Accounts & Tools — A Lyme Life

Everything that powers the site's forms, analytics, CRM, and GEO/SEO measurement
but lives **outside this repo**. When the project moves to a new account, these
are the connections to re-establish and the IDs to reuse. Last updated 2026-12-17.

> **Treat IDs as source of truth, names as hints.** Account display names can be
> ambiguous (see the HubSpot warning). Always confirm you're in the right account
> by its ID before writing data or drawing conclusions.

---

## HubSpot (CRM + forms)
- **Correct portal: `246801121`** (na2 region). This is the A Lyme Life portal.
- ⚠️ **WRONG portal to avoid: `20276071`** — "Building Teams" / "Be Legendary."
  It contains B2B team-building contacts, not Lyme patients. If a HubSpot query
  returns corporate/team-building names, you are in the wrong portal — switch
  accounts. (A whole session's worth of "lead" analysis was once invalidated by
  this mix-up.)
- **Forms post server-side** via the HubSpot Forms v3 API from `app.js`:
  `https://api.hsforms.com/submissions/v3/integration/submit/246801121/<formGuid>`
  - Newsletter form GUID: `d75e51fa-f231-4ac5-873b-ac39e526bb3a`
  - Other forms (consult, guide, assessment) pass their own `formGuid`.
  - Honeypot `_gotcha` field; **reCAPTCHA is OFF** (it was causing failed submits).
  - The hyperthermia assessment sets the contact property
    `hyperthermia_assessment_result`.
- **Source attribution (added 2026-12-28):** `consent.js` (first script in every
  page's `<head>`) loads the HubSpot tracking code (`js-na2.hs-scripts.com/246801121.js`)
  — for UK/EU visitors (browser time zone `Europe/*`) only after they Accept the
  cookie banner; it also sets GA4 Consent Mode and Clarity `consentv2` defaults.
  and `app.js` sends the `hubspotutk` cookie as `context.hutk` on each Forms API
  submit. Before this, every lead's Original Source was "Direct traffic" (Forms
  API with no hutk). The Meetings embed on `book.html` picks up the same cookie.
  `app.js` marks the site's forms `data-hs-do-not-collect` so HubSpot's
  "collected forms" doesn't record them a second time; also keep non-HubSpot
  form collection OFF in HubSpot settings. Contacts created before 2026-12-28
  stay "Direct".
- **Lead lists (Active, built 2026-12-17):** "A Lyme Life — Real Leads"
  (list ID **9**, any of the 5 site forms incl. the Meetings-link booking form
  `b0d06f37-…`) and "A Lyme Life — Hot Leads (High Intent)" (list ID **11**,
  assessment result known / consult / booked). Both exclude `belegendary.org` +
  `alymelife.com`. Details in `lead-visibility-setup.md` Part D.

## Google Analytics 4
- Property: **A Lyme Life**, measurement ID **`G-48TYF2Q2SS`** (on every page).
- **Events the site already fires** (in `app.js`): `generate_lead`,
  `cta_book_call`, `newsletter_signup`, `assessment_submit`, `book_call_scheduled`,
  plus `image_zoom`, `scroll_depth`, `share`.
- ✅ **Done 2026-12-18** — all 5 marked as key events in GA4 property
  **G-48TYF2Q2SS** (A Lyme Life); `purchase` left unmarked (site sells nothing).
  "No stream data detected" on `assessment_submit` / `generate_lead` at that point
  was genuine: HubSpot showed no assessment, consult or guide submissions in the
  prior 28 days (only 3 newsletter signups + one test booking). Key events count
  from the day they're marked, not retroactively.
- **Bots land in the "Direct" channel** (very low engagement). Read the
  **Organic Search** channel row for real-human behavior. Permanent filter steps
  in `ga4-traffic-filters.md`.

## Microsoft Clarity (session recordings / heatmaps)
- Project: **A Lyme Life.**
- **Bots are auto-excluded already** — the Sessions card shows "N bot sessions
  excluded," so the headline session count is already human. (No manual bot filter
  needed; an earlier note that said otherwise was wrong.)
- Key signal to watch: **pages/session ≈ 1.2** — people read one page and leave.
  That's the funnel problem the bridges + money-page CTAs target.
- Manual filters (if needed): the **Filters** button (top-left, next to Segments) →
  pick a dimension → Include/Exclude.

## Otterly (GEO / AI-answer brand tracking)
- Workspace ID: `01M32AJ8XBHA0BHHQPY411CEAQ`
- A Lyme Life brand report ID: `01M3Q9RB0V3E2EKKZRA3R2SSE6`
- Flow: `list_brand_reports` → `list_brand_report_citations` /
  `list_brand_report_prompts` / `create_prompts`.
- **State:** A Lyme Life is the #1 tracked brand, ~28% share of voice — GEO is
  largely won. Prompts added for **money/intent** queries (hyperthermia, IGeneX vs
  ArminLabs testing) matter more than brand-coverage prompts for revenue.
- Tracked money/testing prompt example: "IGeneX vs ArminLabs: which Lyme disease
  test is more accurate?" (prompt ID `01M9H5T56D5KG30R75ZP43R8XT`).

## Semrush (SEO / keyword / backlink data)
- Domain: `alymelife.com`.
- **State:** organic traffic ≈ 0; ~164 ranked keywords but none on page 1–2.
  Hyperthermia search volumes are small (whole-body hyperthermia ~40/mo); testing
  terms are bigger but mostly navigational (igenex ~2,900 navigational). Money-page
  SEO is a long game — pair it with GEO + funnel bridges.
- MCP flow: discovery (`domain_overview` / `keyword_research`) →
  `get_report_schema` → `execute_report`. Useful reports: `phrase_these` (batch
  keyword volumes), `domain_rank` (domain totals).
- Open server-side item from July: **SemrushBot gets 403** at GoDaddy's managed
  layer (not ModSecurity, not `.htaccess`) — needs a GoDaddy support ticket to
  whitelist it. Repro in `handoff.md`.

## Deploy / hosting credentials (GitHub Actions)
- 5 repo secrets drive the auto-deploy (`DEPLOY_SSH_KEY`, `DEPLOY_SSH_HOST`,
  `DEPLOY_SSH_USER`, `DEPLOY_SSH_PORT`, `DEPLOY_REMOTE_PATH`) — documented in
  `README.md`. **Secrets live on the GitHub repo.** If the repo is transferred to a
  new GitHub org, re-add all five; if only the Claude/assistant account changes but
  the GitHub repo stays, the secrets persist.
- Plesk / VPS access (SSH user `ccarter`, Plesk nginx directives, WAF rules) is
  owner-held — see the server-side operations log in `handoff.md`.

---

## New-account reconnect checklist
When standing up the dedicated A Lyme Life account, reconnect each of these
(the repo alone doesn't carry them):

- [ ] **GitHub repo** connected to the new account/workspace.
- [ ] **GitHub Actions secrets** present on the repo (all 5) — only needed if the
      repo itself moved orgs.
- [ ] **HubSpot** connector/login → portal **246801121** (verify by ID, not name).
- [x] **GA4** access to the A Lyme Life property; 5 Key events marked (2026-12-18).
- [ ] **Microsoft Clarity** access to the A Lyme Life project.
- [ ] **Otterly** workspace/report access (IDs above).
- [ ] **Semrush** access for `alymelife.com`.
- [ ] Confirm **deploy still fires** (push a docs-only change first — it won't
      deploy — then a trivial live change on a branch → PR → merge → watch Actions).
