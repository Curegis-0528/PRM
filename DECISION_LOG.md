# PRM website — implementation decision log

**Authority:** `PRM_Website_PRD_v1.0.md` is the primary source. Confirmed PRD choices are preserved. Proposed choices below are reviewable defaults, not official ministry facts.

| Decision | Reason | Status / review note |
|---|---|---|
| Next.js App Router, TypeScript and native CSS | Supports distinct routes, static public rendering, shared typed content and lightweight interaction. | Implemented. CMS/provider selection remains open. |
| Exactly seven Home sections and four ordered Messages sections | Required by the PRD and prior user decisions. | Implemented and checked in browser. |
| Three primary links plus separate Visit Us action | Keeps the prescribed minimal information architecture. Supporting routes remain discoverable contextually and in the footer. | Implemented. |
| Editorial page personalities | Home documentary, About editorial, Messages atmospheric Vault, Partnership mandate, Foundation School beginning; summits have distinct visual systems. | Implemented with replaceable studies; review with real media. |
| Text-based `PRM` brand treatment | No official logo file supplied; avoids inventing an identity mark. | Provisional. |
| Self-hosted Manrope/Newsreader with system fallback | The reference audit exposed insufficient serif presence and unstable system-font rendering. Local open-source font packages make expressive roman/italic composition consistent without a third-party font request. | Provisional identity pairing; review with PRM. |
| 1200 px centered desktop content and fixed 86 px major display | The supplied 1903 × 909 screenshot places the content near a 1200 px line and shows an 86 px hero. `app/proportions.css` uses one `--display-major` token for major Home, Vault and supporting-page headlines; the gutter contracts on smaller laptops before content width scales. | Implemented and browser-measured from 320 to 2200 px. Full-bleed media remains full width. See `PROPORTIONS_AUDIT.md`. |
| Five abstract material studies and folder geometry | Gives image-led, reviewable composition without fabricating ministry people, places, events or official series art. Every study remains labelled. | Provisional; replace with approved ministry assets. |
| Distinct editorial section compositions | The seven supplied screenshots showed large type, asymmetric text, generous image planes, thin rules and varied rhythm. Home identity, teaching, pathways, stories and mandate now each use a different grid or visual plane. | Implemented as a creative refinement, using PRD copy and official color anchors. |
| CSS-first transitions, client state only for controls | Keeps movement smooth with a small dependency footprint and reduced-motion fallback. | Implemented. Real-media performance still to test. |
| One public fixture service | Keeps Home, Messages and events aligned and allows a later CMS repository swap. | Implemented as prototype; not editor-facing publishing. |
| Publication/consent filters | Prevents draft, future-dated and unconsented records from public selectors. | Implemented and tested. A production CMS must enforce this server-side too. |
| Explicit current series and neutral empty states | PRD prohibits inferring a current series or inventing a teaching. | Implemented. |
| WAT regular schedule plus dated exceptions | Friday/Saturday 16:00 is supplied; cancellation/override records must be confirmed. | Implemented and boundary-tested; exception fixture empty. |
| Event and territorial lifecycle guards | Registration and day counts need confirmed dates and status. | Implemented with empty future fixtures; no invented edition. External registration link requires a confirmed HTTPS URL and open state. |
| No active personal-data forms | Fields, privacy terms, recipient, secure storage and intake policy are unapproved. A fake success would mislead visitors. | Closed/unavailable states implemented. Secure backend is a production blocker. |
| Verified links only | The PRM-supplied official Telegram channel and 117 post IDs are available; map pin, contact and media destinations are still unconfirmed. | Direct teaching links and general archive enabled. Other actions remain hidden until verified. |
| Message Vault content and search | Eight folders fit the index without a search control. | Search UI removed, reusable component retained. All eight folders contain 117 supplied records. Counts derive from published records. |
| Supplied teaching dates | The latest 63 teaching records include dates, but their precise meaning was not specified. | Stored as `datedAt` and displayed without calling them teaching or publication dates. Supplied order is preserved despite nonmonotonic post IDs. |
| Superiority of Prayer working image | A PRM flyer was supplied to use as a working design image. It contains event dates, venue and contacts unrelated to this collection. | Displayed provisionally in the Prayer folder/detail view with an explicit working-image caption; event information is not copied to teaching metadata. Final art and rights confirmation remain open. |
| Roman numerals for teaching parts | Purpose Series already uses “The Stages of Destiny (II)”; numeric part labels elsewhere should follow that editorial style. | Display titles convert numbered parts to parenthesized Roman numerals across the Vault and any current-teaching feature. Original PRM-supplied titles, IDs, order and direct links remain unchanged in the catalog. |
| Gathering row affordance and naming | Whole rows already navigated but lacked a visible cue; the official programme name includes “40 Days.” | Visible ↗ indicators, focus/hover motion and full-row links. “40 Days Territorial Engagement” now appears on Home, About and footer; route slug stays stable. |
| Global `noindex, nofollow` | Development content and placeholder imagery should not be indexed. | Implemented. Remove only after launch review and canonical/metadata setup. |
| Vercel preview branch | GitHub `origin` points to `Curegis-0528/PRM` and the existing `curegis/prm` Vercel project has a live domain. `vercel.json` enables automatic deployments only from `preview`. | Push the reviewed update to `preview`, verify its branch URL and noindex status, and leave `main` as the accepted baseline. No credentials are stored in the site. |

## Known departures and review questions

- The PRD calls for real photography, testimonies, sermon content and editor-run CMS. These are absent because corresponding assets, permissions and credentials have not been provided. The site is a functional review prototype, not a publishable production service.
- The PRD's proposed precise motion timings and exact visual palette extensions are interpreted through CSS, pending review with authentic assets. Official white, blue `#2C498A` and gold `#FAC212` remain the design anchors.
- The Foundation School and partnership actions currently lead to explanatory pages with closed states instead of live submissions. This preserves accurate behavior until approved rules and secure storage exist.
- Public metadata has unique page titles/descriptions and noindex, but canonical URLs, social artwork and sitemap need a production domain and approved imagery.
