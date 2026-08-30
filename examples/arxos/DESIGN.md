# DESIGN.md — ArxOS (all products)

The single design system for **every ArxOS surface**: the website **and** every native program
(the arxctl Control Center, and every GUI we ship). One look everywhere — same palette, type,
spacing, motion, and component language — so the whole OS reads as one product. Any program's UI is
built against this file; if a value is not a token here, it does not ship.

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

## Native programs (arxctl and every GUI)
Native apps use the SAME identity, tuned for an application window rather than a marketing page:

```css
:root {                     /* dark GREY base (not pure black) for app chrome */
  --bg:        #191a1f;
  --bg-2:      #1e1f25;
  --fg:        #ffffff;
  --muted:     rgba(255,255,255,.70);
  --dim:       rgba(255,255,255,.44);
  --glass:     linear-gradient(158deg,rgba(255,255,255,.075),rgba(255,255,255,.022) 60%,rgba(255,255,255,.01));
  --glass-hi:  inset 0 1px 0 rgba(255,255,255,.11);   /* top-edge highlight = reads as glass */
  --glass-br:  rgba(255,255,255,.14);
  --accent:    #e8702a;  --accent-hi: #ff8a44;         /* same ArxOS gold */
  --ok:#4ec37a; --bad:#e5544b; --r:16px;
}
```
- **Aurora ground**: layered radial glows (gold top-right, indigo bottom-left) over the grey base +
  a faint grain. Never a flat black void.
- **Glass cards**: the glass look comes from the gradient fill + `--glass-hi` top highlight + a real
  border + depth shadow, so it reads as glass **even when `backdrop-filter` is unavailable** (e.g. a
  VM's software renderer). Do not rely on blur alone.
- **Layout**: a left command-deck sidebar (nav) + a stage of panels; Playfair-italic panel titles,
  Inter body, JetBrains Mono for data/values.
- **Components**: primary = gold gradient button; secondary = glass button; live values in mono;
  status dots (green ok / amber busy / grey off). Same radii, spacing, and motion tokens as the web.
- **Reference implementation**: `arxctl` (Rust + Tauri) — its `ui/style.css` is the built form of
  this section. New GUIs match it.

## Test
Run the Playwright checks against the built site: no horizontal overflow at 390/1440, the gallery
lightbox works on mobile + desktop, hero CTA reachable, reduced-motion honored, console clean. For a
native (Tauri) UI, render it in the real app window and screenshot each panel (see arxctl's
VM screenshot workflow).
