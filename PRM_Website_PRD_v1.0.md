# Pillars of Righteousness Ministries (PRM)
## Website Product Requirements Document (PRD)

**Version:** 1.0 — development draft  
**Date:** 8 December 2026  
**Central creative concept:** Discipleship Unto Dominion  
**Status:** Pre-development; review and implementation planning  
**Intended readers:** Curegis, ministry stakeholders, designers, developers and coding agents (including Codex)

---

## 1. Product overview

PRM's website is a living digital expression of the ministry, not a generic church information site. It introduces the ministry's convictions, people, teachings and ongoing activities, then makes participation straightforward. A first-time visitor should feel that they have encountered something of the ministry within approximately three minutes; returning visitors should have practical reasons to come back.

**One job:** Make people feel drawn to the ministry through exceptional storytelling, an immersive experience and meaningful opportunities to participate.

**Central concept:** Discipleship Unto Dominion. Discipleship is the process; dominion is the outcome. The website should express the relationship between spiritual maturity, practical righteousness and territorial transformation.

**Experience principles:** Living content; people before information; familiarity without repetition; motion with meaning; reverence with contemporary excellence. The site must remain recognisably a ministry website, not a creative agency portfolio, technology startup, or corporate consultancy.

**Storytelling pillars:** The Word (Biblical teaching); The Life (priesthood and practical Christianity); The Growth (holistic discipleship); The People (community and testimonies); The Mandate (territorial redemption).

**Voice:** Bold, spiritually grounded, clear, confident, inviting, human and reverent. Preserve official ministry statements verbatim. Avoid marketing hype, generic church clichés, and claims unsupported by ministry material.

### 1.1 Decision register

| Status | Decision |
|---|---|
| Confirmed by user | Central concept: Discipleship Unto Dominion. |
| Confirmed by user | Primary pages: Home, About Us, Messages; seven specified homepage sections; Partnership, Priesthood Summit and Revival Summit outside primary navigation. |
| Confirmed by user | Messages order: Currently Teaching; All Message Series; Written Publications; Telegram Archive. No standalone Featured Teaching section on Messages. |
| Confirmed by user | Message Vault (folder-based teaching collections), not the bookshelf concept for audio series. |
| Confirmed by user | Primary colours: white, #2C498A, #FAC212; secondary black and orange (orange hex unspecified). |
| User status update | Photography and video covered; return later to testimony interview guide, series folders and remaining assets. Actual asset files have not been reviewed in this PRD. |
| Proposed, carried forward | Manrope + Newsreader; extended digital palette; pillar motif; specific layouts, copy, animations, CMS, dedicated support routes, data model, form fields and quality targets. |
| Pending | Official logo files, source content, contact/social/Telegram URLs, verified map pin, actual current series, sermon links, testimony permissions, partnership and school rules, event schedules, publication permissions, hosting and operational ownership. |

No claim that unprovided assets, copy or integrations are approved, complete or working. Use the confirmed decisions as constraints and proposed items as defaults subject to review. Do not invent official ministry facts.

## 2. Audiences, journeys and outcomes

| Audience | Need | Primary action |
|---|---|---|
| Believers seeking growth | Sound teaching, spiritual maturity and Biblical foundations | Explore messages or register for Foundation School |
| First-time visitors | Understand ministry and experience community | Visit a meeting, get directions, contact PRM |
| Existing members/followers | Know what is happening now and access resources | Listen to latest teaching, see events, read publications |
| Prospective partners | Understand mandate and how to participate | Submit partnership interest form |
| Event attendees | Know event details, register and arrive | Register for an announced event, get directions |

The three-minute narrative is a design heuristic, never a forced sequence: 0–15s encounter; 15–45s discovery; 45–90s exploration; 90–150s connection; 150–180s participation. Users must be able to bypass the narrative and access their objective directly.

## 3. Official ministry content (source of truth)

### Vision

To build men into spiritual maturity through the restoration of Biblical, holistic discipleship; Discipleship unto dominion.

Five areas of development: Spiritual and moral development; Personal development; Relationship development; Career and business development; Financial development.

### Mission

To promote the complete message of Righteousness and model the accurate Life of Righteousness in the Land (territory) while labouring for the total redemption and Liberation of the Land.

### Core values

1. Primary focus on Priesthood and practicing Christianity
2. Highest standards of moral and righteous living
3. Dogged commitment to spiritual growth and personal development
4. Strong emphasis on Integrity, Competence and Excellence
5. Great commitment to reverse and overcome identified negative patterns
6. Submission to Authority
7. Succeeding by Righteousness

### Weekly gatherings and venue

- Fridays and Saturdays, 4:00 PM WAT (Africa/Lagos).
- 20, Ojeowere Street, Off Waterworks road, Abakaliki, Ebonyi state, Nigeria.
- Official coordinates/place ID, phone, WhatsApp, email, social URLs and Telegram channel URL: pending. The address may be displayed; verify the destination pin before enabling production navigation.

### Recurring ministry events

| Event | Typical period | Historical editions supplied |
|---|---|---|
| Priesthood Summit | May | 2025: The Hedge; 2026: Spiritual Maturity (flyers available, not supplied here) |
| Revival Summit | November | 2023: Kingdom Of Priests; 2024: The Overcomers; 2025: Exceeding Strength; 2026: Salt of the Earth |
| 40 Days Territorial Engagement | Twice yearly, typically starting April and October | Leads up to Priesthood and Revival Summits respectively |

Typical months are not confirmed dates. Do not invent future edition dates, speakers, themes, registration availability or precise schedules. Historical themes are user-supplied.

### Initial teaching collections (exact titles)

1. Superiority of Prayer
2. Discipleship Manual Series
3. Purpose series
4. Financial freedom series
5. The Believer's Foundation
6. Basic Doctrine series
7. Priesthood Series
8. Wisdom Series

Each collection has individual teaching titles, yet to be supplied. No collection is designated current until the ministry supplies that fact. Preserve supplied names; display casing may be normalised only with approval.

## 4. Information architecture

Primary navigation: Home | About Us | Messages; proposed persistent Visit Us action (links to meeting/location information). Responsive accessible mobile menu. A conditional announcement bar is visible only for an active, relevant announcement. Hidden/supporting pages are not in primary navigation, but are accessible through contextual links, direct URLs and relevant footer links. They are public unless explicitly designated otherwise.

| Route | Role | Priority |
|---|---|---|
| `/` | Home | P0 |
| `/about` | About Us, including all published testimonies and event overview | P0 |
| `/messages` | Messages, exactly four sections | P0 |
| `/messages/[series-slug]` | Message Vault collection detail | P0 |
| `/partnership` | Partnership and interest form | P0 |
| `/foundation-school` | Focused registration experience; may also open from Home | P0 |
| `/events/priesthood-summit` | Evergreen summit page and registration when active | P0 |
| `/events/revival-summit` | Evergreen summit page and registration when active | P0 |
| `/events/territorial-engagement` | Lightweight evergreen supporting experience | P0 proposed |
| `/publications` | Written resource listing (may initially link to Messages publications anchor) | P0 proposed |
| `/publications/[slug]` | Individual publication, reading/download according to permissions | P0 when content supplied |
| `/privacy` | Privacy information for collection of personal data | P0 |
| Not-found page | Branded, helpful 404 with navigation | P0 |

P0 = core launch scope; P1 = enhancement when content or capabilities allow. Optional separate teaching detail route or deep link should be implemented if feasible for individual message sharing. User accounts, online giving/payment processing, live streaming, personalised dashboards and native apps are out of initial scope unless separately agreed.

## 5. Home page requirements and proposed copy

**Creative personality:** The Documentary. Cinematic, emotionally engaging, real ministry life. Exactly seven primary sections plus navigation/footer. Dynamic gathering information belongs within the hero, not an extra mandatory section.

### 5.1 Hero

- Headline: **Discipleship Unto Dominion.**
- Supporting text: Building men into spiritual maturity through Biblical, holistic discipleship.
- CTAs: Worship With Us (visit section); Explore PRM (Who We Are or About).
- Full-bleed, nearly full-screen photographic slideshow, using actual PRM assets. Suggested sequence: The Gathering, The Word, Priesthood, The People, The Mandate. Keep the headline stable. Provide pause, next/previous, reduced-motion treatment and static fallback. No autoplay sound.
- Dynamic next-gathering strip: show next date/time and location, or confirmed special schedule override. Link to contact/directions. During active events, show a relevant announcement without displacing core ministry identity.

### 5.2 Who We Are

**Righteousness is a life to be lived.**

We are a community of believers committed to spiritual maturity, practical Christianity and the complete message of righteousness.

Through Biblical, holistic discipleship, we labour to build men whose faith finds expression in every aspect of their lives and whose lives contribute to the redemption and transformation of the land.

CTA: Discover Who We Are → `/about`. Spacious editorial layout, overlapping real photographs, modest reveals.

### 5.3 Featured Messages

**Grow in the knowledge of God.**

Explore teachings that deepen your understanding of God's Word, strengthen your spiritual foundations and equip you to live the life of righteousness.

- Current series and latest teaching, using the same data source as Messages.
- Horizontal swipeable carousel of selected other collections with lightweight folder artwork previews. Avoid repeating the entire vault.
- CTAs: Listen to Latest Teaching; Explore the Series; Explore All Messages.
- If no current series is designated, use an accurate neutral collection invitation; no invented latest title or date.

### 5.4 Find Your Place

**There is a place for you to grow.**

Wherever you are in your walk with God, there is always room for deeper understanding, greater maturity and meaningful fellowship. Discover opportunities to grow, serve and participate in the life of the ministry.

| Pathway | Proposed copy | Action |
|---|---|---|
| Foundation School | Establish strong Biblical foundations for a life of spiritual growth and maturity. | Register for Foundation School |
| Ministry Gatherings | Join us in the Word, prayer and fellowship as we grow together in Christ. | Worship With Us |
| Special Gatherings | Be part of our annual summits and special ministry engagements. | Explore Our Events → About events |
| Territorial Engagement | Join us as we labour in prayer for the redemption and liberation of the land. | Discover More |

Asymmetrical photographic modules; Foundation School receives prominence. All descriptions and actions remain accessible without hover.

### 5.5 Shared Stories

**What God is doing in our lives.**

Behind every gathering, every teaching and every moment of discipleship are real people with real stories of God's faithfulness, growth and transformation. Discover some of the things God is doing among us.

Portrait-led testimony carousel with synchronised name, approved excerpt, optional video and category. CTA: Explore More Testimonies → `/about#testimonies`. Do not publish fabricated stories. If no approved stories exist, omit the carousel or show a truthful neutral state (no fictional person).

### 5.6 Partnership

**Labour with us for the redemption of the land.**

We believe in a mandate that extends beyond the transformation of individual lives to the redemption and liberation of the land. Through partnership, you can become part of advancing this vision and the work entrusted to this ministry.

CTA: Become a Ministry Partner → `/partnership`. Deep-blue, full-bleed authentic corporate gathering photography; gold action; weightier composition. Not a donation appeal.

### 5.7 Contact Us

**Come fellowship with us.**

There is something precious about growing together in the knowledge of God. We look forward to welcoming you to our gatherings.

Display weekly gathering schedule and supplied address. CTAs: Get Directions; Contact Us (verified contact methods). Use welcoming venue/community photos. Display only verified social/contact links; no placeholder phone numbers in production.

### 5.8 Footer

Ministry name/logo; Discipleship Unto Dominion; links to core/supporting pages, events, resources, verified contacts/socials; meeting time and location; privacy link; current copyright year. No dead links.

## 6. About Us requirements and proposed copy

**Creative personality:** The Editorial — documentary narrative, expressive typography and actual ministry imagery. Not another home hero slideshow.

| Section | Proposed headline / content | Experience |
|---|---|---|
| Opening | Building men. Advancing righteousness. / A people committed to the life of righteousness, the maturity of believers and the redemption of the land. | Single powerful community image |
| Our Story | A mandate beyond the gathering. | Actual founding story and milestones pending; use supplied ministry purpose only until approved history exists |
| Our Vision | Discipleship Unto Dominion. | Official vision verbatim, spacious typography |
| Holistic Discipleship | Building the whole man. | Interactive five-area editorial section, imagery and explanatory text |
| Our Mission | For the redemption of the land. | Official mission verbatim, expansive corporate imagery |
| Core Values | The standards by which we live. | Seven numbered values; preserve exact statements |
| Shared Stories | Lives being transformed. | All published, consented testimonies; optional filters by area |
| Our Gatherings | Gathering with purpose. | Weekly and special gatherings; links to event experiences |
| Closing | Let us grow together. | Worship With Us / Explore Our Teachings |

Proposed story introduction (not historical claim): The work of Pillars of Righteousness Ministries is centred on restoring Biblical discipleship, building men into spiritual maturity and promoting the complete message and accurate life of righteousness. We labour for a Christianity that finds expression beyond the walls of our gatherings — in the character of men, their relationships, their pursuits and the territories in which they live.

Holistic development explanatory copy (proposed):
- Spiritual & moral — Growing in the knowledge of God, developing godly character and learning to live out the principles of righteousness in everyday life.
- Personal — Developing discipline, character, understanding and personal capacity for a purposeful and responsible life.
- Relationship — Building healthy, responsible and Christ-centred relationships through Biblical understanding and practical wisdom.
- Career & business — Cultivating integrity, competence and excellence in professional pursuits, businesses and contributions to society.
- Financial — Developing Biblical perspectives on financial responsibility, stewardship, diligence and growth.

The interactive development selector must be keyboard-operable and mobile-friendly, with content available without animation. Optional leadership film if available. Testimonies use actual approved words; video requires captions/transcripts where applicable.

## 7. Messages page — The Message Vault

**Creative personality:** A dedicated digital repository of spiritual knowledge. Dark, atmospheric, organised, contemporary and welcoming; not a file manager, locked system, or literal old-fashioned bookshelf. Exactly four primary sections; no separate Featured Teaching section.

### 7.1 Currently Teaching

Opening headline: **Grow in the knowledge of God.**

Explore teachings for spiritual maturity, Biblical understanding and the practical life of righteousness.

Show a prominently opened collection folder with current series artwork, title, description, latest teaching, date (if known) and direct listening action. CTA: Explore the Series. If multiple series are ongoing, administrator selects the primary featured series. If none is selected, show a truthful neutral state and link to collections. Never infer which series is current from the list of eight.

### 7.2 All Message Series — The Message Vault

Headline: **Explore the fullness of the Word.**

Discover our collection of teaching series, covering the foundations of the Christian faith, spiritual growth, priesthood, purpose, wisdom and practical Christian living.

**Visual construction:** Each collection is a layered folder with a tab/back plate, one or more artwork planes, front cover, subtle shadow/depth, visible title, optional collection number and actual message count. Use official series artwork within the folder and derive supporting colours from that artwork while preserving contrast. Do not force all covers into identical brand colours. Numbering is presentation-only unless ministry confirms a formal catalogue. Use stable content IDs, not ordinal positions, as identifiers.

**Signature interaction:** Resting folder → hover/focus gently lifts artwork → click/tap opens folder and transitions into series contents → Back to Vault returns to prior grid/list and restores position/focus where practicable. On touch, a single tap opens the collection; no hover prerequisite. Support keyboard Enter/Space as appropriate, visible focus, normal link navigation and reduced-motion fallback. Animation should be progressive enhancement; navigation must still work when motion is disabled. Avoid blocking navigation until a cinematic transition finishes.

**Functional behaviour:** Search across published collection titles and individual message titles (plus available summaries/topics if indexed). Display clear search results and a no-results state. Search should not expose drafts. Show actual message counts and recent updates based on published content. Stable, shareable collection URLs; direct navigation and browser Back must work. Provide loading/error/empty states if data is remote.

**Collection detail:** Original artwork, title, approved description, minister if available, ordered individual teachings, dates and duration only when known, direct listening action, share link, related resources if configured, Telegram archive link. Respect editorial sequence rather than automatically sorting series parts by publication date. Audio title/date metadata must remain readable on small screens.

**Playback:** P0: direct verified Telegram message/audio links. If ministry supplies authorised, directly playable audio URLs, support accessible embedded playback (play/pause, seek, duration, progress). P1: persistent mini-player across site navigation when direct audio hosting and architecture support it; one active track at a time; no autoplay. Do not scrape, expose private Telegram media, imply embedded playback exists for ordinary Telegram links, or use fake audio. Sharing of individual teaching can use a stable anchor or dedicated route.

### 7.3 Written Publications

**Truths to study. Truths to live by.**

Explore written resources from the ministry to deepen your understanding of Biblical truths and support your journey towards spiritual maturity.

Use a complementary editorial digital bookshelf with actual book/publication covers, titles and descriptions. Online reading and/or download only as permitted. Include author, publication date and share action if available. This is the bookshelf metaphor for written resources, not a replacement for the folder-based Message Vault. No fictional publications in production.

### 7.4 Telegram Archive

**Stay connected to the Word.**

Access the complete message archive and stay connected to the ministry's teachings through our Telegram channel.

CTA: Join Our Telegram Channel → verified official URL. Hide or clearly disable link in development until supplied; do not publish a broken link. No requirement to sign in to the PRM site before accessing freely available resources.

## 8. Supporting experiences

### 8.1 Partnership

Creative personality: The Mandate, intimate and conviction-led. Headline: **Labour with us for the redemption of the land.** Supporting text: Become part of a mandate committed to building men, advancing righteousness and labouring for the liberation of the land.

Sections: Hero; The Vision We Are Advancing (A work greater than ourselves); Significance of Partnership (Together in the work); Become a Ministry Partner (interest form). Explain the mandate before practical participation. Proposed categories prayer, resources, service and financial partnership require ministry confirmation. Do not implement payment collection in P0. Proposed form: full name, phone, email, city/location, interest category (if approved), optional additional information. Acknowledge only actual successful submission; no promise of response timeframe without ministry approval.

### 8.2 Foundation School

Creative personality: The Beginning, clear and welcoming. Headline: **Build on the right foundation.** Proposed intro: Foundation School is an opportunity to establish sound Biblical foundations for a life of spiritual growth, understanding and maturity.

Focused shareable route; accessible from Find Your Place. Proposed fields: full name, phone, email, location. Actual duration, schedule, curriculum, participation rules and intake status require approval. If registration is closed, show accurate status and contact route if available. No invented start date.

### 8.3 Priesthood Summit

Creative personality: reflective, consecrated, spiritually weighty; official edition art leads. Proposed headline: Priesthood Summit. Supporting: A gathering centred on priesthood, spiritual maturity and the responsibilities of the believer. Sections: Summit Hero; About (Understanding our responsibilities as priests); Upcoming Edition; Previous Editions; Summit Moments; Registration when open. Show supplied 2025 and 2026 themes; use actual artwork when received. Provide edition details and archive links where available.

### 8.4 Revival Summit

Creative personality: expansive, powerful, expectant; art direction adapts to official edition theme. Proposed headline: Revival Summit. Supporting: A gathering of believers for spiritual strengthening and renewed commitment to the mandate of righteousness. Sections: Summit Hero; About (A people strengthened for the mandate); Upcoming Edition; The Journey So Far (interactive year timeline 2023–2026); Summit Moments; Registration when open. Use actual photographs, flyers and teaching links. The two summit experiences share data and form components, not identical page compositions.

### 8.5 Event lifecycle (both summits)

- Between editions: show archive, history and resources; no expired registration or false countdown.
- Announced: publish confirmed theme, dates, venue, schedule, registration state and speakers only if supplied.
- During: show current schedule, announcements and directions; registration only if still permitted.
- Completed: archive edition, publish approved highlights, teachings and testimonies; close registration.
- Cancelled/postponed: explicit status and updated information, disable invalid actions. Admin overrides dates and status as needed. Do not generate event dates merely from typical months.

### 8.6 40 Days Territorial Engagement

Headline: **Labouring for the redemption of the land.** Twice a year, we enter seasons of focused territorial engagement as we labour for the redemption and liberation of the land, leading up to the Priesthood and Revival Summits. Show typical April/October periods, actual confirmed start/end dates if provided, instructions and archive. If active and confirmed, display day number based on local WAT calendar dates (inclusive start = Day 1), validate duration against approved dates, and cease active state after end. Do not fabricate the current day or participation instructions.

## 9. Living content and CMS

**Requirement:** Authorised ministry personnel can update current teachings, upcoming activities, testimonies, publications and announcements without changing application code. Use one canonical content source for Home, Messages and event surfaces. Proposed CMS/admin with role-based access (administrator/editor; publish permission restricted as agreed), draft/published/archived states, preview, validation and edit timestamps. Public queries only return published records. Proposed editorial owner: ministry-designated content administrator; actual role assignment pending.

### 9.1 Content model (implementation-neutral)

All public entities have stable ID, slug where needed, publication state, created/updated timestamps and optional published timestamp. Assets include approved alt text, dimensions, crop/focal point, caption/credit and rights/consent status where relevant. Required fields marked by context; do not require unavailable optional metadata.

| Entity | Principal fields / relationships |
|---|---|
| Site settings | Ministry name, logo, timezone, address, verified map place ID/coordinates, contacts, socials, Telegram URL, hero assets, feature settings |
| Meeting schedule | Local weekday, time, timezone, effective dates, exceptions/cancellations/overrides, venue |
| Series | Title, slug, description, artwork, folder theme, minister(s), status (ongoing/completed), featured flag, ordering, related resources |
| Teaching | Series ID, title, sequence, taught date, publication date, minister, summary, duration, direct audio URL and/or Telegram URL, visibility |
| Testimony | Display name, approved excerpt/body, portrait/video, category, consent reference (private), featured flag, publication state |
| Publication | Title, slug, author, cover, description, date, reading content/PDF, access permissions, visibility |
| Event family | Name, slug, description, typical period, visual template |
| Event edition | Family ID, year/theme, confirmed start/end, venue, artwork, schedule, status, registration open/close, registration availability, archive assets, teaching relations |
| Announcement | Title, message, link, start/end, priority, enabled flag |
| Programme | Foundation School details, intake state, schedule, approved form settings |
| Registration (private) | Type, event/programme reference, approved fields, consent/privacy notice version, submitted timestamp, handling status, deduplication key if used |

### 9.2 Dynamic rules

- Next regular meeting: calculate in Africa/Lagos (Friday/Saturday 16:00), respecting schedule exceptions and special gatherings. During a gathering use a truthful 'Today'/'Join us' state or next scheduled meeting according to agreed UX; no fabricated service-end time. Recalculate across local date boundaries. Use an official schedule override for closures or relocated meetings.
- Latest teaching: use the most recent published teaching in designated current series (editorial override if configured); distinguish taught date from publication date. Do not expose future-dated/draft items. Use a neutral state if unavailable.
- Home and Messages must reflect the same current-series data after publishing without manual duplicate edits.
- Announcements: only display within active start/end windows; priority determines which item appears when multiple are eligible.
- Events: use confirmed dates/status for registration and current-edition rendering; default to archive if none announced. All historical editions remain accessible when published.
- If an optional item is missing, hide the affected action or render meaningful empty content. Never present placeholder values as fact.

### 9.3 Suggested operational cadence

Weekly: latest sermon and gathering exceptions. When series changes: designate current collection. Before special events: publish announcements, registration and verified schedule. After events: archive, publish highlights. Periodically: refresh hero assets/testimonies/publications. CMS deployment must provide instructions for these workflows.

## 10. Functional requirements (P0 unless stated)

| ID | Requirement | Acceptance summary |
|---|---|---|
| FR-01 | Responsive navigation | Every primary and contextual link works; mobile menu keyboard/touch operable, Escape closes and focus restored |
| FR-02 | Hero slideshow | Real assets when supplied, stable copy, controls, responsive crops, static/reduced-motion fallback |
| FR-03 | Upcoming gathering | Correct WAT date/time; handles exceptions and month/year boundaries |
| FR-04 | Current teaching | Single-source content, correct latest teaching, meaningful missing-data state |
| FR-05 | Message Vault | Eight initial collections, accessible folder interactions, direct route and browser history |
| FR-06 | Search | Find published collections and teachings by title, useful results and empty state |
| FR-07 | Teaching playback/link | Verified link opens correct content; direct player only where authorised audio available |
| FR-08 | Publications | Approved resources accessible; permitted reading/download and share actions |
| FR-09 | Foundation School | Real validated submission, success only on persisted record, clear closed state |
| FR-10 | Partnership | Real validated interest form, no payment or financial commitment assumed |
| FR-11 | Event registration | Only open confirmed editions; invalid/expired requests rejected server-side |
| FR-12 | Events archives | Historical editions with accurate theme/year and available content |
| FR-13 | Testimonies | Only approved/published records, featured carousel, all stories on About |
| FR-14 | Directions | Opens navigation to verified ministry location, starting from visitor's location when their maps app permits; no precise geolocation stored by PRM |
| FR-15 | Contact/social | Real verified phone/email/WhatsApp/social/Telegram destinations; no dead placeholders |
| FR-16 | CMS publishing | Authorised editor can create/update content; changes appear publicly after publication; drafts remain private |
| FR-17 | Seasonal announcements | Time-bound, dismissible or non-obstructive; no stale expired banners |
| FR-18 | Accessibility and reduced motion | All essential functionality available using keyboard, assistive technology and reduced motion |
| FR-19 | Privacy and security | Private submissions, notice, access control, secure validation and transmission |
| FR-20 | Sharing | Stable URLs and metadata for public pages/collections; individual message anchor/route when feasible |
| FR-21 (P1) | Persistent audio player | Continues on internal navigation when authorised direct audio and architecture support it; clear controls |

### 10.1 Forms and private data

Proposed minimum fields are not approved form requirements. Agree which fields are truly necessary; do not ask for sensitive testimony, prayer requests, financial information, or religious profiling beyond the explicitly requested ministry participation purpose. Provide clear privacy notice and affirmative acknowledgement where appropriate, with separate optional consent for unrelated updates. Do not pre-check marketing consent.

Workflow: user opens form → sees actual availability and notice → enters fields → accessible client validation → server validates, verifies intake/event status, rate-limits and stores securely → receives confirmation only after success. On error, keep safe input state and offer retry; prevent duplicate submission through idempotency or equivalent. Admin notification may be implemented after recipient and delivery method confirmed. If notification fails after storage, record failure for admin without falsely reporting loss of submission. No public registration lists. Use least-privilege admin access, defined retention/deletion process, and no personal data in analytics, public assets or browser logs. Ministry must approve privacy notice, lawful handling, retention, admin roles and notification recipients before live collection.

### 10.2 Directions integration

Use verified coordinates/place ID or verified address in a maps directions URL, e.g. `https://www.google.com/maps/dir/?api=1&destination=<encoded-verified-destination>` with origin omitted so the maps application may use the user's current location when permitted. No site-side geolocation requirement for P0. If permission unavailable, user can enter starting point in maps. Verify pin against actual venue before public launch. No API key is needed for a basic external link; embedded maps are optional and may require additional configuration/consent.

## 11. Visual design system (proposed, except official brand colours)

**Art direction:** Spiritual depth. Human warmth. Contemporary excellence. Premium cinematic editorial, documentary photography, sharp/modestly rounded components, varied section layouts, generous whitespace. Real PRM assets; no fabricated people or testimonial content.

| Token | Value | Use |
|---|---|---|
| brand-blue | #2C498A | Dominant identity/actions |
| brand-gold | #FAC212 | Restrained accent, dark text on gold |
| white | #FFFFFF | Primary environment |
| midnight | #101D35 | Vault/immersive environments |
| deep-blue | #192F59 | Dark transitions |
| mist-blue | #EDF2F9 | Soft backgrounds |
| warm-white | #FAF9F6 | Editorial environments |
| charcoal | #17191D | Body text; official secondary black remains available |
| orange | #EF8626 | Provisional secondary shade; replace if official value supplied |

Illustrative visual balance: 50% white/neutral, 25% PRM blue, 15% deep blue, 7% gold, 2% black, 1% orange. Not a rigid ratio. Gold text on white is generally inappropriate for contrast. Event editions can adapt to approved artwork while retaining legibility and global navigation.

**Typography recommendation:** Manrope primary (headings, navigation, body, forms), Newsreader expressive serif (quotes, selected statements and editorial content). Exact pairing is proposed, not explicitly selected. Use self-hosted fonts if licensing permits, fallbacks, font-display swap, responsive fluid type. Desktop/mobile ranges: hero 88–112/44–56px; page heading 64–88/38–48px; section heading 48–64/30–40px; body 16–18px both; labels 12–14px. Adjust to viewport and line length; never overflow.

**Grid:** desktop 12 columns, tablet 8, mobile 4; maximum content width 1440px; desktop gutters/margins 64–96px, mobile 20–24px; section spacing desktop 100–160px/mobile 64–96px; 4/8px spacing system. These are starting values, responsive rather than inflexible. Full-bleed sections may extend outside grid. Suggested breakpoints 360–767, 768–1023, 1024+; support 320px and larger with no horizontal overflow.

**Signature devices:** Small gold editorial rule and section labels; subtle pillar-inspired vertical motifs (subject to logo review); layered documentary images; expressive editorial quotes; folder-based Vault. Do not create a replacement logo. Primary buttons blue/white in light environments, gold/dark in dark environments; modest 4–8px radius; editorial links and clear focus states. Avoid repeated generic cards, heavy glassmorphism, gratuitous gradients, stock church imagery, excessive visual effects or identical page opening layouts.

## 12. Motion and interaction specification

| Component | Proposed timing/behaviour |
|---|---|
| Hero slides | 6–8s hold; 1–1.5s crossfade; optional gentle image movement |
| Heading reveal | 500–800ms, short upward movement; content never blocked |
| Image reveal | 700–1000ms clipping/fade; no aggressive parallax |
| Button | 180–250ms subtle colour/arrow |
| Vault hover/focus | 250–350ms gentle artwork lift |
| Vault open/close | 500–800ms layered folder expansion and detail transition, navigation not gated |
| Testimony carousel | 400–600ms synchronised portrait/text crossfade |
| Page transition | 300–500ms soft fade/content reveal |
| Navigation | 200–300ms background adaptation |

Respect `prefers-reduced-motion`; replace large transforms with immediate or minimal fade, disable automatic motion where appropriate, ensure pause control for auto-playing carousels and no autoplay audio. Keep keyboard and touch paths equivalent. No scroll hijacking, forced loading intros or delayed access to important content. Use transform/opacity preferentially and test on actual lower-powered devices. Layouts and content must work without JavaScript motion enhancements.

## 13. Assets and content handoff

Photography and video production are covered according to the user; asset delivery, review and final selection remain separate from this PRD. No actual media files have been inspected here. Use replaceable development placeholders (clearly labelled, ideally neutral rather than stock people) until supplied. Do not publish invented testimonials, fictional audio or unverified contacts.

Photography categories: The Word; Priesthood & Prayer; Fellowship & Community; Discipleship & Growth; The People; Corporate Gatherings & Events; Environment; Quiet Details. Prioritise actual member imagery with approved rights. Hero five scenes as specified; capture/choose desktop and portrait crops with safe text zones. Proposed targets from Phase 06: 80–120 curated photographs, 8–12 video assets, 10–15 approved testimonies, eight initial teaching artworks; targets, not mandatory quantities. Start with smaller high-quality content if approved. Videos: optional 60–90s PRM Experience documentary, background clips, leadership introduction, testimonies and summit highlights. Captions/transcripts and static posters where relevant.

**Deferred work to revisit:** Apply testimony interview guide; organise each message series folder and metadata; gather publication covers/files; assemble summit archives and event descriptions; verify contacts/map; confirm form requirements. Suggested private asset repository structure: `brand/`, `photography/`, `video/`, `message-vault/`, `publications/`, `events/`, `testimonies/`, `copy/`, `integrations/`. Consent records and submission data stay private, not under public web assets.

**Testimony interview guide (retain for later):** What was life like before? How did you encounter PRM? Which teaching/experience/discipleship process influenced you? What changed? How did it affect your relationship with God and daily life? What would you say to someone seeking similar growth? Collect approved display name, portrait, verbatim quote, short (50–80 words) and full (200–400 words) account where appropriate, category, optional video, permission. Do not require sensitive disclosures or embellish outcomes.

**Series handoff:** one folder per collection with official artwork, approved description, minister, status, ordered teachings and verified audio/Telegram URLs; optional actual dates/durations/summaries. Written publications need cover, title, author, description, date, approved PDF/HTML and distribution permission. Events need flyer, confirmed dates, theme, description, highlights, gallery and teaching links as available.

**Web preparation:** responsive AVIF/WebP with fallbacks where needed; hero master high resolution (4000px+ if available), editorial masters 3000px+ longest edge, portraits 4:5/3:4; vector logo SVG (sanitised); 16:9 and 9:16 hero crops; compressed MP4/WebM video, MP3/AAC authorised audio, optimised PDFs. Image dimensions and focal points stored. Prefer lazy loading below fold, not first hero image. No heavy video preload by default.

## 14. Technical architecture (recommendation, not locked)

Build a mobile-first, component-based, content-driven multi-page website. Suggested stack: Next.js with TypeScript, semantic HTML, CSS custom properties and responsive CSS, a lightweight motion library or native CSS/Web Animations where sufficient; headless CMS or secure integrated admin plus persistent database, media storage/CDN, server-side form handling, managed HTTPS hosting. Exact versions, CMS vendor, database, hosting, costs and deployment environment remain open. This is not a dependency installation or live system.

For the initial visual prototype, use typed local fixture data and mock/stub interfaces for unconfigured integrations, explicitly marked as demo-only. The production architecture must replace those with real persistent CMS/database and verified links. Do not label a static prototype production-ready, do not store personal forms only in localStorage, and do not create unprotected admin interfaces. If the implementation environment uses a different stack, preserve the product requirements and discuss tradeoffs before changing core architecture.

Suggested source structure (illustrative): `app/` routes; `components/` (global, home, vault, event, forms); `content/` typed fixtures/adapters; `lib/` content access, timezone, validation; `styles/` design tokens; `public/` approved assets only; `tests/`; `.env.example` with names not secrets. CMS content service is a single abstraction consumed by Home/Messages/events. Separate public rendering from private admin/submission APIs. Keep environment secrets on server, never commit credentials. Provide README with local run, build, content update and deployment steps.

### 14.1 Suggested build sequence for Codex

1. Establish routes, design tokens, shared layout, mobile navigation, footer, content schemas and placeholder policy.
2. Build homepage seven-section experience, dynamic gathering logic and current-series component using typed fixtures.
3. Implement About, interactive holistic areas, testimonies and event overview.
4. Build Messages exact four-section architecture, Message Vault folder component, collection detail routes, search and accessible navigation; test mobile/keyboard/reduced motion.
5. Build Partnership, Foundation School, distinct summit pages, territorial engagement, publication routes and conditional event states.
6. Integrate CMS, real asset pipeline, persistent submissions, admin authentication, validation and verified external links. Preview placeholders remain isolated from production.
7. Add metadata, privacy, analytics (as approved), accessibility/performance improvements, automated tests and deployment documentation.

At each stage: inspect existing project first, preserve accepted work, run build/lint/type checks and relevant tests, and report remaining blockers. Do not replace the folder vault with a generic card grid or silently introduce new primary navigation pages. Do not implement all unconfirmed P1 features at the expense of P0.

## 15. Nonfunctional requirements

### Performance and resilience (proposed targets)

Aim for real-user Core Web Vitals at the 75th percentile where measurable: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. Before field data exists, test mobile lab performance and document device/network assumptions; lab results are not proof of field performance. Suggested initial compressed JS budget ≤200 KB for Home excluding deferred enhancements, first-viewport imagery ideally ≤350 KB where quality allows, and initial Home transfer ideally ≤1 MB excluding user-initiated video/audio. These are optimisation targets, not measured results. Use responsive formats/sizes, caching, reserved dimensions, deferred third-party scripts and no autoplay heavy video. Graceful network errors and useful loading/empty states.

### Accessibility

Target WCAG 2.2 AA (proposed benchmark; verify with audit). Semantic landmarks/headings, skip link, descriptive link names, text alternatives, focus indicators, adequate contrast, accessible form errors and status announcements, carousel pause and navigation, keyboard-operable interactive areas, 44px preferred touch targets, zoom/reflow support, reduced motion. Provide captions/transcripts for applicable media. Do not communicate meaning by colour alone. Test with keyboard and screen reader; automated checks alone are insufficient.

### Security/privacy

HTTPS, server-side input validation, parameterised data access, output escaping/sanitisation (especially CMS rich text), safe file upload handling, rate limiting/spam protection, CSRF protection where applicable, role-based access, secure cookies/sessions, backups and recovery plan. Use minimal data, private registration storage, retention and deletion procedures; no personal identifiers in analytics. Ministry must review applicable privacy obligations and publish accurate notices before collection. No claim of legal compliance without review.

### SEO/shareability

Unique titles/descriptions, canonical URLs, Open Graph imagery, sitemap for published public routes, robots directives excluding admin/drafts, semantic headings and readable content. Structured data for verified organisation/events where appropriate; never mark unannounced event dates or fabricate ratings. Public supporting pages are discoverable, not secret. Preview/staging should not be indexed.

### Compatibility

Test recent Chrome, Safari, Firefox and Edge, iOS Safari and Android Chrome; representative 320/360/390/768/1024/1440px widths; keyboard/touch, low-bandwidth and reduced motion. Support accessible fallback if a specific animation or browser feature is unavailable.

## 16. Measurement and success

Proposed privacy-conscious analytics (vendor/consent rules pending). Track aggregate: page visits/returning visits, `message_series_open`, `message_search` (avoid raw potentially sensitive query capture), `teaching_access`, `publication_access`, `directions_click`, `contact_click`, `telegram_click`, `foundation_registration_success`, `partnership_submission_success`, `event_registration_success`. Successful form events fire only after actual success, never with names, emails, phone numbers or free text. Track audio playback only when implemented. A click is intent, not proof of attendance or spiritual transformation. Establish baseline after launch; do not invent numerical conversion targets. Verify meaningful visitor task completion through usability tests.

## 17. Acceptance and QA matrix

| Test | Pass condition |
|---|---|
| Home narrative | Seven original sections appear in order; concept and core CTAs clear; no duplicated generic layout across all sections |
| About | Official vision, mission and all seven values preserved; five development areas usable; published testimonies and events accessible |
| Messages architecture | Exactly four primary sections in approved order; Currently Teaching includes latest teaching rather than separate section |
| Vault | All eight collection names supported; folder visual metaphor; opens correct route; keyboard/touch and Back work; direct link works |
| Search | A known title returns correct published result; unknown title has clear empty state; drafts excluded |
| Dynamic gathering | Friday before/at 16:00, Saturday after gathering start, Sunday, year boundary and cancelled/overridden meeting tested against WAT policy |
| Current series | Publishing updated teaching reflects on Home and Messages; no current-series designation yields neutral state |
| Event lifecycle | Announced/open, closed, completed, cancelled and no-announcement states tested; server rejects expired registration |
| Forms | Valid persists once; invalid fails safely; duplicate/retry/error paths tested; confirmation matches result; admin-only records |
| Directions | Verified destination opens map on mobile/desktop and user can enter origin if location unavailable |
| Media | No fake artwork/testimony/audio in production; image rights/consent verified; audio only plays actual authorised source; captions where relevant |
| Accessibility | Keyboard journeys complete; focus visible; motion reduction; contrast; form errors; mobile reflow; screen reader smoke test |
| Performance | Run mobile lab tests and record LCP/CLS/interaction findings; optimise against targets; no heavy media loading without need |
| Security | Draft/private data inaccessible publicly; authorised admin only; secret scanning; validated form inputs/rate limits |
| Links/SEO | All enabled links resolve; public metadata correct; staging/admin excluded from indexing; branded 404 |
| Operational handoff | Ministry editor can publish/update current teaching and event announcement without developer; documented content and recovery workflows |

## 18. Release strategy and outstanding decisions

**Phase 08 / Milestone A — Design-led functional prototype:** build public routes, responsive compositions, interactions, local structured fixtures, schedule logic and demo form states. Clearly label unconnected integrations; no real personal data collection. Use actual assets when supplied. This is a reviewable prototype, not production.

**Milestone B — Content and backend integration:** receive ministry materials; implement persistent content management, verified resource links, secure form storage and approved notifications; replace fixtures with real content; verify editorial workflows.

**Phase 09 — QA and launch:** review content/permissions, validate map/contact links, test across devices and accessibility, security and privacy review, deploy HTTPS with backups and documented maintenance, then confirm live workflows. Optional enhancements after core release.

| Pending decision / input | Required before |
|---|---|
| Final typography, visual extension, official logo and orange value | Visual design sign-off / asset integration |
| Actual photography and video files/rights | Production publication of media |
| Current series, artwork, teaching metadata/audio or Telegram URLs | Fully populated Vault / current content |
| Ministry story, programme information, testimonies with consent | Corresponding content publication |
| Publication covers/files/distribution permission and historical event assets | Publishing corresponding resources |
| Confirm form fields, intake rules, data recipients, privacy and retention | Enabling live submissions |
| Verify venue pin, official contacts and social URLs | Enabling live directions/contact links |
| Select stack/CMS/hosting, credentials and operational owner | Production backend and deployment |
| Approve analytics and consent approach | Enabling tracking |

**Definition of done:** A person unfamiliar with PRM can understand and feel connected to its identity, find current teaching, locate a meeting and choose a meaningful next step. Existing members can return for updated resources. All P0 requirements applicable to the release are implemented and tested; unresolved required integrations block production activation, not necessarily prototype work. The ministry can keep the site current independently. The site is not considered launched merely because a prototype renders.

---

## Appendix — Developer guardrails

- Do not invent ministry history, real people, testimonies, sermon titles, current series, publication titles, future event dates or contact details.
- Do not alter the official vision, mission and core values without explicit approval.
- Do not remove or reorder the four approved Messages sections or the seven homepage sections.
- Preserve the Message Vault folder metaphor, original artwork integration and accessible collection navigation.
- Keep the main navigation minimal. Supporting destinations are contextual, not hidden behind authentication.
- Ensure every page is a distinct but familiar experience. Never clone the homepage layout for all routes.
- Prefer authentic PRM assets and a lightweight mobile experience over decorative effects.
- Mark mock data and disabled integrations clearly in development; never report mock submissions as real success.
- Report choices, tests actually run, unresolved blockers and any divergence from the PRD.
