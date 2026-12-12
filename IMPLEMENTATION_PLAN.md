# PRM website — implementation plan

**Source of truth:** `PRM_Website_PRD_v1.0.md` v1.0.
**Current state:** Full local prototype and screenshot-led global proportion correction implemented; comprehensive Curegis/PRM review is next. GitHub `origin` is connected to `Curegis-0528/PRM`; a Vercel project and public preview URL are not established.

## Architecture

The site uses Next.js App Router, React and TypeScript. Public pages render from a shared typed content service. The service currently reads reviewed fixtures; it is the replacement point for an authenticated CMS. CSS custom properties establish the confirmed white, blue and gold palette, with a provisional extended palette. Self-hosted Manrope/Newsreader and `app/refinement.css` provide the editorial layer; `app/proportions.css` owns the 1200 px container, gutter and unified major headline scale. Motion uses native CSS and small client components. Official media can be added through typed asset records without changing page structure or control behavior.

No private content, form data or credentials are stored in the application. A secure CMS, private submission service, editorial roles and verified external integrations require ministry decisions and credentials. These remain release blockers, not simulated features.

## Workstreams and status

| Workstream | Status | Implemented result / remaining gate |
|---|---|---|
| 1. Foundation and navigation | Complete for prototype | Design tokens, self-hosted provisional fonts, skip link, primary navigation, mobile menu, footer, metadata and noindex. Official logo and type approval pending. |
| 2. Home | Refined for creative review | Seven ordered sections, image-led hero, WAT meeting strip, editorial Vault feature/index, varied pathway composition, truthful testimony state, woven mandate and contact compositions. Official photography pending. |
| 3. About | Complete for prototype | Distinct editorial composition, exact official vision/mission/values, five-area selector, testimonies and gatherings. Founding history and real stories pending. |
| 4. Messages | Content integration complete for prototype | Four ordered sections, eight collections, folder interactions, detail routes and 54 PRM-supplied teachings in five collections. Direct Telegram posts and general archive enabled; search interface removed while its component remains available. Current-series designation and artwork pending. |
| 5. Supporting experiences | Complete for prototype | Partnership, Foundation School, two distinct summit pages, territorial engagement, publications, privacy and 404. Registration remains unavailable until a real secure service is configured. |
| 6. Living content and submissions | Integration boundary implemented; external dependencies pending | Shared public selectors, draft/future filtering, current series, announcement windows, event phases, WAT exceptions and 40-day count. CMS, private storage, authenticated admin and live forms pending. |
| 7. QA and launch | Local proportion checks complete; release audit pending | Typecheck, production build, 13 focused tests and rendered browser inspection at 320, 390, 768, 1280, 1366, 1440, 1536, 1903, 1920 and 2200px. Physical devices, Safari/Firefox, screen reader, Lighthouse, privacy/security and real-media audits remain. |

## Remaining implementation order after review and handoff

1. Review the refined art direction, then replace temporary studies with approved PRM logo, photography, artwork and video posters; approve or revise the type pairing. Recheck crop, contrast, alt text, dimensions and media weight.
2. Obtain approved current-series designation, remaining three collection inventories, testimonies with consent, publications and historical archive material through the content service. The first 54 teaching titles and direct links are integrated.
3. Select and connect a CMS with editor/admin roles, draft preview, publish control, validation, timestamps and media rights fields. Verify Home/Messages/events update from one source without a code edit.
4. Confirm minimal form fields, intake policies, privacy notice, retention and recipients. Connect a private submission backend with server-side status checks, validation, rate limits, idempotency and authorised access; then enable the three submission flows.
5. Verify venue destination and official contact/social URLs before enabling them. The supplied official Telegram channel is integrated. Confirm schedule exception ownership and event lifecycle editorial process.
6. Complete keyboard, screen-reader, contrast, reduced-motion, browser/device and throttled-network audits with final assets. Fix findings and review SEO/canonical/structured data before production indexing.
7. Review the local proportion correction, then connect the existing GitHub repository to a separate Vercel preview project when deployment work resumes. Publish and verify a stable branch preview URL. Keep eventual production separate and development content noindexed.

## Review focus

Review the overall ministry identity, page-to-page variety, mobile hierarchy, Message Vault metaphor, navigation, editorial voice, labelled placeholder treatment and whether the proposed typography/palette extension fits PRM. The global 1200 px / 86 px desktop standard and viewport measurements are recorded in `PROPORTIONS_AUDIT.md`. Content and integration gaps are recorded in `ASSET_MANIFEST.md` and `REVIEW_REPORT.md`.
