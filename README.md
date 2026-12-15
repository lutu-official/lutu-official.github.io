# LUTU — website v1

Static site. No framework, no build step. HTML, CSS and about 200 lines of vanilla JS.

```
/index.html            English home (one page)
/ar/index.html         Arabic home, RTL — DRAFT, Turki to review
/css/style.css         all styling, CSS variables at the top
/js/quote.js           pack prices, season banner, analytics events
/js/brief.js           the category brief form (reads /config/brief.json)
/config/pricing.json   EVERY price lives here
/config/site.json      contact details, social handles, switches
/config/brief.json     the brief form: questions, choices, conditionals, routing
/fonts/                self-hosted woff2 (Cormorant, Inter, IBM Plex Sans Arabic)
/privacy/ /terms/ /licence/        legal drafts (EN)
/ar/privacy/ /ar/terms/ /ar/licence/   legal drafts (AR)
/llms.txt /robots.txt /sitemap.xml
```

## Run it locally

Anything that serves static files will do. The site uses absolute paths (`/css/…`), so it
must be served from the directory root — opening `index.html` with a double-click will not
load the CSS.

```
cd lutu-studio
python3 -m http.server 8000
```

Then open http://localhost:8000 and http://localhost:8000/ar/

## Change the prices

All of them are in `config/pricing.json`. Nothing is hard-coded anywhere else.

- Every price is in whole US dollars. While a price is `0`, the site shows **"Price on request"**
  instead of `$0`. That is deliberate — set the
  numbers and the totals start working on their own.
- `depositPercent` — currently 50.
- `minimumOrder` — set above 0 to enforce a floor.
- `launchDiscount` — set `enabled: true` and a `percent` to show the normal price struck through
  next to the launch price. Put the brand count in `forFirstBrandsText`.
- `packs.*.price` — the three pack cards. `seasonPartner` has `price: null`, which is what makes
  its button say "Talk to us" instead of showing a number.

## Change contact details

`config/site.json`. Email, WhatsApp number, social handles, domain, form endpoint and the
season banner date are all there, each with a note explaining it. Change once, changes everywhere
and in both languages.

To switch the email from `hello@lutu.co.za` to `hello@lutu.co.za`, change
`contact.email` — and also search the HTML for `mailto:` once, because the no-JavaScript form
fallback has it inline.

## Swap the images

Since 15 December 2026 the hero, the English share card and three of the four
location cards are Luca's own photographs. What is left is AI, and every AI
image that sits on a card is labelled as one.

| Where | What is there now | Marked as |
|---|---|---|
| Hero | real photo — Hout Bay from Chapman's Peak | nothing needed |
| Share card (EN) | real photo — same frame | nothing needed |
| Share card (AR) | AI dunes | **nothing — replace this next** |
| Locations | three real photos; Atlantis Dunes still AI | a label on the dunes card only |
| Categories | six AI reference images (`/assets/cat/*.webp`) | a label on each card |

The category images are material and light studies, not product shots: no
brand, no label, no packaging, no face, no hand. That line matters — a
photograph of a perfume bottle under the words "Beauty, skincare and
fragrance" reads as a client campaign you have already shot. The prompts are
in `IMAGE-PROMPTS.md`; check any regeneration for stray text or a logo before
using it.

**To replace one with a real frame:**

1. Put the photograph in `/assets/cat/` and point the `<img src>` at it in both
   `index.html` and `ar/index.html`.
2. Delete that card's `<span class="ph-label">` in both files.
3. Rewrite the `alt` text to describe your photograph.

When the last label goes, delete the sentence under the grid that says the
images are AI references - in both languages.

Compress before committing. Aim under 250 KB each, 1600px on the long edge.

## The brief form

There is no form endpoint and there is no server. `/js/brief.js` renders the
questions from `/config/brief.json`, builds a plain-text brief from the
answers, and hands it to WhatsApp or `mailto:` for the client to send. Nothing
is posted anywhere, which is just as well - GitHub Pages could not receive it.

To change the questions, edit `/config/brief.json` only. Each question carries
its English and Arabic label; `showIf` decides when it appears; a category's
`route` (`ship` or `location`) decides whether the form asks about shipping or
says come and shoot in Cape Town.

## Turn on analytics

1. Create the site in Plausible.
2. Set `analytics.enabled: true` in `config/site.json`.
3. Uncomment the Plausible `<script>` in the `<head>` of `index.html` and `ar/index.html`.

Events already wired: `whatsapp_click`, `brief_sent`, `language_switch`.
No cookie banner is needed — the site sets no cookies.

## Deploy

**GitHub Pages.** Push this repo, then Settings -> Pages -> deploy from
branch `main`, folder `/` (root). No build step, no framework.

`CNAME` in the repo root holds the custom domain (`lutu.co.za`). Do not
delete it: Pages rewrites it from the Settings field, and losing it drops
the custom domain.

### DNS still has to change

As of 25 November 2026 `lutu.co.za` resolves to `169.239.219.58`, which is
the registrar's parking IP. For GitHub Pages the apex A records must be:

    185.199.108.153
    185.199.109.153
    185.199.110.153
    185.199.111.153

Leave the existing MX and TXT records alone - they run hello@lutu.co.za on
Google Workspace and are unrelated to hosting.

### No forms

GitHub Pages serves static files only and cannot process a form. The brief
form on the home page never submits: it builds text and hands it to
WhatsApp or mail. Nothing reaches a server, so there is no processor to
disclose. If a real submitting form is ever added it needs a third-party
service, and the privacy policy must disclose that processor.


## Things deliberately not built

Client accounts, a client portal, live AI image tools, a newsletter popup, a chatbot, and a
booking calendar. Payment is not taken on the site — a deposit link goes out with the quote,
not on the page.

## Honesty rules this site is built to

- It describes a shoot and content service. The words "shop", "buy", "collection" and "coat"
  do not appear.
- No fake clients, logos, testimonials, numbers or awards. The "Our work" section does not
  exist yet; `caseStudies.enabled` in `config/site.json` is the switch for when it does.
- Every AI image on a card is visibly labelled as one. No AI product, model or client work.
- The Arabic share card is still AI and carries no label, because an og:image cannot. Replace it.
- No other studio's work is shown or implied as LUTU's.

## Still open before launch

- **Customs wording.** The site now says only what is true without a courier's
  sign-off: your courier files the declaration, the goods are temporary samples
  for a photographic shoot being returned afterwards, and the quote reference
  goes on the paperwork. Get a courier (DHL, Aramex or a Cape Town clearing
  agent) to confirm the exact declaration wording and the correct ATA Carnet or
  temporary-import route, then tighten `/terms/` clause 6, the Customs card on
  the home page and the customs FAQ together, in both languages.
- **WhatsApp number.** `config/site.json` still carries 27824617739 with a
  CONFIRM note. Confirm it is the number LUTU should publish, or replace it.
- **Social handles.** None claimed as at 25 November 2026, so the footer Follow
  block and the JSON-LD `sameAs` were removed from both language versions.
  Claim @lutucreative, fill in `config/site.json`, then restore both.
- **Deposit.** The site asks for 50% to reserve a shoot date. That cannot be
  banked until the FNB account is open.
