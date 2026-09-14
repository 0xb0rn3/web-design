# web-design

The canonical **web design skill set** for all of our sites and web UI work. Every agent
(Claude Code, Cursor, v0, and our own) reads this repo before designing or building any web
page, so our output looks intentional and consistent, never templated "AI slop."

It is a private reference: skills as plain Markdown (the format LLMs read best), a `DESIGN.md`
methodology, a synthesis of the best public design-for-AI resources (linked + credited in
[`resources.md`](resources.md)), and a Playwright harness to test that what shipped matches
the design.

> Start point: we apply this to the **ArxOS website** first ([`examples/arxos`](examples/arxos)),
> then everything else.

## How an agent uses this repo

1. Read [`AGENTS.md`](AGENTS.md) — the one-page contract for any web-design task.
2. Work the workflow in [`skills/00-workflow.md`](skills/00-workflow.md), pulling the specific
   skill for the phase you are in.
3. Author or update the project's `DESIGN.md` from [`templates/DESIGN.md`](templates/DESIGN.md)
   — the single source of truth for tokens, type, color, spacing, motion, and components.
4. Before shipping, run the anti-slop audit ([`skills/03-anti-slop.md`](skills/03-anti-slop.md)),
   the Playwright checks ([`skills/05-testing-playwright.md`](skills/05-testing-playwright.md)), and the
   compliance baseline ([`skills/06-compliance.md`](skills/06-compliance.md)) for anything published.

## The skills

| # | Skill | Use it for |
|---|-------|-----------|
| 00 | [Workflow](skills/00-workflow.md) | The end-to-end order of operations for any web design task |
| 01 | [DESIGN.md & tokens](skills/01-design-md.md) | Establishing the design system agents read |
| 02 | [Taste & brief inference](skills/02-taste.md) | Reading context so the design fits the product, not a template |
| 03 | [Anti-slop audit](skills/03-anti-slop.md) | The AI "tells" to detect and remove before shipping |
| 04 | [Motion & interaction](skills/04-motion.md) | Deciding what to animate, and how, so motion feels intentional |
| 05 | [Testing with Playwright](skills/05-testing-playwright.md) | Proving the built page matches the design, responsively |
| 06 | [Compliance](skills/06-compliance.md) | Legal, SEO, performance & accessibility baseline every published site carries |

## Layout

```
AGENTS.md                  the agent contract (read first)
skills/                    the design skills (00–05)
templates/DESIGN.md        starter design-system doc to copy into a project
resources.md               the source resources, linked + credited
examples/arxos/            applying the skill set to the ArxOS site
playwright.config.ts       Playwright config for the visual/interaction tests
tests/                     the checks
```

Maintained under **Stingray Labs**. Contributions: add a skill file, keep it Markdown, keep it
actionable (rules an agent can follow), and credit any external source.
