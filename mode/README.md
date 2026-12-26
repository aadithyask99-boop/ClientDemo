# Mode investor page (concept)

A redesign of https://invest.modemobile.com/regs, built from the owner's Figma board. Not the official offering page; `noindex`.

`npm ci`, then `npm run dev` or `npm run build`. Content is in `src/data/site.ts`. `npm run land` rebuilds the globe points.

## Sources
- Offer terms, revenue, margins: Mode Mobile's SEC filings (figures and links in `.claude/skills/design-craft/references/clients/mode.md`).
- Totals, legends, FAQ, team, press, photos and videos: the live page, December 2026.
- Reviews: 5-star Google Play reviews of the Earn App, quoted as written (surnames shortened, long ones cut with an ellipsis).

## Placeholders and open items
- The ten-ways drawings, the phone screen and six app marks are rough stand-ins.
- The hero film only exists at 960x540; a 1080p master without the burned-in name caption is needed. The page loops a clean 5 second cut; "Watch with sound" and "Full screen" play the whole film.
- "Team members from" is text: company logos not supplied.
- The planned sliding phone in the donation card is not built (the photo already shows the phones).
- The offering circular link and legends must be checked by Mode's counsel before any real use.
- The sign-up form sends nothing. Invest buttons are switched off (the live portal address is in `src/data/site.ts`).
- Video players are blocked in the artifact preview; there they open on Vimeo or YouTube.

## Easter eggs
- Press and hold the phone: coins drop.
- Type `mode`, or tap the logo five times: a $MODE tape.
- Tap the footer ø three times: it spins.
