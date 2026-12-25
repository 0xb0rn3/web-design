# 01 · DESIGN.md & tokens

`DESIGN.md` is a plain-Markdown design system an AI agent reads to generate consistent UI (the
concept comes from Google Stitch; see [resources](../resources.md)). It sits in the project root
next to `AGENTS.md`:

| File | Who reads it | Defines |
|------|-------------|---------|
| `AGENTS.md` | coding agents | how to build the project |
| `DESIGN.md` | design agents | how it should look and feel |

Copy [`templates/DESIGN.md`](../templates/DESIGN.md) into the project and fill it in. It is the
single source of truth: nothing in the UI uses a value that is not a token here.

## What a good DESIGN.md contains

- **Foundations / reasoning** — one paragraph on the mood and why (from the brief). This is what
  stops the output being generic.
- **Color** — a small, named palette as tokens (background, surface, text, muted, border, accent,
  states). Define the **full light palette** on `:root`; redefine only what changes for dark. Give
  every role a token; never a raw hex in a component.
- **Type** — the font stacks (display, body, mono), a modular scale (e.g. 1.2–1.25 ratio), weights,
  line-heights, tracking. State which face is display vs body.
- **Spacing** — one scale (e.g. 4px base: 4/8/12/16/24/32/48/64). Layout rhythm comes from it.
- **Radii & elevation** — a few radius steps and a restrained shadow set. Pick one shadow language.
- **Motion** — default durations and easing curves as tokens (see [04](04-motion.md)).
- **Components** — the rules for the handful that matter (button, input, card, nav): sizing,
  states, do/don't. Enough that two agents build them the same way.
- **Mobile app surfaces (when present)** — supported platforms and window classes, safe-area / inset ownership, navigation model, platform-specific touch target units, text scaling, keyboard behavior, state coverage and native component boundaries. See [13 · Mobile app UI design](13-mobile-app-ui.md).

## Rules

1. **Tokens, not values.** Components reference `var(--accent)`, `--space-4`, `--radius-md`, never
   `#e8702a`, `18px`. One place to change the whole system.
2. **Restraint.** Fewer tokens, used consistently, read as "designed." A big token soup does not.
3. **Contrast parity.** Every text/background pair meets WCAG AA in **both** themes. Verify, don't
   assume — a color that passes in light often fails in dark.
4. **Justify the accent.** One or two accent roles, tied to the brand. Accent is for emphasis and
   action, not decoration.
5. **Respect platform units.** For native screens, define dp / pt / sp and system-inset behavior explicitly. Do not treat CSS px, dp and points as interchangeable; document platform-specific measurements beside the shared design tokens.

## Reuse real systems
For inspiration or a fast start, real, analyzed `DESIGN.md` files exist for hundreds of brands
(Stripe, Linear, Vercel, Raycast, …) — see [resources](../resources.md). Read one to learn the
shape, then write your own for the product; do not ship someone else's brand as your own.
