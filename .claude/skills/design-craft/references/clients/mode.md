# Mode Mobile investor landing page (study notes, 2026-12-26)

Status: studied, nothing built. Waiting on the owner's answers, then a section plan for approval.

## Brief
- Figma (all prompts are text on the canvas, not Figma comments): https://www.figma.com/design/eDh4qXLbJx5UUBOAPAwoSx/Untitled?node-id=0-1
- Canvas columns: current page (left), rough mock (middle), owner's notes (beside the mock), work-in-progress mode.inc site and branding mock (right, branding only, not for layout or sections).
- Live page: https://invest.modemobile.com/regs
- Owner wants references checked thoroughly, replicated, and type sizes consistent with them.

## Flow from the mock and notes
Hero (Plasma) > ownership calculator > pinned "Why invest in us" (Deloitte, retail partners, $MODE ticker, NYSE interview) > Making Waves (Autopilot) > problem, vision, manifesto (globe with US in brand colour) > ten ways to earn (two opposite rows) > product and unit economics with a 3D phone > $1B+ globe > app portfolio > value comps around the O logo, CTA below > join the leaders > revenue chart and key insights > target > reviews > team > donation > FAQ > footer.

## References, as captured
| Use | Source | Type measured at 1440 | Behaviour |
| --- | --- | --- | --- |
| Hero | plasma.org | h1 80/80 w300 serif (Arizona) -3.2px, one italic word; body Inter 18/26; button 16; "Featured in" 14 | full-bleed video, centred text, press logos at the foot, headline blurs in |
| Making Waves | details.so clip of Autopilot | not measured (from clip) | wide open card (video left, facts right), neighbours narrow, arrows and dots, text slides on change |
| Ten ways | details.so clip of Effortel awards | section heading 66 w800 Satoshi | centred cards, middle one raised, edges faded, arrows. Two opposite rows with no buttons is the owner's change |
| Product | bondapp.io | h1 76, h2 56/58 serif (Season) -1.8px, item 27, body 16 to 20 | list with progress line beside a visual; three "How it works" cards |
| Traction | effortel.com MVNO launchpad | heading 66 w800, body 18.5 | bars step up; three insight columns whose colour fills rise on scroll |
| Value comps | Ordin template, "One prompt" | heading 57.6 w400 DM Sans -3.5px, body 16.5 | pinned; centre orb, six cards arrive one by one with drawn connectors |
| Reviews | details.so clip of Shotbase | not measured | four-column wall of quotes and video tiles, fades out at the bottom |
| Vision (in mock, unnamed) | getsphere.com/about-us | serif heading | two-column statement over stat tiles and a bar field |

Not identified: the green particle globe ("CCUS around the world") and the blue dome globe in the mock.

## Live page findings
- Served HTML says $0.50 (17 places) against $0.55 (2), with old totals, until scripts update it.
- Calculator: 24,950 / 0.55 = 45,363 shares, so the sum is right and the "$0.50" label is wrong.
- Minimum investment: hero $1,375, FAQ $1,950 (3,546 shares).
- Raised and investors: hero $120,575,342 and 68,324; FAQ $100M and 66,000.
- FAQ: $0.55, raising $45.3M, pre-money $998,968,554 (about 1.82B shares outstanding, derived).
- Offering: hero legal text says Regulation A Tier 2; FAQ tab says Reg S and also carries Reg A questions.

## Open
Brand colour (Mode Mobile purple assumed), bonus schedule (4 or 7 tiers), offering type, minimum, revenue by year 2019 to 2025, unit economics, branding folder and the extra stories on the owner's localhost:4331, image generation route, fate of countdown, forms, webinar, sticky bar and comments.

## Owner's answers (2026-12-26)
Price $0.55. The raise is Reg A; no need to headline it. Check current SEC rules. Branding folder can come later. Ask before starting the build.

## From SEC filings (CIK 1748441), read 2026-12-26
| Year | Net revenue | Source |
| --- | --- | --- |
| 2019 | $0.16M | promotional article only, unaudited (the live page says under $0.1M) |
| 2020 | $4.5M | promotional article only, unaudited |
| 2021 | $22,950,934 | 1-A, March 2024 |
| 2022 | $24,947,043 | 1-A, March 2024 |
| 2023 | $8,226,428 | 1-K, April 2025 |
| 2024 | $12,136,295 | 1-K, May 2026 (first reported as $12,165,275) |
| 2025 | $22,151,635 (+82.52%), net loss $5,885,247; pro forma $43,231,328 | 1-K, May 2026 |
| H1 2026 | $26,495,467 (H1 2025: $9,168,267) | 1-SA, October 2026 |

- Do not draw invented yearly revenue: 2023 fell sharply. A cumulative line rises every year and is true.
- $115M total and $11.8M EBITDA are pro forma and must say so on their face.
- 1-A POS of 2026-12-22: $0.55, minimum $1,324.95 (2,409 shares), up to $45,270,710, four bonus tiers ($1,950 / $4,950 / $9,950 / $24,950), 10% investment limit legend. Whether it is qualified is not known.
- No 2026 change to Regulation A solicitation rules found by web search (not checked against eCFR). Keep the offering circular link and the required legends.
