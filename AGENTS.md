# AGENTS.md — the web-design contract

**Any agent doing web design, mobile app UI or building a program interface reads this first, every time.** It is short on purpose. The detail lives in skills/.

## The rule

> Design for **this** product. Infer the brief, commit to a visual thesis and design system, build against DESIGN.md, then audit for unexamined defaults and prove the result in the browser.

## Multiple sites, multiple identities

When an owner has more than one product or site, read [14 · Multi-brand identity discovery](skills/14-multi-brand-identity-discovery.md) before redesigning. Interview the owner, audit each live site and create independent visual theses. Share accessibility, responsive, performance, privacy, content and testing standards—not a universal palette, hero, card recipe, type pairing, navigation or motion system. Do not treat one site's approved design as the template for its siblings. Capture each brand's explicit "must never feel like" exclusions and enforce them across copy, imagery, composition, effects and motion. Exclusions stay brand-specific unless the owner explicitly makes them portfolio-wide.

## One design system for every surface

A product's DESIGN.md governs **all** of its surfaces — the website and every native program (desktop apps, GUIs, tools). One palette, type, spacing, motion and component language everywhere, so the whole product reads as one thing. For ArxOS that single system is examples/arxos/DESIGN.md. When you build or change any program's UI, conform to that file; if a value is not a token there, it does not ship.

## Mobile app UI

For native iOS, Android or cross-platform app screens, read [13 · Mobile app UI design](skills/13-mobile-app-ui.md) before changing the interface. Treat Dribbble and other galleries as reference research, not production specifications; preserve the product's existing identity, follow platform safe-area / system-bar / keyboard conventions, and verify touch, accessibility and real device states.

## Non-negotiables

1. **One source of truth.** The project has a DESIGN.md (copy templates/DESIGN.md). Read it before writing UI; if it does not exist, create it first. Every color, size, radius and motion value comes from its tokens.
2. **Infer before you build.** Industry, audience, environment and page purpose change every decision. See 02 · Taste.
3. **Choose an original direction.** For significant work, write a product-specific visual thesis, study purposeful references and explore distinct compositions before committing. Do not replace the purple template with a cream-serif or minimalist template. See 10 · Art direction.
4. **Dual-mode by default where appropriate.** Light and dark both first-class when the product requires both, with contrast and hierarchy parity.
5. **No unexamined defaults.** Run the anti-slop audit. A font, color or component is not automatically wrong; repeated, unexplained template patterns are. Preserve deliberate identity.
6. **Motion is earned.** Animate only what benefits, with the right curve and duration. See 04 · Motion.
7. **Prove it.** No web-design task is done until it renders correctly in a real browser at mobile, tablet and desktop widths and Playwright checks pass. Inspect screenshots. See 05 · Testing.
8. **Ship it safe and findable.** Apply the relevant legal, SEO, performance and accessibility baseline. Use honest copy, real evidence and data minimization. Never claim a service is configured or compliant without evidence. See 06 · Compliance.
9. **The master directive is the source of truth.** 07 · House rules is the owner's binding directive and outranks every other file. Classify recommendations against the real architecture before acting. Security, correctness, accessibility and privacy outrank visual preference.
10. **Ship the craft, not just the layout.** 08 · Craft covers layout stability, nested radius, 44px targets, readable wrapping, tabular numbers, focus-visible and press feedback. Prove it in the browser.
11. **Harden what handles accounts, data or money.** 09 · App hardening is conditional. Do not add backend infrastructure to a static site just to satisfy a checklist.
12. **Use detectors as evidence, never as judges.** 11 · Visual AI-tell detection distinguishes browser scans, source scans, remote crawlers and subjective review. Record tool / rule-set versions, respect privacy, inspect false positives and never report a heuristic match as proof of AI authorship. Do not chase a score by replacing one cliché with another.
13. **Owner-defined exclusions are binding.** Record explicit style, tone, imagery and interaction patterns the owner rejects; test the finished UI against them. Do not make unsupported AI claims or use hype language/effects to disguise missing product evidence. Keep product-specific exclusions in that product's brief and DESIGN.md; do not impose one brand's preferences on another. See 03 and 14.

## The loop

    brief → visual thesis → references → DESIGN.md → build → anti-slop / craft → browser proof
                   ▲                                                    │
                   └──────────────── revise ◀──────────────────────────┘

## Respect an existing design

When a site already has a look, **inherit** its tokens, components and conventions. Modernize deliberately: audit what works, keep it, and improve actual problems. Do not overwrite the identity wholesale.

## Credit

The skills synthesize public resources documented in resources.md. Follow their spirit; link them when you lean on one.
