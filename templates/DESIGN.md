# DESIGN.md — <project name>

The design system for this project. Every color, size, radius, and motion value in the UI comes
from a token here. Agents read this before building any UI. (See the web-design skill set.)

## Foundations
<one paragraph: the mood and why — from the brief. What is this product, who for, what feeling.
This is the part that stops the output being generic.>

- **Page job(s):** persuade | operate | read
- **Voice:** <e.g. precise, technical, confident, human>

## Color
Define the FULL light palette on `:root`; redefine only what changes for dark. Every role is a
token; no raw hex in components. All text/background pairs meet WCAG AA in BOTH themes.

```css
:root {
  --bg:        #ffffff;
  --surface:   #f6f7f9;
  --text:      #0e0f13;
  --muted:     #5b6270;
  --border:    rgba(0,0,0,.10);
  --accent:    #____;   /* brand emphasis + action only */
  --accent-hi: #____;
  --ok:        #____;
  --warn:      #____;
  --bad:       #____;
}
:root[data-theme="dark"], :root:not([data-theme="light"]) { /* @media prefers-color-scheme: dark */
  --bg:        #0b0b10;
  --surface:   #14151b;
  --text:      #f4f5f7;
  --muted:     rgba(255,255,255,.62);
  --border:    rgba(255,255,255,.12);
  /* re-tune accent/surface for dark, don't just invert */
}
```

## Type
- **Display:** <font stack> — headings only.
- **Body:** <font stack>.
- **Mono:** <font stack> — data, code.
- **Scale** (ratio ~1.2–1.25): `--fs-xs .8rem` · `--fs-sm .9rem` · `--fs-base 1rem` · `--fs-lg 1.25rem`
  · `--fs-xl 1.6rem` · `--fs-2xl 2.1rem` · `--fs-3xl 2.75rem`.
- **Weights:** body 400/500, display 600/700. **Line-height:** 1.5 body, 1.1–1.2 display.

## Spacing
4px base: `--space-1 4` · `2 8` · `3 12` · `4 16` · `6 24` · `8 32` · `12 48` · `16 64`. Layout
rhythm uses only these.

## Radii & elevation
`--radius-sm 8` · `--radius-md 12` · `--radius-lg 16`. One shadow language:
`--shadow-1 0 1px 2px rgba(0,0,0,.06)` · `--shadow-2 0 8px 24px rgba(0,0,0,.12)`. No shadow soup.

## Motion
`--dur-fast 140ms` · `--dur 220ms` · `--dur-slow 320ms`. Easing: `--ease-out cubic-bezier(.2,.7,.2,1)`
(enter/respond) · `--ease-in cubic-bezier(.4,0,1,1)` (leave). Animate transform+opacity only.
Respect reduced-motion.

## Components (the ones that matter)
- **Button** — sizes, primary/secondary/ghost, hover/focus-visible/active/disabled states.
- **Input** — label, help, error; focus ring from `--accent`.
- **Card** — padding `--space-5`, `--radius-md`, `--shadow-1`; never nest cards.
- **Nav** — <rules>.

## Mobile app surfaces (when applicable)

This section applies when the product has native iOS / Android screens or an installed cross-platform app. Follow [13 · Mobile app UI design](../skills/13-mobile-app-ui.md).

- **Platforms / implementation:** <iOS, Android, shared framework, native UI layers>.
- **Window classes:** <compact phone, large phone, tablet, landscape, split-screen / foldable where supported>.
- **Navigation model:** <top-level destinations, local tabs, back behavior, app-bar behavior>.
- **System geometry:** <edge-to-edge policy, status bar, safe areas, display cutouts, system gesture / navigation areas; specify who owns each inset>.
- **Touch targets:** Android target <dp>; iOS target <pt>; include spacing and actual hit-area rules. Follow platform guidance rather than reusing CSS pixel values.
- **Text scaling:** <Dynamic Type / Android font scaling behavior, large text reflow, numeric type rules>.
- **Keyboard / IME:** <resize / pan policy, focused-field visibility, validation and dismissal behavior>.
- **Theme:** <light / dark / system appearance behavior and status-bar icon contrast>.
- **Core flows and states:** <primary task flows plus initial, loading, empty, offline, permission, error, success and destructive states>.
- **Platform component boundaries:** <which controls are native and which are intentionally shared>.

Record both the shared product tokens and any justified platform-specific differences. Do not force iOS and Android to look or behave identically where users expect native conventions.

## Don'ts (project-specific)
<list any tells to avoid for this brand — e.g. no glassmorphism, no italic-serif headings.>
