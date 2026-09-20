# 07 · House rules (0xb0rn3)

The owner's standing rules for every site. These are **binding defaults**. `DESIGN.md` still governs
tokens; where a token and a rule here disagree, see "Known conflicts" at the bottom and resolve it
with the owner before shipping. Nothing here is a suggestion.

Two goals drive the list: the site must not read as vibe-coded, and it must not expose the owner to
legal or security risk.

---

## The 3-step workflow

Run these in order. Do not skip a step.

### Step 1 · Imperfection polish
Audit the current UI for AI slop before writing anything new. Name the specific defects:
inconsistent spacing, weak typographic hierarchy, low contrast, broken alignment, redundant markup
and dead CSS. Then refactor for visual hierarchy, whitespace and readability. Cut anything present
to look "designed" rather than to do a job. See [`03-anti-slop.md`](03-anti-slop.md).

### Step 2 · Component library
Do not hand-roll UI that a vetted component already solves. Pull from the 21st.dev MCP component
set, prioritising accessible, modern patterns, then restyle to the project's `DESIGN.md` tokens and
stack. A pulled component that keeps its own palette, radii or motion has not been integrated.

### Step 3 · Design-system checklist
Apply the Vercel Web Interface Guidelines as the final gate: WCAG AA, responsive layout,
performance, semantic HTML. Call out every violation explicitly, then fix it. A silent pass is not
a pass; state what was checked.

---

## Banned (do not ship)

Visual and structural tells:

- harsh gradients; rainbow or multi-hue coloring; neon colors; basic pastel colors
- purple-and-black as the scheme; pure white backgrounds
- drop shadows; liquid glass; soft corner radius
- radial orbs; dot grids; colored left stripe on cards
- bento grids; three feature cards in a row; three pricing tiers
- lucide icons; sparkle icons; animated arrows; emojis in UI
- terminal-window mockups as decoration
- hover animations

Content and trust tells:

- fake testimonials; fake or unsupported reviews; unsupported claims
- checkmark bullet lists
- no real product demo (ship an actual demo, not a mock)
- em dashes anywhere in copy
- the "it's not X, it's Y" construction

Typography:

- Inter, Geist, Space Grotesk

Missing-page failures (these count as bans because shipping without them is the violation):

- no terms of service; no privacy policy; no skeleton loaders

---

## Required: SEO and technical baseline

Ship: meta titles; meta descriptions; alt text on every image; Core Web Vitals work; `sitemap.xml`;
`og:image`; corrected header hierarchy with exactly one `h1` per page; clean URL slugs; internal
links; canonical tags; enforced HTTPS; compressed images; schema markup; Search Console verified;
`robots.txt`; mobile responsiveness; colour-contrast check; a backlink strategy.

Never ship: `noindex` tags on pages meant to rank; broken links.

## Required: legal and privacy

Refund policy; privacy policy; terms and conditions; cookies policy; cookie consent; form consent;
real business details; only necessary data collected; tracking reviewed; third-party embeds
reviewed; image copyright cleared; local laws checked. Remove fake reviews and unsupported claims.

## Required: accessibility

WCAG AA contrast; keyboard-friendly forms; clear button labels (a label must say what the button
does); semantic HTML; alt text. Accessibility defects are bugs, not polish.

## Required: performance

Front end: compress images; lazy loading; code splitting into chunks; minify JS and CSS; defer
non-critical scripts; debounce input handlers; skeleton loaders; a CDN; a Lighthouse audit.

Back end and data: cache API responses; server-side caching; cache expensive queries; index the
database; database connection pooling; paginate large lists; compress API payloads; a load balancer.

Never ship: N+1 database queries; unnecessary re-renders; unused dependencies.

---

## Known conflicts with the current ArxOS DESIGN.md

These rules contradict tokens ArxOS already ships. Do not resolve them silently in either
direction; the owner decides, and `DESIGN.md` is then updated to match.

1. **Inter is banned here but is the ArxOS body font** (`DESIGN.md`: "Body: Inter, system-ui").
   Either ArxOS moves off Inter or Inter is exempted for ArxOS.
2. **Soft corner radius is banned but ArxOS defines `--radius-md 16` / `--radius-sm 11`.**
3. **Drop shadows and liquid glass are banned but the ArxOS glass card is built from a gradient
   fill, a top-edge highlight, a border and a depth shadow**, and that construction exists on
   purpose so it still reads as glass where `backdrop-filter` is unavailable.
4. **Bento grids are banned but the ArxOS site currently uses one** (see the project brief).
5. **Terminal-window decoration is banned**, which needs a judgement call for a security OS where a
   terminal is the actual product surface rather than ornament. A real demo of the real terminal is
   not the tell the rule targets; a decorative fake one is.

Until each is decided, treat the ArxOS surfaces as frozen on these five points and apply every
other rule in this file normally.
