# CLAUDE.md — A Lyme Life (alymelife.com)

Operating manual for Claude Code sessions on this repo. Read this first; it is
the index to everything else. Deeper detail lives in `docs/` (see the map at the
bottom).

## What this is
`alymelife.com` is Christina Carter's chronic-Lyme **patient-advocacy** site: a
hand-built **static HTML site** — no framework, no bundler, no CMS. Every `.html`
file at the repo root is a real, shipping page (~60 articles + pillar guides).
Edit the codebase **in place**; do not port it to a framework.

- **Operator:** Christina Carter (patient advocate, *not* a clinician).
- **Sessions are usually driven by** James Carter (`jcarter@belegendary.org`).
- **Voice:** first-person, warm, honest, no hype. Christina is the *guide*, the
  reader is the *hero* (StoryBrand). Always "not medical advice." You may write
  "Last reviewed <date>" but **never "medically reviewed."**

## The #1 business priority: hyperthermia money pages
Leads/revenue come from the **hyperthermia treatment** pages. Anything with
*hyperthermia* is a money page. Treat these as the highest-value surface:
- `whole-body-hyperthermia-lyme.html`, `blog-germany.html`,
  `blog-extreme-vs-moderate-hyperthermia.html`, `blog-lyme-treatment-centers.html`,
  `chronic-lyme-treatment.html`, `hyperthermia-self-assessment.html`.
  (`whole-body-hyperthermia-lyme.html` is the hyperthermia pillar.)
- `app.js` injects money-page CTAs scoped by pathname (see the `MONEY` array).
- Informational articles should carry a **funnel bridge** (contextual callout
  linking to a money page / the self-assessment) — marked `data-funnel-bridge`.

## Golden rules (do not break these)
1. **Static HTML only.** Match existing page structure exactly — copy the newest
   article as a template. Full template + JSON-LD requirements in `docs/handoff.md`.
2. **Root is authoritative; there is no `dist/` mirror.** The old `dist/` copy
   no longer exists in the repo (deploy also excludes it). Deploy is from **root**.
3. **CSS/JS are minified in CI, not in the repo.** Always edit the readable source
   (`styles.css`, `pages.css`, `app.js`, `image-slot.js`, …). When you change one,
   **bump its `?v=` cache-buster** in the `<link>`/`<script>` tags across all pages.
4. **Images:** `assets/img/`, `.webp`, 1200×675 (16:9), descriptive ALT. One image
   serves cover + `blog.html` card + OG/Twitter/schema. NB: image **filenames are
   longer than page slugs** (e.g. page `blog-extreme-vs-moderate-hyperthermia.html`
   vs image `…-hyperthermia-lyme.webp`) — don't guess a URL from an image name.
5. **Wire in every new article (3 steps):** `.post-card` in `blog.html`, `<url>` in
   `sitemap.xml`, `<item>` in `feed.xml`.

## Deploy pipeline
- Push to **`main`** → GitHub Actions (`.github/workflows/deploy.yml`) minifies
  CSS/JS and `rsync`s to the Plesk VPS web root. **`docs/**`, `README.md`,
  `CLAUDE.md`, `.gitignore` are paths-ignored** — docs-only changes do NOT deploy.
- **`.htaccess` DOES deploy** (it's not in the rsync excludes). It wires branded
  error pages: `ErrorDocument 404/403/410 /404.html`.
- **301 redirects, gzip, caching and security headers live in `.htaccess`.** The
  Plesk nginx block (`docs/nginx-directives.conf`) was found NOT applying
  (2026-12-18), so the same rules were moved to `.htaccess`. Add new 301s there.
- Host: GoDaddy managed Linux VPS + Plesk. Web root
  `/var/www/vhosts/alymelife.com/httpdocs`. SSH user `ccarter`.
- Deploy needs 5 GitHub repo secrets (`DEPLOY_SSH_KEY`, `DEPLOY_SSH_HOST`,
  `DEPLOY_SSH_USER`, `DEPLOY_SSH_PORT`, `DEPLOY_REMOTE_PATH`) — see `README.md`.
  **These live on the GitHub repo; if the repo moves to a new org they must be
  re-added.**

## Git / GitHub workflow
- **Develop on the branch the session names** (recent work:
  `claude/automatic-deployment-setup-ptoh2t`). Never push to `main` directly;
  open a PR. Re-sync to `origin/main` before each new change (squash-merges leave
  the branch behind): `git fetch origin main -q && git checkout -B <branch> origin/main -q`.
- **GitHub MCP tools are retired here.** Use `gh api` REST (not porcelain):
  - Create PR: `gh api repos/<owner>/<repo>/pulls -f title=… -f head=<branch> -f base=main -f body=…`
  - Merge: `gh api -X PUT repos/<owner>/<repo>/pulls/<n>/merge -f merge_method=squash`
  - CI status: `gh api repos/<owner>/<repo>/commits/<sha>/check-runs`
  - If `gh` is `command not found`, GitHub API isn't set up — tell the user; don't improvise.
- **Never put a model identifier** in commits, PRs, code, or any pushed artifact —
  chat replies only. Use the attribution lines the session provides.
- Do **not** open a PR unless the user asks. Be frugal with GitHub comments.

## External accounts & measurement
The site's analytics, CRM, and GEO tooling live **outside the repo**. The full
registry — HubSpot portal ID, GA4 events & property, Clarity, Otterly, Semrush,
form GUIDs — is in **`docs/accounts-and-tools.md`**. Start there before touching
anything lead/analytics-related. **One trap:** the correct HubSpot portal is
**246801121**; an easy-to-hit wrong one (Building Teams / Be Legendary, 20276071)
will show B2B team-building contacts — if you see those, you're in the wrong portal.

## Current state (Dec 2026) & priorities
- **GEO/brand is essentially won:** #1 brand in Otterly's report, ~28% share of
  voice, beating the big Lyme orgs. Not the bottleneck.
- **The bottleneck is money-page traffic + conversion**, not AI visibility.
  Organic traffic to money pages is near-zero; real humans land on *informational*
  pages, read ~1.2 pages, and leave. The 5 lead events were marked as GA4 Key
  events on 2026-12-18 (property G-48TYF2Q2SS), so conversions count from then on.
- **Priority stack:**
  1. **Measurement:** GA4 key events ✅ done 2026-12-18; GA4 bot filters still to do
     (`docs/ga4-traffic-filters.md`).
  2. **Testimonials** on money pages — the biggest conversion lever. Pillar has
     Laura Wolford's quote (`data-testimonials` block); collect more with
     `docs/testimonial-request.md`. **Visible content only — no `Review` /
     `AggregateRating` schema** (self-serving reviews get no stars and risk a
     manual action).
  3. **Funnel bridges** from informational → money pages (ongoing; `data-funnel-bridge`).
  4. **Feed money pages** with top-of-funnel traffic.
- Live punch list: `docs/open-items.md`. Growth backlog: `docs/backlog.md`.

## Docs map
- `docs/handoff.md` — full codebase conventions, article template, deploy details.
- `docs/accounts-and-tools.md` — external account registry (HubSpot/GA4/Otterly/Semrush/Clarity) + IDs.
- `docs/open-items.md` — current live punch list / blockers.
- `docs/backlog.md` — prioritized growth backlog.
- `docs/lead-visibility-setup.md` — step-by-step: GA4 key events, bot filters, HubSpot real-leads list.
- `docs/ga4-traffic-filters.md` — GA4 bot/internal-traffic filter setup.
- `docs/monthly-maintenance.md` — recurring maintenance checklist.
- `docs/nginx-directives.conf` — reference copy of the Plesk nginx block.
- `docs/geo-*.md`, `docs/off-page-*.md`, `docs/backlink-*.md` — GEO & off-page playbooks.
