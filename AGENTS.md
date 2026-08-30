# AGENTS.md — the web-design contract

**Any agent doing web design or building web UI reads this first, every time.** It is short on
purpose. The detail lives in [`skills/`](skills/).

## The rule

> Design for **this** product. Infer the brief, commit to a design system, build against
> `DESIGN.md`, then audit out the AI tells and prove it in the browser.

## One design system for every surface

A product's `DESIGN.md` governs **all** of its surfaces — the website **and** every native program
(desktop apps, GUIs, tools). One palette, type, spacing, motion, and component language everywhere,
so the whole product reads as one thing. For ArxOS that single system is
[`examples/arxos/DESIGN.md`](examples/arxos/DESIGN.md): the site and the arxctl Control Center (and
every future GUI) build against it. When you build or change any program's UI, conform it to that
file; if a value is not a token there, it does not ship.

## Non-negotiables

1. **One source of truth.** The project has a `DESIGN.md` (copy [`templates/DESIGN.md`](templates/DESIGN.md)).
   Read it before writing a line of UI; if it does not exist, create it first. Every color,
   size, radius, and motion value comes from its tokens — never hardcode ad-hoc values.
2. **Infer before you build.** Industry, audience, mood, and the page's job (persuade / operate /
   read) change every decision. See [`skills/02-taste.md`](skills/02-taste.md).
3. **Dual-mode by default.** Light and dark both first-class, with contrast and hierarchy parity.
4. **No slop.** Run the [anti-slop audit](skills/03-anti-slop.md) before shipping. If a detail is
   there to look "designed" rather than to do a job, cut it.
5. **Motion is earned.** Animate only what benefits from it, with the right curve and duration.
   See [`skills/04-motion.md`](skills/04-motion.md).
6. **Prove it.** No web-design task is done until it renders correctly in a real browser at
   mobile + desktop widths and the Playwright checks pass. See
   [`skills/05-testing-playwright.md`](skills/05-testing-playwright.md). A static read of the code
   is not proof.

## The loop (from skills/00-workflow.md)

```
brief → design system → DESIGN.md → build → anti-slop audit → Playwright test → ship
                 ▲                                    │
                 └──────────── revise ◀───────────────┘
```

## Respect an existing design

When a site already has a look, **inherit** its tokens, components, and conventions. Modernize
deliberately (audit what works, keep it), never overwrite wholesale.

## Credit

The skills synthesize public resources ([`resources.md`](resources.md)). Follow their spirit;
link them when you lean on one.
