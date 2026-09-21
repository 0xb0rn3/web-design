# Resources

The public design-for-AI resources this skill set synthesizes. Read the source when you lean on a
skill; credit it. Our `skills/` are our own actionable distillation, not copies.

## DESIGN.md methodology & catalogs
- **awesome-design-md** — https://github.com/VoltAgent/awesome-design-md
  A curated collection of `DESIGN.md` files extracted from real, developer-focused websites (Stripe,
  Linear, Vercel, Raycast, and dozens more). Drop one in a project and an agent builds UI consistent
  with that design language. The concept (`DESIGN.md`) originates with Google Stitch.
- **getdesign.md** — https://getdesign.md/
  A catalog of 550+ analyzed design systems, plus a service to generate a custom `DESIGN.md` for any
  site — colors, type, spacing, components, and the reasoning behind them, formatted for AI agents.
  → feeds [`skills/01-design-md.md`](skills/01-design-md.md).

## Taste / anti-slop frameworks
- **Taste Skill** — https://www.tasteskill.dev/
  An open-source framework that keeps agents from shipping generic frontends: brief inference,
  design-system mapping, dark-mode-by-default, audit-first redesigns, and a pre-flight checklist.
  "Less slop, designs pop." → feeds [`skills/02-taste.md`](skills/02-taste.md).
- **Impeccable** — https://impeccable.style/
  A shared design vocabulary + quality gates for AI UI. Commands like `/polish`, `/typeset`,
  `/distill`, `/audit`, `/detect`, and a detector for ~59 categories of "AI tells" (italic serif,
  glassmorphism, nested cards, AI-beige palettes, pulsing animations, vague CTAs …).
  → feeds [`skills/02-taste.md`](skills/02-taste.md) and [`skills/03-anti-slop.md`](skills/03-anti-slop.md).

## Motion
- **Emil Kowalski — Skill** — https://emilkowal.ski/skill
  Animation and interaction craft: find the few places motion helps (and what *not* to animate),
  choose the right curve/duration/property, build and compare variants live, and audit existing
  motion. Apple's fluid-motion principles adapted for the web.
  → feeds [`skills/04-motion.md`](skills/04-motion.md).

## Testing
- **Playwright** — https://playwright.dev
  Browser automation we use to render, screenshot, and assert that the built page matches the
  design at mobile and desktop widths. → feeds [`skills/05-testing-playwright.md`](skills/05-testing-playwright.md).

## taste-skill (vendored, 2026-09-01)
Leonxlnx/taste-skill is vendored at `vendor/taste-skill/` (skills + attribution;
heavy example binaries omitted). Use `skills/brutalist-skill/SKILL.md` for the
Industrial Brutalism / Tactical Telemetry system driving the 0xb0rn3 portfolio:
dark substrate `#0A0A0A`, ONE accent, monospace telemetry, 0 border-radius,
razor `grid; gap:1px` dividers, ASCII framing, scanlines + grain, macro clamp()
headers with tight negative tracking. Bennie's site is exempt (its own identity).

## ui-skills.com (2026-09-21)
Design-engineering skills catalog (CLI + MCP + contributor library). Source for
`skills/08-craft.md`: aspect-ratio to prevent layout shift, match nested border
radius, 44px touch targets, text-balance/text-pretty, tabular-nums for data,
Disney's 12 principles applied restrained, press-scale feedback, focus-visible.
The craft layer under the taste and motion skills.
