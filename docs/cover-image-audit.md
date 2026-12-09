# Cover Image Audit — baked-in bylines & dates (2026-12-09)

**Why this exists:** Many article hero/cover images were generated as "magazine"
graphics with the **byline and an 'Updated [month] 2026' date rendered directly
into the pixels**. That text can't be edited via HTML, duplicates the real HTML
byline above it, and — critically — the baked-in date goes stale and can't be
refreshed. Flagged after the IGeneX cover was found to bake in a wrong photo +
"Updated July 2026" (fixed by cropping, PR #131).

**Method:** OCR (tesseract) over the `article-cover` image of every page; flagged
any cover whose pixels contain "Christina / Chronic Lyme Advocate / Updated / a
month / min read."

## Key correction on the photo question
The woman in most of these covers (brown hair, sometimes glasses) **matches the
real hiking and family photos of Christina** — so on these covers the photo
appears to be *correct*. The wrong-face problem was specific to the **IGeneX
cover** (a blonde stock woman), now removed. Note there are currently **three
different "Christina" likenesses** on the site, which is worth standardizing:
1. HTML byline avatar — white-blazer studio headshot (approved by the operator).
2. These magazine covers — brown-haired woman (matches real hiking/family photos).
3. IGeneX cover — blonde stock woman (removed 2026-12-09).

---

## Group A — baked-in STALE DATE (highest priority): 23 covers
The date ("Updated July/June 2026") is rendered into the image and will keep
aging. `*MONEY*` = priority treatment/conversion page.

| Cover file | Page |
|---|---|
| alpha-gal-syndrome.webp | blog-alpha-gal-syndrome.html |
| when-antibiotics-dont-work-chronic-lyme.png | blog-antibiotics.html |
| babesia-coinfection-symptoms-treatment.webp | blog-babesia.html |
| bells-palsy-lyme-facial-paralysis.webp | blog-bells-palsy-lyme.html |
| can-lyme-disease-come-back.webp | blog-can-lyme-come-back.html |
| borrelia-spirochetes-can-lyme-be-fatal.webp | blog-can-lyme-disease-kill-you.html |
| ldn-low-dose-naltrexone-lyme.webp | blog-ldn-lyme.html |
| ldn-vs-antibiotics-lyme.webp | blog-ldn-vs-antibiotics.html |
| lyme-anxiety-depression.webp | blog-lyme-anxiety-depression.html |
| lyme-brain-fog.webp | blog-lyme-brain-fog.html |
| lyme-disease-rash.webp | blog-lyme-disease-rash.html |
| lyme-disease-fatigue.webp | blog-lyme-fatigue.html |
| lyme-pots-dysautonomia.webp | blog-lyme-pots-dysautonomia.html |
| lyme-disease-symptoms-in-women.webp | blog-lyme-symptoms-in-women.html |
| late-stage-chronic-lyme-treatment-options.webp | blog-lyme-treatment-centers.html **MONEY** |
| lyme-vs-fibromyalgia.webp | blog-lyme-vs-fibromyalgia.html |
| mcas-mast-cell-activation-lyme.webp | blog-mcas-lyme.html |
| mold-and-lyme-connection.webp | blog-mold-and-lyme.html |
| how-to-detox-from-mold-lyme.webp | blog-mold-detox.html |
| pans-pandas-lyme-children.webp | blog-pans-pandas-lyme.html |
| stages-of-lyme-disease-progression.webp | blog-stages-of-lyme.html |
| unusual-symptoms-of-lyme-disease.webp | blog-unusual-lyme-symptoms.html |
| congenital-lyme-disease.webp | congenital-lyme-disease.html |

## Group B — baked-in BYLINE NAME only, no date: 11 covers
Lower priority (no stale date), but still duplicates the HTML byline.

| Cover file | Page |
|---|---|
| bullseye-rash-negative-lyme-test.webp | blog-bullseye-rash-negative-test.html |
| disulfiram-azlocillin-lyme-treatment.webp | blog-disulfiram-azlocillin.html |
| doctor-take-lyme-seriously.webp | blog-doctor-take-lyme-seriously.html |
| extreme-vs-moderate-hyperthermia-lyme.webp | blog-extreme-vs-moderate-hyperthermia.html **MONEY** |
| buhner-cowden-protocol-infographic.webp | blog-herbal-protocols-lyme.html |
| is-lyme-disease-contagious.webp | blog-is-lyme-contagious.html |
| lyme-disease-symptoms-in-children.webp | blog-lyme-symptoms-in-children.html |
| lyme-disease-vs-ms.webp | blog-lyme-vs-ms.html |
| natural-holistic-lyme-treatments.webp | blog-natural-remedies.html |
| sanoviv-lyme-treatment-review.webp | blog-sanoviv-review.html |
| tick-bite-what-to-do.webp | blog-tick-bite-what-to-do.html |

## Already fixed
- arminlabs-vs-igenex-lyme-testing.webp — cropped to remove baked byline/date/wrong
  photo + duplicated title (PR #131, 2026-12-09).

---

## Remediation options
These are integrated designs (byline sits over the photo/panel), so the clean
IGeneX-style crop does **not** translate to most of them.

1. **Regenerate without the baked-in byline/date line** *(best, durable).* Whoever
   produced these (AI image tool / Canva-style template) re-exports each minus the
   "Christina Carter · … · Updated [date]" line. Covers should carry only the
   visual + title; the HTML already supplies byline, date, and "last reviewed."
   Use the lists above as the work order; do Group A (money pages first), then B.
2. **Automated date patch (interim).** Script-cover just the "· Updated [date]"
   text with a matching rectangle. Feasible only where the byline sits on a flat
   background; risk of visible patches on gradients/photos — sample before batch.
3. **Leave Group B as-is** for now; prioritize Group A's stale dates.

## Prevention (template rule going forward)
New cover images should **never** bake in the byline, author photo, date, or
"min read" — those live in HTML so they can be updated and stay consistent. Keep
covers to the illustration + title only.
