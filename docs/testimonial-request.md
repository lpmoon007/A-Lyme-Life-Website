# Testimonial request kit

_Created 2026-12-18._ Testimonials are the biggest untouched conversion lever on
the hyperthermia money pages. The pillar (`whole-body-hyperthermia-lyme.html`)
now has a testimonial block (`data-testimonials`) holding Laura Wolford's quote;
it's built to take more. This kit is how Christina collects them.

## Who to ask (best first)
1. Families Christina helped **choose or prepare for hyperthermia** (Germany,
   Mexico, moderate + Treg). These are the quotes that sell the money page.
2. Anyone who booked a call and later told her it helped. HubSpot list
   **"A Lyme Life — Hot Leads (High Intent)"** (ID 11) is a starting point.
3. Community members who've thanked her publicly (Facebook groups, YouTube
   comments, email replies). Ask before quoting; a public comment isn't consent.

## The email (Christina sends, personal not bulk)

> **Subject:** Would you share a few words about our conversations?
>
> Hi [first name],
>
> I've been thinking about you and hoping you're doing well.
>
> I'm putting together a few words from families I've walked alongside, to sit on
> my hyperthermia guide. People reading it are usually scared and overwhelmed, and
> hearing from someone who's been there helps them more than anything I can say.
>
> Would you be willing to write 2–4 sentences about what it was like to talk
> things through with me? A few prompts if they help (use any or none):
> - Where were you when we first spoke, and what were you unsure about?
> - What did our conversations help you figure out or decide?
> - What would you tell someone in your shoes right now?
>
> And let me know how you'd like to be named: full name, first name + last initial,
> or "a Lyme parent / a Lyme patient" with no name at all. Totally your call.
>
> Please only say yes if you're genuinely comfortable. There's no wrong answer,
> and it won't change a thing between us.
>
> With so much gratitude,
> Christina

## What to get back (all four, in writing)
- [ ] The quote in their own words (we publish it **verbatim**; only trim, never rewrite).
- [ ] How they want to be named (full name / first name + initial / anonymous label).
- [ ] An explicit **"yes, you may publish this on alymelife.com"**.
- [ ] Optional: OK to also use it in email or social?

Save the reply email (it's the permission record).

## Rules for publishing
- **Visible content only.** No `Review`/`AggregateRating` JSON-LD: Google ignores
  self-serving reviews for star snippets and they can trigger a manual action.
- **About Christina's guidance, not cure claims.** Prefer quotes about clarity,
  support and decision-making. If a quote describes a medical result ("my son is
  symptom-free"), it's fine as their story but keep the page's not-medical-advice
  disclaimer nearby and don't pull it into headlines or ads.
- Never invent, combine or "polish" quotes, and never imply a clinician reviewed them.

## Adding one to the site
In `whole-body-hyperthermia-lyme.html`, copy a `<figure class="c-testimonial">`
inside the `data-testimonials` block and swap the quote + caption. 2–3 quotes on
the pillar is the sweet spot; extras can go on `blog-germany.html` and
`book.html` using the same block.
