# 03 · Anti-slop audit

The tells that make UI read as AI-generated. Run this pass before shipping and remove what you
find (unless the brief genuinely calls for it and the `DESIGN.md` commits to it). Synthesized from
Impeccable's "AI tells" and Taste Skill (see [resources](../resources.md)).

## Color
- **"AI beige"** and muddy neutral palettes with no point of view. Commit to a real palette.
- Accent used as decoration everywhere instead of for emphasis/action only.
- Contrast that fails AA in one theme. Check both.

## Type
- Decorative **italic serif** headings dropped in for "elegance" with no typographic reason.
- Too many families/weights. Usually one display + one body (+ mono for data) is enough.
- No modular scale — sizes picked ad hoc. Use the scale in `DESIGN.md`.

## Surfaces & effects
- **Glassmorphism** and heavy blur as a default veneer.
- **Nested cards** (a card inside a card inside a card). Flatten; use spacing and dividers.
- Generic, uniform **drop shadows** on everything. Pick one restrained elevation language.
- **Side-tab borders** / random accent strips added for visual interest.
- Gradients that exist only to fill space.

## Motion
- **Pulsing** animations and perpetual "breathing" elements.
- Everything fading/sliding in on scroll. Animate with intent (see [04](04-motion.md)).
- Status-chip and badge overload; spinners where a state label would be clearer.

## Copy (writing tells)
- **Negation framing: "it's not X, it's Y", "X, not Y", "not just X".** The single clearest sign of
  vibe-coded copy. **Never use it.** Say what the thing IS, directly and positively.
  - "compiled, not scripted" → "compiled native code"
  - "One integrated system. Not a set of packages." → "One integrated system, from kernel to desktop."
  - "privacy is built in, not added later" → "privacy is built into the base"
  - "Proven, not promised" → "Proven before it ships"
- Vague **headlines and CTAs** ("Get started", "Learn more", "Elevate your workflow"). Be specific
  to the product ("Install the arsenal", "Boot the live ISO").
- Hype adjectives with no substance ("seamless", "powerful", "cutting-edge", "robust", "elevate").
- Em-dashes as a default connector; the triple "no X, no Y, no Z" cadence.

## Layout & content
- Over-dense forms and tables (too many fields, no grouping, no breathing room).
- Emoji as section bullets; decorative icons that carry no meaning.
- Perfectly even three-column "feature grids" with a lucide icon + two lines, times three.
- Fake social proof / placeholder logos presented as real.

## The test
For each element ask: **does this do a job, or is it here to look designed?** If the latter, cut it.
Then re-read the copy: is it specific to this product, or could it sit on any SaaS page? Rewrite the
generic lines.

## Gate
Treat this as a hard gate in the workflow. A page that still has three or more tells from this list
is not done.
