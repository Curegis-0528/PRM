# PRM global proportion audit

**10 December 2026.** `PRM_Website_PRD_v1.0.md` remains the content and functional source of truth. The first typography and spacing pass was preserved as Git commit `f8d67a4` before this second, screenshot-led correction. The earlier unrefined state is preserved as `f53eb45`.

## Screenshot benchmark and design standard

The supplied 1903 × 909 screenshot shows a centered content line of approximately 1200 px, beginning around x=350 and ending around x=1550. The image can bleed edge to edge. The hero headline is 86 px in the production render at this width. Its weight, Newsreader face, two-line break and selective italic are retained. The screenshot's apparent margin differs slightly from CSS measurements because the browser scrollbar reduces the usable layout width by 15 px.

`app/proportions.css` now owns the final responsive system: `--content-max: 1200px`, `--page-gutter: clamp(20px, 3vw, 72px)` and one `--display-major: 86px` on desktop. The smaller 3vw gutter lets a 1280 px laptop retain more content width before the content itself scales down. Once 1200 px fits, the content width and typography stay fixed and the outside margins grow. Backgrounds and image planes remain full bleed where intended. The header, hero, page sections, Vault and footer share the same `.page-shell` geometry.

The hero, major Home headings, Message Vault feature, major page openings and editorial section headings all consume `--display-major`; smaller folder, card and supporting headings keep their own hierarchy. Tablet uses `clamp(50px, 7.2vw, 62px)` and phone uses `clamp(39px, 11vw, 50px)` for the same major tier. Major line height is approximately .97 and letter spacing approximately -.063em. The Manrope/Newsreader pairing, case, italic treatments, brand colors and copy were preserved.

The “01 / Who We Are” label sits directly above its headline. Equivalent editorial labels are 11 px on desktop/tablet and 9 px on phones, matching the hero eyebrow. Section padding, image planes, feature panel, folders, CTAs, navigation, footer and archive lift distances were reduced or proportioned in the first pass. The second pass widened the Vault feature copy column to support its 86 px headline. A legacy 320 px body minimum was removed; the Revival timeline years were adjusted for narrow phones.

## Measured rendered geometry

Measurements below use CSS pixels in the local production browser. The content left edge is the hero's aligned copy edge; its width caps at 1200 px. Scrollbars account for the approximately 7–8 px difference from the physical-viewport margin targets in the brief.

| Viewport | Content left | Inner width | Hero / Vault / major heading | Horizontal overflow |
|---|---:|---:|---:|---|
| 1280 × 800 | 38.4 px | 1188.2 px | 86 px | None |
| 1366 × 768 | 75.6 px | 1200 px | 86 px | None |
| 1440 × 900 | 112.4 px | 1200 px | 86 px | None |
| 1536 × 864 | 160.4 px | 1200 px | 86 px | None |
| 1903 × 909 | 344 px | 1200 px | 86 px | None |
| 1920 × 1080 | 352.4 px | 1200 px | 86 px | None |
| 2200 × 1100 | 492.4 px | 1200 px | 86 px | None |
| 768 × 1024 | 23 px | fluid | 55.3 px | None |
| 390 × 844 | 20 px | fluid | 42.9 px | None |
| 320 × 700 | 20 px | fluid | 39 px | None after body/timeline correction |

The Home identity section was approximately 1783 px high in the initial baseline and approximately 1120 px at 1366 after the first pass. The Messages, participation and Stories sections each lost several hundred pixels of unnecessary height while keeping different editorial rhythms. The supplied screenshot and live 1903 px render were compared visually; the headline, content line, hero depth, image treatment and meeting strip align closely.

## Verification and limits

Production renders were inspected at all table sizes. Home, About, Messages, Partnership, Foundation School, all three event routes, Publications and a collection detail were checked at desktop and phone sizes. At 1280 and 1920 every major `h1`/`h2` was 86 px, except the intentionally subordinate 36 px “currently teaching” card heading. At 390 the major tier was 42.9 px; at 320 it was 39 px. The Home Vault feature matched the hero at each viewport. The mobile menu and Vault search were also exercised; “prayer” returned one matching collection.

`npm run typecheck`, 13 automated tests and the production build passed. The checks cover the local prototype with replaceable media. Real imagery, screen-reader/device testing, cross-browser inspection, throttled-network metrics, CMS and registration services remain separate release work. This pass changes layout and presentation only.
