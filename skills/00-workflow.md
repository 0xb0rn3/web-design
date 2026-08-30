# 00 · Workflow

The order of operations for any web-design task. Do not skip phases; each feeds the next.

## 1. Brief inference
Before choosing anything visual, answer (from the request, the repo, the brand):
- **Who** is this for, in **what industry**, at what level of polish?
- **What is the page's job** — persuade (landing), operate (app/dashboard), or read (docs/content)?
- **Mood**: precise/technical, warm/human, editorial, playful, luxury, brutal? Pick one and commit.
- **Motion depth**: still, restrained, or expressive?
- **Constraints**: existing brand, framework, dark-mode requirement, performance budget, accessibility.

Write these down as one short paragraph. They justify every later decision.

## 2. Design system
Decide the system, do not default blindly:
- Existing product → **inherit** its system (tokens, components). Modernize by audit, not rewrite.
- New → choose a base intentionally (shadcn/Tailwind, Radix, native CSS, or a named system) that
  fits the mood and the team. Fewer, better primitives beat a big kit used shallowly.

## 3. DESIGN.md
Author or update `DESIGN.md` (see [01](01-design-md.md)). This is the contract: color, type,
spacing scale, radii, elevation, motion, and component rules — plus the *reasoning*. Everything
built after this references its tokens. No ad-hoc values.

## 4. Build
Implement against the tokens. Establish structure and hierarchy first (layout, type scale,
spacing rhythm), then color, then the few accents. Responsive from the first pass, not bolted on.

## 5. Anti-slop audit
Run [03](03-anti-slop.md). Remove the AI tells. If an element exists to look "designed" rather
than to do a job, cut it. Tighten copy: specific headlines and CTAs, never vague filler.

## 6. Motion pass
Apply [04](04-motion.md): animate only what benefits, with the right curve/duration/property.
Respect `prefers-reduced-motion`.

## 7. Prove it
Run [05](05-testing-playwright.md): render in a real browser, mobile + desktop, capture screenshots,
assert no horizontal overflow, check contrast and the key interactions. A static code read is not
proof — observe the actual output, fix what you see, re-run.

## Definition of done
Renders correctly in-browser at both widths · matches `DESIGN.md` tokens · passes the anti-slop
audit · motion is intentional and reduced-motion-safe · Playwright checks green.
