# LUTU — image prompts

Prompts behind every image on the site, and the rules for replacing them.

## Read this first

**None of these images may be presented as LUTU's work.** The site sells real
photography. AI pictures of products or models would be fabricated portfolio,
which is the one thing the brief rules out — and a Gulf brand that spots it
will not come back.

So every prompt here is **empty location and texture only**: landscape, light,
surface. No products. No models. No implied client. These are backgrounds and
atmosphere — the visual equivalent of saying "this is what Cape Town looks
like", which is true.

Each location card carries the label *"AI reference image, not our
photography"* in both languages, and the note under the grid says the same.
**If you replace an image with a real frame, remove its label.** If you add a
slot, add the label with it.

The moment you have one real shoot, replace the hero and the share cards with
real frames. Keep AI only for texture.

**As of 15 December 2026 the hero, both share cards and three of the four
location cards are real photographs.** The prompts for those slots are
kept below for the record, struck through in the table, but they no longer
describe what is on the site.

Palette to stay inside: ink `#1A1816`, sand `#E8DFD1`, deep sand `#CDBFA8`,
off-white `#FAF7F2`, teal `#2F6B6B`.

## What is on the site now

| Slot | File | Size | Source |
|---|---|---|---|
| Hero | `hero-coast.webp` + `hero-coast-900.webp` | 1600×900, 900×507 | **Real photo** — Hout Bay from Chapman's Peak, `IMG_0125`, added 15 Dec 2026 |
| Share card (EN) | `share-card.webp` | 1200×630 | **Real photo** — same frame as the hero, added 15 Dec 2026 |
| Share card (AR) | `share-card-ar.webp` | 1200×630 | **Real photo** — same frame as the hero, added 15 Dec 2026 |
| Location — Atlantis Dunes | `loc-dunes.webp` | 800×1200 | AI — labelled on the card |
| Location — Ocean | `loc-ocean.webp` | 800×1200 | **Real photo** — Atlantic sunset, `IMG_9874`, added 15 Dec 2026 |
| Location — Mountain | `loc-mountain.webp` | 800×1200 | **Real photo** — Table Mountain over fynbos, `IMG_9916`, added 15 Dec 2026 |
| Location — Valleys (was Garden) | `loc-garden.webp` | 800×1200 | **Real photo** — tree over vineyards, added 15 Dec 2026 |
| Category — Fashion | `cat/fashion.webp` | 800×600 | AI — labelled on the card |
| Category — Beauty | `cat/beauty.webp` | 800×600 | AI — labelled on the card |
| Category — Food | `cat/food.webp` | 800×600 | AI — labelled on the card |
| Category — Home | `cat/home.webp` | 800×600 | AI — labelled on the card |
| Category — Hospitality | `cat/hospitality.webp` | 800×600 | AI — labelled on the card |
| Category — Cars | `cat/cars.webp` | 800×600 | AI — labelled on the card |

Seven AI slots left: Atlantis Dunes and the six category cards. Every one of
them sits on a card and every one is labelled. No AI image is left anywhere it
cannot be labelled.

The two share cards are byte-identical — the same crop of the same frame. They
are kept as separate files so Arabic type can be set over one of them later
without touching the English card.

### Real photographs on the site

| File | Taken | Treatment |
|---|---|---|
| `hero-coast.webp`, `hero-coast-900.webp` | `IMG_0125.HEIC`, Dec 2025 | EXIF-rotated, 16:9 centre crop keeping the bay and the peaks, q82, metadata stripped |
| `share-card.webp`, `share-card-ar.webp` | `IMG_0125.HEIC`, Dec 2025 | same frame, 1.9:1 crop, q82, metadata stripped |
| `loc-mountain.webp` | `IMG_9916.HEIC`, Nov 2025 | 2:3 crop, sky reduced, q72, metadata stripped |
| `loc-ocean.webp` | `IMG_9874.HEIC`, Nov 2025 | 2:3 crop with the garden lamp cropped out of the bottom right, q82, metadata stripped |
| `loc-garden.webp` | `7c15ae59…JPG`, Oct 2025 | 2:3 centre crop, q72, metadata stripped |

All six were stripped of EXIF, including GPS. Full-size rotated sources are in
`assets/_src-*.png`, gitignored. Mountain and Valleys are at q72 rather than
q82 only to hold them under 150 KB — dense foliage is expensive.

Nothing below needs generating unless you are replacing something.

---

## Location cards — 1024 × 1536, portrait

Shot as a consistent set: same light treatment, same desaturation, so they
read as one body of work. Downsized to 800×1200 WebP for the site.

### Atlantis Dunes

> A portrait-format photograph of a single curved dune crest against a pale
> sky, Atlantis Dunes, South Africa. Late afternoon side light picking out the
> ripple texture in the sand. Empty, no people or tracks. Warm sand and bone
> tones, soft shadow, matte finish, natural grain. Quiet and minimal.

### Ocean

*Superseded 15 December 2026 by a real photograph. Kept for the record.*

> A portrait-format photograph of the Atlantic coastline near Cape Town in
> cold overcast light. Dark wet granite boulders in the foreground, pale sand,
> a flat silver sea meeting a long low horizon high in the frame. Completely
> empty — no people, no boats, no buildings, no objects, no footprints. Cool
> muted almost-monochrome palette of slate grey and silver with warm bone sand
> tones at the base. Calm and spacious, not dramatic, no crashing waves.
> Editorial fashion-campaign location reference, shot on medium format film,
> natural grain, matte finish, slightly desaturated.

### Mountain

*Superseded 15 December 2026 by a real photograph. Kept for the record.*

> A portrait-format photograph of Table Mountain, Cape Town, seen from a
> distance across empty ground — its long flat summit plateau and steep
> buttressed cliff face filling the upper half of the frame, with dry scrub
> slopes and layered ridges receding into soft haze below. Late afternoon side
> light raking across the rock face, the plateau clean against a pale sky.
> Completely empty: no people, no vehicles, no buildings, no cable car, no
> roads, no signage. Muted palette of warm stone, dust, sage green and pale
> grey, slightly desaturated. Quiet and vast rather than dramatic. Editorial
> location reference, shot on medium format film, fine natural grain, matte
> finish.

### Garden

*Superseded 15 December 2026 by a real photograph, and the card is now called
Valleys. Kept for the record.*

> A portrait-format photograph of a shaded private garden in Cape Town: a high
> whitewashed lime-plaster wall on one side, mature dark-green foliage and a
> gravel path, dappled light falling through leaves onto the wall. Completely
> empty — no people, no furniture, no pots, no sculptures, no signage. Deep
> greens with warm bone and sand tones in the plaster, muted and slightly
> desaturated, soft diffused light. Private, enclosed and calm. Editorial
> location reference, medium format film, fine natural grain, matte finish,
> shallow depth of field falling away behind.

---

## Hero — 2400 × 1600, landscape

Sits behind the headline, so it must not fight the type.

> A quiet wide photograph of the Atlantic coastline near Cape Town in soft
> overcast light. Dark wet granite boulders in the mid-ground, pale sand, a
> flat silver sea meeting a low horizon. Completely empty of people and
> objects. Cool muted palette, almost monochrome, with warm sand tones in the
> foreground. Calm and spacious, not dramatic. Editorial, understated, shot on
> film with natural grain. Large areas of low contrast suitable for white text
> over the image.

---

## Share cards — 1200 × 630, no text in the image

The title and description come from the meta tags. WhatsApp is the whole sales
channel, so these are the highest-traffic images on the site.

*Both cards were replaced on 15 December 2026 by a real photograph of Hout Bay
from Chapman's Peak. The two prompts below are kept for the record and no
longer describe what ships. The Arabic card was mirrored light so the AI
composition suited a right-to-left layout; the real frame is symmetrical
enough that both pages use the same crop.*

### English — light from the left

> A wide cinematic photograph of the Atlantis Dunes near Cape Town at golden
> hour. Smooth wind-sculpted sand ridges running diagonally across the frame,
> deep shadow in the troughs, warm low sun raking from the left. Empty — no
> people, no objects, no footprints in the foreground. Muted warm palette of
> sand, bone and soft grey-brown, slightly desaturated, editorial fashion
> campaign look. Shot on medium format, 80mm, shallow depth in the far dunes,
> fine natural grain. Negative space across the upper third for text overlay.

### Arabic — light from the right

Mirrored so the composition suits a right-to-left layout.

> A wide cinematic photograph of late sun on a smooth wind-sculpted sand ridge
> near Cape Town, with warm low light entering from the right-hand side of the
> frame and deep soft shadow in the troughs on the left. Completely empty — no
> people, no objects, no footprints, no vegetation. Muted warm palette of
> sand, bone and soft grey-brown, slightly desaturated, editorial fashion
> campaign look. Shot on medium format, fine natural grain, matte finish.
> Large area of clean negative space across the right half of the frame for
> text overlay. No text, no lettering, no watermark anywhere in the image.

---

## When a new file comes back

- Export as **WebP, quality ~80**, and keep every image **under 150 KB** —
  fonts are already 256 KB of the page weight. The mountain card is encoded
  at quality 72 to stay inside it.
- Put it in `/assets/`, keep the full-resolution PNG as `assets/_src-<name>.png`.
- Location cards are 800×1200 and need `width`, `height` and `loading="lazy"`,
  or the grid shifts as they load.
- Alt text in **both** languages.
- A share card also needs `og:image`, `og:image:width`, `og:image:height`,
  `og:image:alt` and `twitter:image` updating on that language's page.

## What AI cannot give you

A brand shipping products to Cape Town wants to see **their category shot by
you**: a bottle on wet granite, fabric moving in the Atlantic wind, a model in
modest styling on a dune. That is the proof that sells the Ramadan pack, and
it has to be real.

The December test shoot in the sales pack is what produces it. These images
buy you a site that looks finished until then.

---

## Category cards — 1280 × 960, landscape

Generated December 2026, gpt-image-2.5-flare, downsized to 800×600 WebP.

The category cards are the easiest place on this site to tell a lie, because a
photograph of a perfume bottle beside the words "Beauty, skincare and
fragrance" reads as a client's campaign. So these are **material and light
studies, not product shots**: no brand, no label, no packaging, no face, no
hand. Every prompt below says so explicitly, and the model still has to be
told twice. Check every generation for stray text on a bottle or a logo on a
cup before using it.

They carry the same label as the location cards — *"AI reference image, not
our photography"* — in both languages.

### Fashion, abaya and modest wear

> A landscape-format studio photograph of heavy unbranded charcoal fabric
> draped over a plain form, filling the frame. Deep soft folds, raking side
> light picking out the weave texture. No person, no face, no hands, no
> garment construction, no buttons or seams, no logos, no text. Warm bone and
> sand background, ink-dark cloth. Shot on medium format film, natural grain,
> matte finish, slightly desaturated, quiet and minimal. Editorial material
> study, not a product shot.

### Beauty, skincare and fragrance

> A landscape-format still-life photograph of a plain unlabelled frosted glass
> bottle standing on a pale stone ledge, with a second smaller clear glass
> vessel beside it. Hard afternoon light from the side casting long soft
> shadows across the stone. Absolutely no label, no logo, no text, no
> branding, no packaging, no cap detail, no people, no hands. Warm bone, sand
> and pale grey palette with one cool glass highlight. Shot on medium format
> film, natural grain, matte finish, slightly desaturated. Light and surface
> study, quiet and minimal.

### Food, coffee, dates and sweets

> A landscape-format overhead still-life photograph of loose medjool dates and
> scattered dark coffee beans on a pale stone surface, with a small plain
> unglazed ceramic cup to one side. No packaging, no wrappers, no label, no
> logo, no text, no branding, no people, no hands. Warm sand, bone and deep
> brown palette. Soft directional window light, gentle shadows. Shot on medium
> format film, natural grain, matte finish, slightly desaturated. Quiet and
> minimal material study.

### Home, gifting and lifestyle

> A landscape-format still-life photograph of folded natural linen cloth
> stacked beside a plain unglazed clay vessel on a pale plaster surface. Soft
> morning light from the left, long gentle shadow. No label, no logo, no text,
> no branding, no packaging, no people, no hands. Warm bone, oatmeal and sand
> palette with one deeper clay tone. Shot on medium format film, natural
> grain, matte finish, slightly desaturated. Calm, spacious, minimal.

### Hospitality and travel

> A landscape-format architectural photograph of an empty whitewashed
> courtyard with a simple rounded arch opening onto bright daylight. Bare
> plaster walls, a stone floor, a pool of hard sunlight falling through the
> arch. Completely empty — no people, no furniture, no signage, no logos, no
> text, no plants in pots. Warm bone and sand walls, deep cool shadow. Shot on
> medium format film, natural grain, matte finish, slightly desaturated. Calm
> and spacious, location reference.

### Cars and outdoor gear

> A landscape-format photograph of an empty gravel road curving away through
> low dune scrub towards a wide pale horizon, Western Cape, South Africa. Late
> afternoon side light, tyre tracks in the dust, dry grass at the verge.
> Completely empty — no cars, no vehicles, no people, no buildings, no
> signage, no logos, no text. Warm sand, bone and olive palette, long soft
> shadows. Shot on medium format film, natural grain, matte finish, slightly
> desaturated. Spacious location reference, not dramatic.

No vehicle appears in the Cars image on purpose. A generated car is a
generated *product*, and a Gulf brand that sells vehicles will recognise a
model that does not exist. An empty road is a true statement about a location
we can shoot on.
