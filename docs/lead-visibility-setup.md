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

✅ **Done 2026-12-18** — all 5 marked as key events in GA4 property
**G-48TYF2Q2SS** (A Lyme Life); `purchase` left unmarked (site sells nothing).
"No stream data detected" on `assessment_submit` / `generate_lead` at that point
was genuine: HubSpot showed no assessment, consult or guide submissions in the
prior 28 days (only 3 newsletter signups + one test booking). Key events count
from the day they're marked, not retroactively.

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

✅ **Built 2026-12-17** (via the HubSpot connector). Both are **Active** contact
lists — they update themselves; nothing to maintain.

### D1. A Lyme Life — Real Leads — list ID **9**
https://app-na2.hubspot.com/contacts/246801121/objectLists/9

- **In:** submitted ANY of the 5 site lead forms:
  | Form (HubSpot name) | GUID |
  |---|---|
  | Newsletter Signup | `d75e51fa-f231-4ac5-873b-ac39e526bb3a` |
  | Free Consultation Request (homepage + book.html) | `e48a5a7a-2fbe-477e-b056-1753d4804dcc` |
  | Lyme Treatment Questions – Guide | `62476c3f-48f5-470b-adcf-d1ce5c7d4e2d` |
  | Hyperthermia Self-Assessment | `ce2f201c-e79b-4388-b434-25e305e9b42a` |
  | Meetings Link: christina-carter (booked a call) | `b0d06f37-b4e2-4f4d-9320-c88dc2f89e1d` |
- **Excluded email domains:** `belegendary.org`, `alymelife.com` (internal/test
  submissions). No `ZZ-TEST` / `Delete Me` contacts existed, so no name exclusion.
- **Count at creation:** 9.
- If the site ever posts to a **new** HubSpot form, add its GUID to this list's
  filter (and turn reCAPTCHA OFF on the form — see `open-items.md`).

### D2. A Lyme Life — Hot Leads (High Intent) — list ID **11**
https://app-na2.hubspot.com/contacts/246801121/objectLists/11

- **In:** `hyperthermia_assessment_result` is known **OR** submitted Free
  Consultation Request **OR** booked via the Meetings Link.
- Same domain exclusions. **Count at creation:** 2.
- These people told you their candidacy or asked to talk — personal follow-up.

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
