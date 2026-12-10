# PRM — creative refinement audit

**Date:** 9 December 2026  
**Authority:** `PRM_Website_PRD_v1.0.md` remains the source for content and structure. The seven supplied screenshots are a visual quality benchmark only. Their ministry copy, forest/mountain imagery, palette and positioning are excluded.

## What the references demonstrate

| Reference | Design intelligence extracted |
|---|---|
| 1 — opening | Full-bleed image holds the atmosphere while a very large serif headline provides the hierarchy. Navigation and lower-edge metadata remain quiet; white copy is protected by the image composition. |
| 2 — statement | A large editorial statement occupies the main grid, with a narrow supporting column offset far to the right. Negative space is active, not unused. |
| 3 — image and manifesto | Image and text meet at a decisive vertical seam; the text side has enough scale and padding to feel like an authored page spread. |
| 4 — messages | One dominant feature is balanced by smaller editorial entries, with hairline dividers and disciplined baseline alignment. Image is a composition, not a card thumbnail. |
| 5 — participation | A dark immersive field supports a short pathway index; the interface is a set of fine rules rather than a cluster of boxes. |
| 6 — pathway images | Two large photographic planes can carry calls to action without losing clarity when the image treatment and type placement are intentional. |
| 7 — stories | A large story image and overlaid quote give testimony its own visual space; supporting copy remains secondary. |

## Rendered PRM audit before refinement

The current production build was inspected in a browser at 1440px and previously at 320–1440px. The implementation is structurally sound and clear, but the visual system underperforms the benchmark:

| Dimension | Current shortfall | Refinement direction |
|---|---|
| Typography | Fallback fonts make the sans-serif dominant and the serif feel like an italic accent. Headline scales and line breaks are too cautious for the available canvas. | Self-host the proposed Manrope/Newsreader pair, make the serif the editorial voice, use size and optical contrast purposefully, retain a clear sans-serif utility layer. |
| Composition | Home Who We Are, Shared Stories, Contact and several supporting routes repeat balanced two-column layouts. | Use different grid origins, offsets and widths for each narrative beat; let one element dominate while others support it. |
| Negative space | Padding is generous but often symmetrical, producing empty bands instead of tension. | Anchor type to a column system and use asymmetrical whitespace around intentional focal points. |
| Imagery | The same CSS pillar illustration repeats across sections; the media areas read as placeholders and fail to establish visual rhythm. | Introduce a small set of distinct, labelled material studies until real PRM photographs arrive. Give each study a different scale, crop and job. Do not imply a real ministry gathering. |
| Featured messages | A centered dark rectangle above a conventional four-item row feels assembled. | Shift to a dominant editorial feature paired with an indexed, rule-led collection preview while retaining Vault folder navigation. |
| Pathways | Four boxed pathway modules create a dashboard rhythm. | Recompose as one prominent visual invitation and a restrained vertical pathway index, all links visible without hover. |
| Stories | The pending story sits in a generic grey card. | Use typography and an editorial image plane to make the waiting state honest but still part of the narrative. |
| Interface detail | Buttons, labels and section treatments repeat at similar intensity. | Reduce border weight, use fine rules and quieter metadata, reserve gold for meaningful accents and action. |

## Creative constraints

- Preserve every section and route, official statement, supplied title and working content rule from the PRD.
- Keep the Message Vault folder metaphor and its accessible navigation/search.
- Generated still-life visuals are **development studies**, never official PRM photography. They depict no invented people, event or venue and are replaced when approved media arrives.
- Keep all paths keyboard/touch accessible, with reduced-motion behavior and responsive reflow.
- Keep the official white, blue `#2C498A` and gold `#FAC212`; the references' greens, nature scenes and unrelated copy do not enter the site.

## Refinement checkpoints

1. Rebuild type and global spacing; establish a clear editorial serif/sans hierarchy.
2. Recompose the Home sequence and its imagery, then inspect desktop and mobile renders.
3. Apply page-specific layouts to About, Messages and support routes without changing content or logic.
4. Verify navigation, Vault search/detail, WAT meeting, event states, build and responsiveness. Record measured limits and remaining real-asset requirements.
