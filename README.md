# PRM website

Local website prototype for Pillars of Righteousness Ministries, with a reference-led editorial design and a 1200 px centered desktop content system. The primary product source is [`PRM_Website_PRD_v1.0.md`](PRM_Website_PRD_v1.0.md). This build is intentionally `noindex` and uses labelled, replaceable abstract image studies and accurate content gaps where official material is unavailable.

## Run and verify

Requires Node.js 20.9 or newer. From the project directory:

```bash
npm install
npm run dev
npm run typecheck
npm run test
npm run build
```

Open `http://localhost:3000` for development. `npm run start` serves the production build after `npm run build`.

## Architecture

- `app/`: Next.js App Router pages, route metadata, global design system and responsive compositions.
- `app/proportions.css`: final responsive scale and spacing layer; use its `--content-max`, `--page-gutter` and `--display-major` tokens for future presentation work. See [`PROPORTIONS_AUDIT.md`](PROPORTIONS_AUDIT.md) for the screenshot benchmark and measured viewports.
- `components/`: navigation, hero, meeting strip, Vault folders, editorial interactions, event states and shared footer. The unused search component remains available for a larger future library.
- `content/site.ts`: official statements, supplied venue/schedule and replaceable hero scene records.
- `content/fixtures.ts`: approved public fixture records and explicit unavailable integration settings. Keep draft/private content out of this file once a CMS is connected.
- `content/teaching-catalog.ts`: the 117 PRM-supplied teaching titles, series assignments, order, supplied dates where available, and direct Telegram post IDs; the channel URL is shared by general archive actions.
- `content/service.ts`: one public content access boundary shared by Home, Messages and events. Replace its fixture imports with a protected CMS repository when selected.
- `content/types.ts`: public content contracts, including approval flags for media, publication states and event lifecycle fields.
- `lib/`: pure selectors, WAT schedule and event calculations, announcement selection and safe link helpers.
- `lib/teaching-title.ts`: editorial Roman numeral display for numbered teaching parts; canonical supplied titles remain in the catalog.
- `tests/`: Node tests for publication filtering and time-sensitive states.

The eight supplied collection names and 117 supplied teaching records are represented centrally. Superiority of Prayer (22), Discipleship Manual (18), Purpose (7), Financial Freedom (5), The Believer's Foundation (34), Basic Doctrine (12), Priesthood (12) and Wisdom (7) have direct Telegram links. Dates supplied with the three newly populated collections are displayed without inferring whether they are teaching or publication dates. A current series, testimonies, publications, future events and announcements are not invented. Adding content to fixtures requires a rebuild; **this is not a CMS**. Production publishing requires an authenticated editorial system, secure media storage and private submissions.

## Media handoff

`ApprovedMedia` records point to files under `public/` and require alt text, intrinsic dimensions and confirmed rights. The supplied Superiority of Prayer flyer is held separately as `WorkingMedia` under `public/working-artwork/`; its event details are not collection metadata. The five generated abstract studies under `public/visual-studies/` are temporary and visibly labelled; they do not portray ministry people or places. Local Manrope/Newsreader packages provide provisional typography. See [`ASSET_MANIFEST.md`](ASSET_MANIFEST.md) for the asset record and required official files.

## Current integration limits

Foundation School, partnership and event registration display closed/unavailable states. No form sends or stores personal data. The PRM-supplied Telegram channel and individual post links are active. Map, phone, email and approved resource URLs remain empty, so their actions are hidden. Live collection needs approved fields and privacy terms, server validation, private storage, access control, rate limiting and a real persisted-success response. The production CMS and form provider have not been selected.

The repository is connected to [Curegis-0528/PRM](https://github.com/Curegis-0528/PRM) and the existing `curegis/prm` Vercel project. `preview` is the automatic deployment branch; its stable URL is recorded in [`DEPLOYMENT_PREVIEW.md`](DEPLOYMENT_PREVIEW.md) after verification. The local preview remains available at `http://localhost:3000` while the server runs.

See [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md), [`DECISION_LOG.md`](DECISION_LOG.md) and [`REVIEW_REPORT.md`](REVIEW_REPORT.md) for scope, decisions, testing and outstanding work.
