# DESIGN.md — ArxOS website

A worked example: the ArxOS site's design system, written the way this skill set prescribes. This
is the first site we apply the web-design skills to.

## Foundations
ArxOS is a performance-and-security Arch-based OS by Stingray Labs. The site must read **precise,
confident, and a little cinematic** — a serious tool, not a toy. Industrial-obsidian surfaces, one
warm gold accent, editorial display type. Page job: **persuade** (what ArxOS is, who it's for, why
over other distros, the prepacked feature set).

- **Voice:** direct, technical, human. No em-dashes in copy. Specific over generic.

## Color
```css
:root {                     /* the site commits to a dark, near-black ground */
  --bg:        #0a0a0c;
  --bg-2:      #0d0d10;
  --surface:   rgba(255,255,255,.045);
  --text:      #ffffff;
  --muted:     rgba(255,255,255,.68);
  --dim:       rgba(255,255,255,.42);
  --border:    rgba(255,255,255,.10);
  --accent:    #e8702a;     /* ArxOS gold — emphasis + action only */
  --accent-hi: #ff8340;
}
```
Gold is the ONLY accent. It is for emphasis and action, never decoration. Contrast: white/gold on
near-black both clear AA.

## Type
- **Display:** 'Playfair Display', serif — *italic* for hero/section titles (this is a deliberate
  brand choice, the one place the anti-slop "no italic serif" rule is intentionally overridden).
- **Body:** Inter, system-ui, sans-serif.
- **Mono:** 'JetBrains Mono', ui-monospace — data, terminal, version strings.
- Scale ~1.25; display 400 italic, body 400/500/600.

## Spacing / radii / elevation
4px base scale. `--radius-md 16`, `--radius-sm 11`. Restrained shadow; glow is the gold aurora, used
sparingly behind heroes.

## Motion
Scroll-driven, restrained, 60fps. Cursor-tracking 3D core, magnetic nav, proximity spotlights (from
the site's motion language) — but every motion earns its place and respects `prefers-reduced-motion`.
Durations 140–320ms, transform+opacity, ease-out.

## Don'ts (ArxOS)
- No blue/emerald accents (keep the gold identity).
- No generic three-up feature grid with lucide icons.
- Never surface the upstream base distro name anywhere user-facing.
- Keep the italic-serif to display type only; body stays sans.

## Test
Run the Playwright checks against the built site: no horizontal overflow at 390/1440, the gallery
lightbox works on mobile + desktop, hero CTA reachable, reduced-motion honored, console clean.
