# PRM website — asset and content manifest

One PRM Superiority of Prayer event flyer has been supplied as working series artwork. Five original abstract visual studies provide temporary editorial imagery; they are visibly labelled and replaceable. No other official image, video, logo, audio or publication file has been supplied. Self-hosted open-source Manrope and Newsreader font packages are installed as a proposed pairing, pending identity review. This manifest describes the minimum handoff to move the prototype toward a publishable site; the quantities in the PRD are creative targets, not launch quotas.

| Priority | Material | Where used | Required handoff |
|---|---|---|---|
| P0 | Official logo/wordmark | Header, footer, social preview | Sanitised SVG and approved light/dark variants; usage guidance and rights. The current `PRM` text is provisional. |
| P0 | Hero photography | Five Home scenes: The Gathering, The Word, Priesthood, The People, The Mandate | Approved images with desktop and portrait crops, safe text areas, alt text, dimensions, focal points, credit and usage/subject consent. |
| P0 | Editorial photography | Home Who We Are/Find Your Place/Partnership/Contact, About, summits | Curated real ministry/community/venue images with the same rights and metadata. No stock or fictional people are used. |
| P0 | Collection artwork | Eight Message Vault folders and detail pages | The supplied Superiority of Prayer event flyer is used provisionally. Confirm final series artwork and usage rights; supply approved art, natural aspect ratio, safe crop and descriptions for all eight collections. |
| P0 | Current teaching designation and further metadata | Messages, Home current panel, collection routes | 117 supplied title/order/direct Telegram records are integrated across all eight series; supplied dates are shown for the newest 63. Confirm a current-series designation and whether supplied dates mean teaching or publication dates. Supply optional summaries, durations and audio only when verified. |
| P0 | Verified venue/contact destinations | Home contact and footer | Confirmed map place ID or coordinates and official email/phone/WhatsApp/social URLs. The official Telegram channel has been supplied and enabled. Do not enable map links until the actual pin is checked. |
| P0 | Ministry programme rules | Partnership/Foundation School forms | Approved purpose, minimum form fields, intake status, ownership, privacy notice, retention, notification recipient and response wording. |
| P0 | Future event details | Summit and territorial pages | Only confirmed edition/season dates, theme, venue, schedule, registration window and destination, cancellation policy, participation instructions and approved art. Typical months are not confirmed dates. |
| P1 | Testimonies | Home and About | Verbatim approved short/full text, display name, category, portrait/video if approved, private consent reference and permission to publish. No stories are populated yet. |
| P1 | Publications | Messages and Publications | Title, author, description, cover, approved PDF/HTML or reading URL, distribution permission and publication status. No publication is populated yet. |
| P1 | Historical summit archive | Event timelines, past edition sections | Flyers, photographs, teaching links, highlights and permissions for supplied year/theme records. Themes alone are currently shown. |
| P1 | Typography approval | Global design system | Confirm or revise the self-hosted Manrope/Newsreader pairing. Provide licensed files and usage terms if another family is selected; system fallbacks remain. |
| Optional | Documentary/video | Hero alternatives, About, summits, testimonies | Approved footage, compressed delivery files, static poster, captions/transcript, rights and no autoplay audio. No video is loaded today. |

## Asset record contract

`content/types.ts` defines `ApprovedMedia` with file path, alt text, intrinsic dimensions, focal point, optional credit and `rightsConfirmed: true`. The supplied Prayer flyer is separately typed `WorkingMedia` and labelled in its collection view; it must not be mistaken for final approved series art. Keep raw masters, consent records, private submissions and credentials outside public assets. Prefer AVIF/WebP derivatives, responsive sizes and lazy loading below the first viewport. Recheck performance with the actual image set.

## Temporary visual study record

The following generated still-life studies were created with the built-in image generation tool, then converted to WebP in the project. They depict only abstract material, light, blank paper and textiles. They are **not** official ministry photographs, event documentation, sermon artwork or evidence of ministry activity. Replace them with approved PRM media and corresponding rights/alt-text records.

| File in `public/visual-studies/` | Creative prompt direction | Current use |
|---|---|---|
| `hero-passage.webp` | Dark indigo folded material and architectural passage with restrained gold light; no person or identifiable place. | Home hero scene, Contact, Territorial Engagement. |
| `paper-study.webp` | Blank ivory handmade folios and blue ribbon in warm side light; no legible text. | Home identity, About, Foundation School. |
| `woven-mandate.webp` | Macro indigo woven textile with one luminous gold strand; tactile, abstract. | Home partnership and other mandate-led backgrounds. |
| `archive-folios.webp` | Blank archival folios/folders in indigo and warm paper tones; no readable marks. | Messages opening and current teaching, event details. |
| `connected-panels.webp` | Handmade paper panels linked by a gold thread on deep blue; no people or inscription. | Home pathways/stories, Partnership, Revival Summit. |

All five were made in generation mode. Source PNGs remain in the local generated-images area; the optimized WebPs above are the replaceable project artifacts. The aggregate WebP file size is approximately 734 KB; image loading and crop should be remeasured after authentic media is supplied.

## Content handoff format

- **Series:** preserve the eight supplied titles exactly. Include ordered teaching records and explicit publication status. A current series must be selected; it is never inferred from position.
- **Events:** distinguish historical theme/year from announced future edition. Supply start/end and registration windows only when confirmed. A 40 Days season needs 40 inclusive WAT calendar dates.
- **Testimonies:** provide a consented display name and quote without embellishment. Keep consent evidence private.
- **Publications:** supply distribution permission separately from the existence of a file; hidden or draft material must stay private.
- **Gatherings:** supply dated exceptions for cancellations, time changes or relocations. The site otherwise shows the supplied Friday/Saturday 4:00 PM WAT regular schedule.
