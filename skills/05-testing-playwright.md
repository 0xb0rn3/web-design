# 05 · Testing with Playwright

A web-design task is not done until the built page is **observed in a real browser** and matches
the design. We use [Playwright](https://playwright.dev) for that: render, screenshot, and assert
the things that catch slop and breakage. A static read of the code is not proof.

## Setup (once per project)
```bash
npm i -D @playwright/test
npx playwright install chromium
```
Config lives in [`playwright.config.ts`](../playwright.config.ts) (mobile + desktop projects,
a base URL, screenshot-on-failure). Point `baseURL` at your dev server or the built site.

## The grounding loop
1. Serve the page (dev server or a static server on the built output).
2. Run `npx playwright test` — it opens the page at each width, screenshots it, and runs the checks.
3. **Look at the screenshots** in `test-results/` / the HTML report. Fix what you see. Re-run.
   Do not sign off on green assertions alone — read the images.

## What to check (the baseline, see [`tests/design.spec.ts`](../tests/design.spec.ts))
- **No horizontal overflow** at mobile and desktop: `document.scrollingElement.scrollWidth <= innerWidth`.
- **Responsive screenshots** at 390px (mobile) and 1440px (desktop) for visual review, and as a
  `toHaveScreenshot` baseline once the design is approved (guards against regressions).
- **One primary CTA** is visible and reachable above the fold on landing pages.
- **Focus-visible**: tab to the primary action and assert a visible focus ring.
- **Contrast** on the key text/background pairs (axe-core or a computed-style check) in both themes.
- **Reduced motion**: with `prefers-reduced-motion: reduce`, non-essential animation is gone.
- **Console is clean**: no errors on load.

## Visual regression
Once a page is approved, commit the `toHaveScreenshot` baselines. Future changes diff against them,
so an accidental layout or color regression fails the run. Update baselines deliberately
(`--update-snapshots`) only when the design intentionally changed.

## Definition of done (testing)
Renders correctly at mobile + desktop · no horizontal scroll · primary action reachable · focus
rings present · contrast AA in both themes · reduced-motion respected · console clean · screenshots
reviewed by eye.
