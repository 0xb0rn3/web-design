import { test, expect } from '@playwright/test';

// Baseline design checks — the things that catch slop and breakage. Extend per project; the point
// is to OBSERVE the rendered page (screenshots below) and assert what matters, not to read code.
// Adjust the selectors (data-testid="primary-cta") to your page.

test('loads without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(errors, `console errors:\n${errors.join('\n')}`).toHaveLength(0);
});

test('no horizontal overflow', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(() => {
    const el = document.scrollingElement!;
    return el.scrollWidth - el.clientWidth;
  });
  expect(overflow, 'page scrolls horizontally').toBeLessThanOrEqual(1);
});

test('primary action is reachable and focusable', async ({ page }) => {
  await page.goto('/');
  const cta = page.locator('[data-testid="primary-cta"], a[role="button"], button').first();
  await expect(cta).toBeVisible();
  await cta.focus();
  // a visible focus ring: outline or box-shadow must be present when focused
  const ring = await cta.evaluate((n) => {
    const s = getComputedStyle(n);
    return s.outlineStyle !== 'none' || s.boxShadow !== 'none';
  });
  expect(ring, 'primary action has no visible focus ring').toBeTruthy();
});

test('respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  // no element should be running a long/looping animation under reduced motion
  const longAnim = await page.evaluate(() =>
    [...document.querySelectorAll('*')].some((el) => {
      const a = getComputedStyle(el).animationName;
      const d = parseFloat(getComputedStyle(el).animationDuration) || 0;
      return a !== 'none' && d > 0.3;
    }),
  );
  expect(longAnim, 'long/looping animation still runs under reduced motion').toBeFalsy();
});

// Visual review + regression baseline. First run writes the snapshot; review it by eye, then it
// guards against future layout/color regressions. Update deliberately with --update-snapshots.
test('visual snapshot', async ({ page }, testInfo) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveScreenshot(`home-${testInfo.project.name}.png`, {
    fullPage: true,
    maxDiffPixelRatio: 0.02,
  });
});
