# A Lyme Life — Lead-Visibility Setup

_Last updated: 2026-12-17_

**Problem this solves:** Brand coverage is #1 in AI, but you "can't see any
leads." Three separate blind spots cause that:

1. **GA4 shows 0 conversions** — the site already *fires* the lead events, but
   none are marked as **Key events**, so GA4 reports zero.
2. **~53% of traffic is bots** (Clarity: 197 of 368 sessions) — inflating every
   denominator and burying the real humans.
3. **HubSpot** — make sure you're reading the **A Lyme Life portal (246801121)**,
   not the Building Teams / Be Legendary portal. Then isolate real site leads.

Do all three and you'll have an honest weekly lead number.

> ⚠️ Account note: the A Lyme Life HubSpot portal is **246801121** (na2 region).
> If a contact list looks full of corporate / team-building names, you're in the
> wrong portal — switch accounts.

---

## Part A — GA4: make conversions visible (biggest fix)

The site fires these five lead events already (confirmed in `app.js`). You just
need to mark each as a **Key event** so GA4 counts them:

| Event name (exact) | Fires when… |
|---|---|
| `book_call_scheduled` | someone completes a booking in the embedded scheduler |
| `generate_lead` | consult form / guide download / assessment submit |
| `cta_book_call` | someone clicks a "Book a Free Call" button |
| `newsletter_signup` | any newsletter form is submitted |
| `assessment_submit` | the hyperthermia self-assessment is completed |

### Steps (GA4 → property: A Lyme Life)

1. Go to **analytics.google.com** → pick the **A Lyme Life** property.
2. Bottom-left **Admin** (gear) → under **Data display** → **Key events**.
3. Click **New key event**.
4. Type the event name **exactly** (e.g. `book_call_scheduled`) → **Save**.
5. Repeat for all five names in the table above.

> Marking by name works even before the event shows in lists. If you'd rather
> click them from a list: **Reports → Engagement → Events**, click the event
> row, then toggle **Mark as key event** (top-right). Events only appear here
> after they've fired at least once.

6. **Verify it's live:** Reports → **Realtime**, then on the live site click a
   "Book a Free Call" button — you should see `cta_book_call` appear within
   seconds. (Use an incognito window so your own visit isn't filtered out yet.)

**Result:** within 24–48h, GA4's Conversions/Key-events column stops reading 0,
and you can see which channel and which page produced each lead.

---

## Part B — GA4: strip the bot & internal traffic

Full detailed steps already live in **`docs/ga4-traffic-filters.md`**. The
30-second version:

- **Fastest honest read:** in any report set the dimension to **Session default
  channel group** and read the **Organic Search** row. That's real humans.
  Ignore the **Direct** row for SEO — that's where most bots land.
- **Permanent internal-traffic filter:** Admin → Data Streams → web stream →
  Configure tag settings → Show all → **Define internal traffic** → add the
  team's IPs; then Admin → Data Filters → activate **Internal Traffic**.
- **Bot regions** (Urumqi, Singapore, Dublin, Tehran…): GA4 can't permanently
  filter by city, so use the saved **Comparison** described in the filters doc.

---

## Part C — Clarity: exclude bots

Your Clarity export already separates bots (197 bot sessions of 368). To read
only real humans:

1. **clarity.microsoft.com** → the **A Lyme Life** project → **Dashboard**.
2. In the **Filters** bar at the top, add a filter for **Bot** → set to
   **Exclude** (Clarity classifies scraper/suspicious-device/network bots).
3. Save it as a favorite filter so every dashboard view is bot-free by default.

Real human sessions for the last 30 days were ~**171**, not 368. Judge
engagement, scroll depth and recordings against that number.

---

## Part D — HubSpot (portal 246801121): isolate real Lyme leads

Create one **Active List** that is your single source of truth for "real Lyme
leads," then watch it.

### D1. The list

1. In the **246801121** portal: **CRM → Lists → Create list**.
2. Type **Contact-based**, processing **Active** (auto-updates forever).
3. Name it **`A Lyme Life — Real Leads`**.
4. Filter group (OR logic — any one qualifies):
   - **Form submission → has filled out → "Newsletter"** (form `d75e51fa-…`)
   - **…or Consult / "Book a Free Call" form**
   - **…or Guide form** (15 Questions guide)
   - **…or Hyperthermia self-assessment form**
   - *(Simplest equivalent if the above is fiddly: **First page seen → contains →
     `alymelife.com`**.)*
5. **AND NOT** a test contact: add an exclusion — **First name → doesn't contain
   → `ZZ-TEST`** (and `Delete Me`).
6. **Save**. The count is your real cumulative Lyme-lead number.

### D2. A hotter sub-segment (high intent)

Clone the list and add: **`hyperthermia_assessment_result` is known**. Anyone on
this list told you their candidacy — these are your warmest leads and worth a
personal follow-up.

### D3. See new leads per week

- **CRM → Contacts →** filter **Create date = this week** + **in list "A Lyme
  Life — Real Leads."** That's your weekly inflow.
- Or build a simple report: **Reports → Create → Contacts created over time**,
  filtered to the list, grouped by **Original source** — shows whether Organic,
  Direct, or Social is producing leads.

---

## The 2-minute weekly check (do this every Monday)

1. **GA4** → Reports → Engagement → **Conversions** → read the 5 key events for
   last 7 days (and which page drove each). *Are the funnel bridges producing
   `cta_book_call` / `assessment_submit` from the informational pages?*
2. **HubSpot** → open **A Lyme Life — Real Leads**, note the new count this week.
3. **GA4** → Organic Search sessions (channel view) — real traffic trend.
4. **Clarity** (bots excluded) → check recordings of anyone who hit `book.html`
   but didn't book — that's your conversion-friction gold.

If the key-event numbers are still flat after 2–3 weeks *with* traffic on the
bridged pages, the fix is conversion (testimonials, offer, friction), not
traffic. If traffic itself is flat, the fix is distribution (YouTube,
communities, partner links).
