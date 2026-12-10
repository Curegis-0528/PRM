# PRM typography, spacing and layout audit

**10 December 2026.** The pre-change state is preserved in Git commit `f53eb45` (`Baseline before global typography and spacing refinement`). The PRD remains the content and functional source of truth. This audit records the visual scale change requested for laptop-first review.

## Reference and decisions

The existing Home “Explore the Message Vault” feature title was measured in the production render before changes: 66.56 px at 1280, 71.05 px at 1366, 74.88 px at 1440, 79.87 px at 1536 and 86 px at 1920. Its original `clamp(58px, 5.2vw, 86px)` is retained as the desktop display ceiling. At 1366 the previous hero was 132.54 px and several supporting headings exceeded 160 px.

`app/proportions.css`, imported after the editorial layer, now defines the shared proportion tokens. Content is capped at 1200 px while full-bleed visual planes remain full width. The page gutter is `clamp(20px, 5.2vw, 72px)`. The display ceiling is `clamp(58px, 5.2vw, 86px)` on desktop, then 58 px at tablet and 50 px at phone sizes. Section headings use a lower `clamp(48px, 4.65vw, 72px)` tier. The existing Manrope/Newsreader pairing, capitalization, italic emphasis, brand colors and copy remain intact.

Home “01 / Who We Are” is positioned immediately above its headline in the same grid column. Editorial labels are 11 px on desktop/tablet and 9 px on phones, matching the hero eyebrow at those sizes. Section padding, component minimum heights, image planes, Vault folders, CTA gaps and folder lift distances were rebalanced against the new type scale. The distinct page compositions were retained.

## Rendered verification

| Viewport | Vault title | Hero title | Who We Are title | Document overflow |
|---|---:|---:|---:|---|
| 1280 × 800 | 66.56 px | 66.56 px | 59.52 px | None |
| 1366 × 768 | 71.05 px | 71.05 px | 63.54 px | None |
| 1440 × 900 | 74.88 px | 74.88 px | 66.96 px | None |
| 1536 × 864 | 79.87 px | 79.87 px | 71.42 px | None |
| 1920 × 1080 | 86 px | 86 px | 72 px | None |
| 768 × 1024 | 58 px | 53.76 px | 47.62 px | None |
| 390 × 844 | 43 px | 43 px | 39.04 px | None |
| 320 × 700 | 43 px | 43 px | 39 px | None |

At 1366, the Home About section fell from approximately 1783 px to 1120 px; Messages from 1780 px to 1251 px; Find Your Place from 1571 px to 1017 px; Stories from 1469 px to 966 px. The hero and meeting strip together occupy approximately 773 px at this viewport. These are browser layout measurements, not performance metrics.

Rendered screenshots were inspected for Home and the supporting routes, including About, Messages, Partnership, Foundation School, all three event routes, Publications and a series detail. The 1366 px major headings on these routes all stayed at or below the 71.05 px reference. The same routes were checked at 390 and 320 px without document-level horizontal overflow. The mobile menu opened and closed; Vault search filtered eight collections to the one matching “prayer.”

`npm run typecheck`, `npm run test` (13/13) and `npm run build` passed. This refinement changes presentation only; it does not add a CMS, official imagery or live registration. Final photography, cross-browser testing, real-device accessibility and throttled-network metrics remain for the later release audit.
