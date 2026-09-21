# 08 · Craft & implementation detail

The last 5% that separates a shipped-looking page from a templated one is implementation craft, not
more effect. Synthesized from ui-skills.com (design-engineering skills) and applied on arxos.uk. Run
this pass after anti-slop, before the Playwright test. Every item is cheap, and every item is a
default that most generated UI skips.

## Layout & space
- **Reserve space so nothing shifts.** Give every image, video, embed, and async region an
  `aspect-ratio` (or intrinsic `width`/`height`), so content loading does not push the page around.
  Cumulative layout shift is a craft failure, not just a metric.
- **Match nested radius.** A rounded element inside another rounded element uses `inner = outer −
  padding`. A 16px card with 24px padding wants ~8px inner radii, not another 16px. Mismatched
  concentric corners are the quiet tell that no one sized the nesting.
- **44px minimum touch target.** Every tappable control (nav links, icon buttons, close/next, chips
  that act) is at least 44px in the smaller axis. Pad the hit area even when the glyph is small.

## Type
- **`text-wrap: balance` on headings.** Stops the lonely one-word last line. Apply to h1–h4 and any
  display line.
- **`text-wrap: pretty` on body copy.** Fixes orphans and ragged runs in paragraphs.
- **`tabular-nums` on anything numeric that reads as data.** Versions, SHAs, metrics, countdown
  digits, table figures, live values. `font-variant-numeric: tabular-nums` keeps columns and
  updating numbers from jittering. ArxOS/Stingray stance: every mono value string sets it.

## Motion & microinteractions
- **Press feedback.** Every button/interactive control gets an `:active` state, typically
  `transform: scale(.97)`. It makes the surface feel physical and confirms the tap landed.
- **Disney's 12, restrained.** Borrow ease-out settle, a few px of anticipatory travel, and gentle
  overshoot only where it reads as life, never as a parade. Motion still follows
  [`04-motion.md`](04-motion.md): transform + opacity, 120–320ms, earned.
- **Honest state.** Reflect the real thing. Never a perpetual pulse standing in for progress that
  is not being measured.

## Interaction states (all three, always)
Every interactive element has a visible **hover**, a **`:focus-visible`** ring (keyboard users see
where they are), and an **`:active`/pressed** state. Missing focus-visible is an accessibility bug,
not a style choice. Do not remove the outline without replacing it with a clearly visible ring.

## Visual polish
- Refine shadows, borders, and hover so they do one job each; hairline borders over heavy ones.
- Keep contrast and hierarchy strong in both themes (see [`02-taste.md`](02-taste.md)).
- Prefer an inline SVG symbol sprite over an icon-font CDN: it renders under a strict
  `script-src`/`style-src` CSP (it is markup, not a fetch), drops an external dependency, and takes a
  `currentColor` stroke. A `<link>` to a CDN the page's own CSP does not allow is a silent broken
  load, so check every external host against the deployed CSP.

## Pre-flight
Grep the built file to confirm the craft actually shipped: `:active`, `text-wrap:balance`,
`text-wrap:pretty`, `tabular-nums`, `focus-visible`, a 44px+ target on controls, `aspect-ratio` on
media. Then prove it in the browser per [`05-testing-playwright.md`](05-testing-playwright.md):
console clean, no horizontal overflow at 390 and 1440, reduced-motion honored.
