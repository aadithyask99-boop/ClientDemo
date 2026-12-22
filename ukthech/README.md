# Acorva homepage (concept)

A concept homepage for a UK B2B technology supplier (laptops and hardware for schools, health, councils, hospitality, property) that sells by quote. Built as a replicate-and-extend of the homepage of https://108.supply/ (owner's choice), with two moments borrowed from primeasialeather.com (the card hover that swaps to a close-up, and the cursor-lit footer). This is a concept for the owner and client to review, not the client's live site.

## Run
```
npm install
npm run dev        # http://localhost:4321
npm run build
node scripts/stage.mjs   # builds to ../site/ukthech for the shared demo deploy
```
Astro, GSAP (ScrollTrigger), Lenis (desktop pointers only), plain CSS. All copy and media names live in `src/data/site.ts`. Decisions and reasoning: `DECISIONS.md` and `.claude/skills/design-craft/references/clients/uk-thech.md`.

## Design
- Palette (owner's pick): graphite `#16181b`, paper `#f2f0eb`, blue `#4663ff` (white label on blue; `#9db0ff` tint for small links on dark). No gold, no hairlines, no small labels.
- Type (owner's pick): Host Grotesk, one family, weight 400 for headlines with -0.035em tracking, 500 for buttons. Self-hosted through `@fontsource-variable/host-grotesk`.
- Page: loader, inset hero film of four places, statement (words brighten with scroll), 'Most requested' carousel (108's 'Most picked': eight device cards, drag or arrows, each with its own Get a quote that pre-fills the sentence), the quote sentence ("I need [Chromebooks] [30] by [before September]") with four device cutouts (laptop, headset, tablet, printer) drifting round it, 'Every major supplier' (14 real manufacturer marks, grey until hover, each with the product families we supply; a blue tile for anything not listed), 'How an order works' (pinned: request, price against yours, purchase order, delivery note, invoice, as real paperwork landing on a desk), 'Kind words' (the two real quotes from the old site, word for word), the promise desk (send us the quote you hold, the in-tray is a real file input, the lamp warms), and a cursor-lit footer. Get a quote opens the same sentence in a sheet from any screen.

## Placeholders (not the client's facts; shown on the page as placeholders)
All in `src/data/site.ts`, marked TO_CONFIRM: the named contact and photo, the direct phone number, the quote email, the address, the reply time, credit terms (the page says '30-day credit for approved accounts' on the client's old-site word), which brands are supplied and on what terms (the supplier list and product families are the major market brands, to confirm against what the client actually holds), the recycling partner, any framework or accreditation, the new brand name and logo (the name is now Acorva). The paperwork in 'How an order works' (prices, PO number, trust and site names, dates) is illustrative (no legible text) and its contents are to be confirmed with the client. Nothing is sent when the quote form is submitted (concept only; a mailto fallback is offered).

## Easter eggs (triggers, for showing the client)
1. Type `chromebook` anywhere (touch: long-press the Chromebooks panel): a charging trolley rolls across the bottom and its laptop lights come on one by one.
2. Send a quote (or rest the pointer on the send button for two seconds): a "RECEIVED" purchase-order stamp slams down. Sound plays only after a deliberate click or tap.
3. Keep scrolling or pushing at the very bottom (touch: overscroll): a delivery van crosses the footer and leaves a parcel by the wordmark. One subtle hint pulse appears by the phone number after 8 seconds idle, once per session.

## Media
The 14 supplier-tile photographs (`sup-*.webp`) are real photographs from Unsplash (free to use under the Unsplash licence, no attribution required but given anyway): photographers and links are listed in `public/credits.html`, linked from the footer as 'Photo credits', and in `generated/unsplash/credits.json`. Replace them with the client's own or manufacturer press photography when supplied.

All photographs are generated stills (Google Flow, Nano Banana 2.1) of places and objects only: no people, no logos, no legible text. They are the 1376 px previews, because the 2K downloads could not be retrieved, so at full width they are upscaled about 1.1x and slightly soft. Replace them with the 2K downloads from the same Flow project (`public/media/*.webp`, same names) before showing the client. The device cards (`dev-*.webp`) and the four quote-cloud cutouts (`cut-*.webp`, made from studio-background shots with a background-removal model) come from a second Flow project; hero, desk and parcel scenes from the first. Generated imagery is for concept review; real client photography replaces it when supplied.

## Checks run
Build clean, no console errors, no horizontal overflow at 1440 or 390; the motion probe against 108.supply (about 146 scroll-moving elements against 165, no section without motion); media-quality (upscaled images listed above); detail-audit (each photograph once); Impeccable detect; owner-critic on the plan (three rounds) and the build.

## Hero A/B (review control)
The page has two heroes. A is the film of four sectors, now four real bright device photographs (MacBook desk, Surface, Windows laptop, a vivid laptop by a window), credited on the photo credits page. B is device-led: the sector word is the headline, one device (a vivid ASUS-style laptop cut out of an Unsplash photo, a tablet, a desktop PC, and a real headphones photo from Burst by Shopify, both cut out with a background-removal model) sits in front and turns with the pointer, a line of what we supply that sector sits under the headline, three floating cards (from the nav's own sector items) plus one trust claim sit round the device at different depths, a solid disc stages the device, and the panel colour changes with the sector (`site.hero.deviceHero`). The small Hero A / Hero B pill (`HeroSwitch.astro`) flips between them; open `?hero=b` to land on B. When one is chosen, delete the other and `HeroSwitch.astro`. B reuses the quote section's device cutouts, so choosing B means giving the quote cloud different objects.

## Round 4: name and hero
- The company name is **Acorva** (briefly TES in error) (all visible text, the wordmark, the footer, the quote sheet mock-ups). Folder and repo names stay `ukthech`.
- Hero B (device-led) is the hero. Hero A and the A/B switch are retired: the files live in `src/retired/` (not built) in case the owner wants to look again.

## Round 5: mobile pass and tray label
- Phones (under 900px): sector buttons run as an endless faded strip; the "extension of your procurement team" statement is a pinned blank screen whose centred words arrive on scroll; the quote stills sit in bands above and below the sentence; "How an order works" is five step-and-paperwork pairs; the "Not on the list?" tile spans the full row; testimonials are an endless blurred-edge carousel on phones only (under 600px), while tablet and desktop keep the grid.
- A floating "Drop your quote here" pill follows the visitor and tucks away at the quote and tray sections; the tray label shows as soon as the desk scene is on screen (the dashed outline was removed at the owner's request).
