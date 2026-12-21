# PRM website — consolidated implementation review

**Updated:** 21 December 2026

## Latest Message Vault update

The three previously unpopulated Vault collections now contain 63 supplied teaching records: Superiority of Prayer 22, The Believer's Foundation 34, and Wisdom Series 7. The complete Vault holds 117 teachings across eight collections. Each new record preserves the supplied title, order, date, and direct Telegram post ID. Numeric teaching parts render with Roman numerals while the source titles remain untouched. Prayer alone is attributed to Pastor Chuka Ukeni as supplied.

The supplied 1280 × 720 Superiority of Prayer flyer appears provisionally on its folder and collection page. The detail caption identifies it as working artwork and separates the flyer’s event details from collection information. It is held in `public/working-artwork/`, with a distinct `WorkingMedia` type so it cannot be confused with rights-confirmed `ApprovedMedia`. Final artwork and usage confirmation remain open.

This update changes the central teaching catalog, fixtures and types, teaching title display, Vault folder and detail presentation, two tests, the working JPEG, and project documentation. No event schedule, registration workflow, CMS boundary, or production setting was changed. `npm test` passed 17/17, `npm run typecheck` passed, and `npm run build` generated all eight collection routes. Browser rendering and preview deployment status will be recorded when verified.

**Source of truth:** `PRM_Website_PRD_v1.0.md` v1.0
**Status:** Full local prototype with the supplied Message Vault catalog integrated. Not a production launch. GitHub `origin` is connected; Vercel connection and a public preview URL require verification. The current changes remain local until pushed.

## Latest content and interface correction — 12 December 2026

**Teaching title refinement:** Numbered parts now appear with parenthesized Roman numerals, following “The Stages of Destiny (II).” This applies to the Discipleship Manual, Priesthood, Financial Freedom, Basic Doctrine and the numbered Purpose title. `lib/teaching-title.ts` handles presentation; the 54 canonical supplied titles and Telegram URLs remain intact. The formatter is also used by the dormant Vault search component for future search consistency.

Baseline commit `c3df5c9` preserved the pre-change implementation. The 54 PRM-supplied teachings are centralized in `content/teaching-catalog.ts`, assigned to five existing series in their supplied order, and linked to their exact Telegram posts. Counts derive from published records: Discipleship Manual 18, Purpose 7, Priesthood 12, Financial Freedom 5 and Basic Doctrine 12. The remaining three folders retain their routes and direct visitors to the official general Telegram archive without implying that no teachings exist. No collection was inferred to be current.

The visible Vault search interface was removed while its reusable component remains in source for future scale. Series pages show numbered, ruled teaching rows with direct “Listen on Telegram” actions; long titles wrap on mobile. The supplied channel also powers the Messages archive action and a footer Telegram icon. About gathering rows have always been full links; visible ↗ indicators and restrained hover/focus motion now make that action clear. The programme name is “40 Days Territorial Engagement” on Home, About and in the footer; the existing URL remains unchanged.

**Verification for this correction:** `npm run typecheck` passed; 14 Node tests passed, including expected post IDs, series assignments, order and uniqueness; `npm run build` passed and generated all eight series detail routes. The first sandboxed build was blocked by Windows path canonicalization, so the successful build ran with ordinary workspace access. Rendered desktop and 390px mobile checks covered the 18-row Discipleship list, long Financial Freedom titles, Vault index, gathering arrows and destination, Telegram footer link and empty/current states. No Lighthouse, physical-device or external Telegram page audit was performed. Official media, current-series designation, three remaining teaching inventories, CMS and secure registration services remain outstanding.

The sections below record the earlier prototype review and proportion pass. Their prior content-availability and search observations have been superseded by the correction above.

## Latest visual correction — 10 December 2026

The implementation immediately before this pass was preserved as Git commit `f8d67a4`. The supplied 1903 × 909 screenshot established an approximately 1200 px centered inner line and an 86 px hero headline. The live render now uses a 1200 px maximum inner width, a responsive `clamp(20px, 3vw, 72px)` gutter, and one `--display-major: 86px` desktop token across the hero, Home sections, Message Vault feature and supporting-page headlines. At 1903 px, the measured left content edge is 344 px after the browser's 15 px scrollbar; at 1280 it contracts to 38.4 px before the content width begins to shrink. Major typography stops growing on wider desktops. Tablet and phone use smaller responsive values from the same token.

The Home “Who We Are” label and headline now form one composition. Section heights, image planes, Vault feature and folders, navigation, footer and control spacing were recalibrated without changing copy, brand, media strategy or functionality. A legacy 320 px body minimum and narrow Revival timeline overflow were corrected. Desktop render inspection covered 1280, 1366, 1440, 1536, 1903, 1920 and 2200 px, plus 768, 390 and 320 px. At 1280 and 1920, all major Home and supporting-page headings measured 86 px; the Vault feature matched the hero. The first pass and final geometry are documented in `PROPORTIONS_AUDIT.md`.

## 1. Work completed

The initial checkpoint was expanded under the user's later instruction to complete the PRD implementation without intermediate approval gates. The site now includes the seven prescribed Home sections; a distinct editorial About experience; the four prescribed Messages sections; all eight named Message Vault collections and detail routes; Partnership, Foundation School, Priesthood Summit, Revival Summit, 40 Days Territorial Engagement, Publications, publication detail, Privacy and a branded 404. Primary navigation remains Home, About Us and Messages, with a separate Visit Us action. Supporting pages are linked contextually and from the footer.

The official vision, mission, five development areas, seven core values, weekly gathering schedule, venue address, eight series titles and supplied historical summit themes are present without invented ministry facts. Current teachings, testimonies, publications, future events, official media, contacts and URLs use accurate empty states because their source material has not been supplied. The seven supplied screenshots were studied for editorial type, asymmetry, image scale, rhythm and restraint. Their former content, nature photography and brand palette were not brought into PRM.

## 2. Creative and technical decisions

| Area | Decision and reason |
|---|---|
| Visual identity | Confirmed white, `#2C498A` and `#FAC212` anchor a restrained editorial system. Deep blue, mist, warm white and the orange token are provisional extensions from the PRD. The `PRM` text treatment avoids inventing an official logo. |
| Page personalities | Home uses a documentary progression; About uses spacious editorial storytelling; Messages is an atmospheric repository; Partnership has a mandate-led composition; Foundation School is light and welcoming; the summits differ in rhythm and palette. This avoids cloning one template across the site. |
| Imagery | Five generated, optimized abstract still-life studies now give the hero and major sections intentional visual planes. They show blank paper, textile, light and connected forms, never people or asserted ministry events. Visible labels identify pending photography. `ApprovedMedia` supports later replacement with rights, alt text, dimensions and focal points. |
| Typography | Self-hosted Manrope and Newsreader variable packages establish a consistent serif/sans relationship. Larger roman/italic headlines use intentional line breaks, while small sans metadata and body copy retain readability. The pairing remains subject to PRM approval. |
| Composition | Home identity uses an asymmetric statement and offset body; Messages has a full-width archival feature and ruled folder index; the participation area combines one image-led route with quieter editorial rows; Stories uses a large visual plane with an honest pending-story overlay; Partnership becomes a textile-backed mandate statement. Other pages receive route-specific scale and imagery rather than one repeated card template. |
| Motion | Hero crossfades every seven seconds with stable copy, previous/next/pause controls and reduced-motion suppression. Folder lift, button and navigation transitions use CSS. Access to links never waits for animation. |
| Stack | Next.js 16.5.1, React 19.3.1, TypeScript and native CSS. App Router supports distinct routes and mixed static/dynamic rendering without a UI kit or motion dependency. |
| Content | `content/service.ts` is the single public access boundary. Pure selectors exclude draft/future teachings and unconsented stories. No series is considered current without an explicit featured/ongoing designation. Fixtures require rebuilds and are not described as a CMS. |
| Scheduling and events | WAT calendar logic handles regular meetings, confirmed date exceptions and overrides. Event phases, registration gating and territorial day counts are derived from confirmed fields. No future date is generated from typical months. |
| Privacy and indexing | No form collects or stores personal information. Missing verified links remain hidden. Root metadata is `noindex, nofollow` for the development build. |

More detail and pending choices are recorded in `DECISION_LOG.md`.

## 3. Files created or modified

The PRD was read and left unchanged. The initial checkpoint files were expanded, and the following project files now implement the prototype:

| Group | Files |
|---|---|
| Application/configuration | `package.json`, `package-lock.json`, `next.config.ts`, `next-env.d.ts`, `tsconfig.json`, `.gitignore`, `vercel.json` (pre-existing preview preparation, unused for this local stage) |
| Shared app and Home | `app/layout.tsx`, `app/robots.ts`, `app/globals.css`, `app/sections.css`, `app/refinement.css`, **`app/proportions.css`**, `app/page.tsx`, `components/SiteHeader.tsx`, `components/SiteFooter.tsx`, `components/AnnouncementBar.tsx`, `components/Hero.tsx`, `components/MeetingStrip.tsx`, `components/HomeSections.tsx`, `components/MediaPlaceholder.tsx` |
| About and Messages | `app/about/page.tsx`, `components/HolisticSelector.tsx`, `app/messages/page.tsx`, `app/messages/[series-slug]/page.tsx`, `components/VaultSearch.tsx`, `components/SeriesFolder.tsx`, `components/ShareLink.tsx` |
| Supporting routes | `app/partnership/page.tsx`, `app/foundation-school/page.tsx`, `app/events/priesthood-summit/page.tsx`, `app/events/revival-summit/page.tsx`, `app/events/territorial-engagement/page.tsx`, `app/publications/page.tsx`, `app/publications/[slug]/page.tsx`, `app/privacy/page.tsx`, `app/not-found.tsx` |
| Supporting components | `components/AvailabilityNotice.tsx`, `components/EventTimeline.tsx`, `components/UpcomingEdition.tsx`, `components/TerritorialStatus.tsx` |
| Content and logic | `content/site.ts`, `content/types.ts`, `content/fixtures.ts`, `content/service.ts`, `lib/gatherings.ts`, `lib/schedule.ts`, `lib/content-selectors.ts`, `lib/event-lifecycle.ts`, `lib/announcements.ts`, `lib/links.ts` |
| Tests | `tests/schedule.test.mjs`, `tests/event-lifecycle.test.mjs`, `tests/content-selectors.test.mjs`, `tests/announcements.test.mjs` |
| Temporary image studies | `public/visual-studies/hero-passage.webp`, `paper-study.webp`, `woven-mandate.webp`, `archive-folios.webp`, `connected-panels.webp` |
| Documentation | `README.md`, `IMPLEMENTATION_PLAN.md`, `ASSET_MANIFEST.md`, `DECISION_LOG.md`, `REVIEW_REPORT.md`, `CREATIVE_REFINEMENT_AUDIT.md`, `PROPORTIONS_AUDIT.md`, `DEPLOYMENT_PREVIEW.md` (deployment preparation; Vercel connection pending) |

## 4. Features and interactions

- **Navigation:** active route state; keyboard/touch mobile menu; Escape closes and restores toggle focus; skip link; footer/contextual routes.
- **Home:** five-scene hero with controls; next gathering strip; selected four-folder horizontal Vault preview; four participation pathways; honest unpopulated testimony area; partnership and contact compositions. The seven Home sections remain in the PRD order.
- **About:** exact official statements and values; keyboard-operable five-area tabs; testimony area with consent-aware data; weekly and event links.
- **Message Vault:** all eight named folders; hover/focus artwork lift and single-click/tap route entry; direct collection URL, Back to Vault, individual teaching list boundary, share action; search across published collection titles/descriptions and teaching titles/summaries, with count and clear empty state. Draft and future teaching records are excluded by the public selector.
- **Events:** historical year/theme records; Revival year timeline with arrow/Home/End keyboard controls; current edition presentation only when published; registration link only for an approved HTTPS destination within an open confirmed window; cancellation/postponement states. Territorial day count is inclusive on WAT calendar dates and appears only for a confirmed 40-day range.
- **Living content:** one source for current series across Home/Messages; time-windowed, priority-ordered, dismissible announcement component; conditional verified map/contact/Telegram destinations; reusable approved-media fields. No actual CMS or live submission is claimed.
- **Resilience:** 404 route, meaningful missing-data states, reduced-motion CSS, semantic landmarks and focus styles.

## 5. Deviations and reasons

| PRD expectation | Current result and reason |
|---|---|
| Real documentary media and official identity | Labelled generated abstract still-life studies and text wordmark. The workspace has no approved assets or official logo. They are replaceable, not a claim of completed brand/media integration. |
| Populated current teaching, testimonies and publications | Neutral states. No titles, recordings, permissioned stories or files were provided, and none were fabricated. |
| Live Foundation School, partnership and event forms | Closed/unavailable states. Form fields, privacy terms, intake rules, recipient and secure persistence remain unapproved. A form cannot truthfully report success without a backend. |
| Editor-run CMS and private admin | Typed fixtures plus a content service boundary. A CMS, authenticated roles, media storage and ownership need a provider/credential decision. Code edits and rebuilds are currently required to publish fixture changes. |
| Verified map, contact and Telegram actions | Hidden until official destination data and map pin are confirmed. The supplied address remains visible. |
| Final SEO/share imagery | Unique titles/descriptions and development noindex exist. Canonical URLs, sitemap, social image and verified structured data require an agreed production domain/assets and release review. |
| Full interactive folder expansion/return focus restoration | Folder geometry lifts on hover/focus and navigates immediately to the series page; native history/back works. A staged cinematic open/close transition and explicit prior-grid focus/scroll restoration are not implemented. Navigation speed, keyboard access and reduced motion took priority over a gated transition. |
| Asset-dependent performance and accessibility targets | Local build/route checks are available; real-media mobile Lighthouse, screen-reader and device/browser audits still require final materials and representative environments. |

These gaps block a production release, not review of the local visual and structural prototype.

## 6. Build, performance and responsiveness checks

| Check | Result |
|---|---|
| `npm run typecheck` | Passed with no TypeScript diagnostics. |
| `npm run test` | Passed: 13 tests for draft/future/consent filtering, WAT gathering boundaries and overrides, event registration and territorial phases, announcement windows/priority. |
| `npm run build` | Passed. Next generated 18 static pages, including `robots.txt`, and on-demand summit/territorial routes. All eight collection detail URLs are generated. |
| Browser route inspection | Production screenshots inspected across Home, About, Messages and Partnership; the screenshot benchmark was compared with a live 1903px render. Container measurements cover 1280, 1366, 1440, 1536, 1903, 1920 and 2200px, plus 768, 390 and 320px. Ten routes were checked at desktop and phone sizes. Major headline size was consistent at each breakpoint. The 320px body overflow was fixed; a 1px Revival timeline overflow received a narrow-width control correction. |
| Browser interactions | Mobile menu opened and exposed all four actions; Vault search for “Prayer” returned the one matching collection after refinement. Earlier interaction review also confirmed folder detail navigation, About tab updates and Revival timeline keyboard behavior. |
| Preview/indexing | Local `http://localhost:3000/` served successfully. Browser DOM showed `noindex, nofollow`; `robots.txt` disallows all crawlers and the response header carries `X-Robots-Tag`. No public Vercel URL exists. |

**Earlier build-size snapshot, not field performance:** Before the latest proportion CSS, the prerendered Home HTML was 53,578 bytes. Its eight referenced JavaScript chunks totaled 604,935 bytes raw / **190,625 bytes gzip** (about 186 KiB), narrowly below the PRD's proposed 200 KB compressed JavaScript budget. The earlier CSS file was 81,026 bytes raw / 16,905 bytes gzip. The five source WebPs totaled 734,138 bytes on disk; 12 self-hosted font subset files totaled 296,832 bytes on disk. These are project/build asset inventories, not a browser transfer measurement or current final-asset benchmark. Next serves responsive derivatives for `next/image` studies; CSS background images and font subsets need a throttled-network audit. No measured LCP, INP, CLS or final transfer size is claimed. No Lighthouse/mobile throttling, real-user measurement, full WCAG audit, screen-reader session, Safari/Firefox/Edge or physical-device test was completed.

## 7. Outstanding issues and assets

1. **Authentic media and identity:** official logo; approval or replacement of the provisional fonts; hero and editorial photography; eight collection artworks; summit flyers/highlights; optional captioned video. See `ASSET_MANIFEST.md`.
2. **Editorial content:** current-series designation; ordered teaching inventory and authorised links; approved testimonies/consent; publication files/permissions; founding history; future event details and territorial instructions.
3. **Live infrastructure:** CMS/editor authentication, protected draft preview, secure form store, server validation/rate limiting/idempotency, admin access, retention/deletion policy and approved notice/recipients.
4. **Verified destinations:** precise map pin, contact/social/Telegram URLs and any external registration destinations.
5. **Release QA:** final-content proofreading, image rights/alt text, screen-reader and keyboard audit, contrast check, reduced-motion/device testing, mobile network performance, security/privacy review and operational editorial handoff.
6. **Deployment:** GitHub `origin` is connected to `Curegis-0528/PRM`. No linked Vercel project, public preview URL or production domain configuration exists. These proportion changes remain local until pushed.

## 8. Recommended next steps

1. Conduct Curegis/PRM creative and technical review of the local build, especially page variety, Message Vault, mobile hierarchy and placeholder-to-final-media strategy. Record requested refinements.
2. Supply the P0 identity, photography, series artwork/content and verified contact/map information in `ASSET_MANIFEST.md`, with permissions and alt text. Replace assets and retune crops/performance.
3. Choose the CMS and secure submission architecture; confirm privacy and form rules. Connect these through the existing service boundary, then test actual persistence, duplicate/error paths and editor publishing.
4. Run final accessibility, cross-browser/device, security and throttled-network audits with real assets. Resolve issues and establish production SEO once a domain and launch decision exist.
5. When deployment work resumes, connect the existing GitHub repository to the prepared separate Vercel preview project, publish the noindexed build and verify a persistent branch URL. Keep production separate and do not enable live submissions before their release checks pass.

**Review status:** The creative refinement preserves the PRD architecture and functional boundaries. It is ready for a creative and technical review of the local build. The public deployment and official content integrations remain separate outstanding requirements.
