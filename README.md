# web-design

The canonical **product UI design skill set** for our sites, web UI and mobile app UI work. Every agent (Claude Code, Cursor, v0 and our own) reads this repo before designing or building a page or app screen, so the result is specific to the product rather than an interchangeable template.

This private reference contains plain-Markdown skills, a DESIGN.md methodology, a credited synthesis of public design and craft resources, and a Playwright harness to test what actually shipped.

## How an agent uses this repo

1. Read AGENTS.md — the contract for every design and web-UI task.
2. Follow skills/00-workflow.md, selecting the relevant skill for each phase.
3. For an owner with multiple sites or products, read skills/14-multi-brand-identity-discovery.md and run the brand interview before committing visual directions.
4. Write or update the project's DESIGN.md from templates/DESIGN.md. It is the source of truth for visual tokens and reasoning.
5. For substantial design work, create a visual thesis and explore distinct directions with 10 · Art direction.
6. Before shipping, review 03 · Anti-slop, 05 · Playwright, and the relevant 06 · Compliance checks.
7. Use 11 · Detector guidance only when it adds useful evidence. It is a tool guide, not a requirement to install or run every scanner.

## The skills

| # | Skill | Use it for |
|---|---|---|
| 00 | Workflow | End-to-end order of operations |
| 01 | DESIGN.md & tokens | The visual system agents implement |
| 02 | Taste & brief inference | Product, audience and context before styling |
| 03 | Anti-slop audit | Detecting generic defaults and incomplete output |
| 04 | Motion & interaction | Meaningful animation and interaction |
| 05 | Playwright testing | Responsive browser proof and regression checks |
| 06 | Compliance | Legal, SEO, privacy, performance and accessibility |
| 07 | House rules | Owner's master engineering directive |
| 08 | Craft | Layout, type, interaction and implementation details |
| 09 | App hardening | Security for accounts, data and money, when applicable |
| 10 | Art direction & originality | Distinctive product-specific visual language |
| 11 | Visual AI-tell detection | Current scanners, evidence quality, privacy and false positives |
| 12 | High-craft micro-interactions | Ten optional spring-driven interaction patterns, implementation guidance and fallbacks |
| 13 | Mobile app UI design | Native and cross-platform app hierarchy, navigation, platform geometry, touch, accessibility and device verification |
| 14 | Multi-brand identity discovery | Owner interview, independent brand territories and anti-template governance across multiple sites |

## Repository structure

    AGENTS.md                  agent contract (read first)
    skills/                    numbered design and engineering skills (00–14)
    skills/13-mobile-app-ui.md mobile app UI design and device verification
    skills/14-multi-brand-identity-discovery.md multi-site brand interview and identity separation
    templates/DESIGN.md        starter design-system document
    resources.md               credited source catalogue
    examples/arxos/            worked application of the system
    playwright.config.ts       browser-test configuration
    tests/                     design checks
    vendor/taste-skill/        attributed upstream reference

## Principles

- Design quality is not authorship detection. No heuristic can prove who made a page.
- An isolated font, color, gradient, card or shadow is not automatically a tell. Repetition without product reasoning matters.
- The catalog evolves. Retire weak or stale signals; do not expand a permanent ban list.
- Keep product evidence, licensing, privacy and accessibility intact while refining style.
- Share accessibility, performance and engineering standards across sites; do not force unrelated brands into one visual template.

Maintained under **Stingray Labs**. Add skills as actionable Markdown and credit external material. Do not vendor a third-party skill bundle without reviewing its license and scope.
