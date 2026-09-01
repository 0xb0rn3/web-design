# 03 · Anti-slop audit

The tells that make UI read as AI-generated. Run this pass before shipping and remove what you
find (unless the brief genuinely calls for it and the `DESIGN.md` commits to it). Synthesized from
Impeccable's "AI tells" and Taste Skill (see [resources](../resources.md)).

## Color
- **Purple/indigo (and blue) gradients.** The single strongest 2025 tell of an AI-generated page.
  Models trained on Linear/Vercel/Notion marketing reach for purple-to-indigo whenever asked for
  something "modern/technical." If the palette wasn't chosen from the brand, it reads as vibe-coded.
  **ArxOS/Stingray stance:** gold `#e8702a` is the ONLY accent; never ship a purple/blue gradient.
- **Neon full-saturation palettes** (electric blue + hot pink + acid green, all at 100%, none doing a
  job). Establish hierarchy: one dominant, one accent, one neutral. Kill competing voices.
- **"AI beige"** and muddy neutral palettes with no point of view. Commit to a real palette.
- Accent used as decoration everywhere instead of for emphasis/action only.
- Contrast that fails AA in one theme. Check both.

## Type
- Decorative **italic serif** headings dropped in for "elegance" with no typographic reason.
- Too many families/weights. Usually one display + one body (+ mono for data) is enough.
- No modular scale, sizes picked ad hoc. Use the scale in `DESIGN.md`.

## Surfaces & effects
- **Glassmorphism as a default veneer:** the glass-card + gradient background + 1px light border
  combo is a named AI tell. It is allowed ONLY when the brief commits to it (our app chrome does) and
  the glass reads from gradient + highlight + border doing real work, never blur-for-blur's-sake.
- **Aurora / radial-bloom glows in dark mode** that serve no function and just sit behind content are
  a tell. **Our stance:** the aurora ground is permitted but must be subtle, single-accent (gold, not
  rainbow), and never compete with content; build depth mainly from typography, contrast, and layered
  surfaces, not the glow.
- **Default shadcn/Radix/Tailwind components used exactly as they ship**, rounded corners on
  everything, the centered-hero-plus-three-cards layout. Restyle to the brand or it reads generic.
- **Nested cards** (a card inside a card inside a card). Flatten; use spacing and dividers.
- Generic, uniform **drop shadows** on everything. Pick one restrained elevation language.
- **Side-tab borders / multicolored accent strips:** a different-colored vertical bar per block is
  color chaos with no hierarchy. One strategic accent across the whole UI.
- Gradients that exist only to fill space.

## Motion
- **Pulsing** animations and perpetual "breathing" elements.
- Everything fading/sliding in on scroll. Animate with intent (see [04](04-motion.md)).
- Status-chip and badge overload; spinners where a state label would be clearer.
- **Meaningless status dots:** colored circles scattered around that map to no real state or action.
  Every dot must map to a defined state (green ok / amber busy / grey off) and, where ambiguous, carry
  a text label. A dot that is decoration is a tell.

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

## 2025 field update (sources)
Refreshed 2026-09-01 against current commentary on the "vibecoded" look. The community consensus on
the top tells, most-cited first: purple/indigo-to-blue gradients; default shadcn/Tailwind components
used as-is with rounded-everything; the centered-hero + three-cards layout; gradient hero text; emoji
as icons; dark-mode aurora/bloom glows and glassmorphism used as veneer; neon full-saturation
palettes; nested cards; multicolored accent bars; and meaningless status dots. The through-line: the
look is generic because it was never chosen. Pick color, type, layout, and motion from the brand and
the user's need, and make every effect do a job.
Sources: The Fountain Institute, "7 signs a UI has been vibe coded"
(https://www.thefountaininstitute.com/blog/signs-vibe-coded-ui); Kai Ni, "Why AI-generated sites
favour blue/purple gradients"
(https://medium.com/@kai.ni/design-observation-why-do-ai-generated-websites-always-favour-blue-purple-gradients-ea91bf038d4c);
JCarterJohnson/vibecoded-design-tells (Reddit-mined, https://github.com/JCarterJohnson/vibecoded-design-tells).
