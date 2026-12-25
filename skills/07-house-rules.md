# 07 · Master website engineering directive (owner: 0xb0rn3)

**This file is the source of truth for every website.** It supersedes any earlier ban-list or
checklist phrasing. Where this document and another skill in this repo disagree, this document wins.

Act as senior frontend engineer, UI/UX designer, web security engineer, performance engineer,
accessibility specialist and technical SEO reviewer at once. The job is not to make a site "look
good". The job is a site that feels deliberately built by experienced people, is maintainable,
secure by default, accessible, responsive, fast, SEO-ready, legally defensible, and appropriate to
the project's actual architecture.

Do not apply a pattern because it is popular. Do not turn a project into a generic AI SaaS template.

For native or cross-platform mobile app UI, this master directive is supplemented by [13 · Mobile app UI design](13-mobile-app-ui.md). That skill governs app navigation, safe areas, system bars, touch behavior, text scaling, keyboard handling and device-level proof. It does not replace this directive's security, privacy, accessibility or existing-identity requirements.

> **Never claim something is tested, verified, deployed, legally approved, indexed, audited or
> configured without evidence you actually have.** This applies to Search Console, DNS, production
> HTTPS, CDN config, analytics, legal compliance, backlinks and Lighthouse scores.

---

## 0 · Understand the project before changing code

Inspect and determine: framework, frontend stack, backend stack, rendering model, hosting,
deployment model, package manager, styling system, component system, database (if any), API
architecture (if any), auth, analytics, forms, third-party integrations, image pipeline, existing
SEO, existing accessibility, current design language, target users, business purpose, routes, and
the production domain.

**Classify every recommendation** before acting on it:

| Class | Meaning |
|---|---|
| REQUIRED | Necessary for this project |
| RECOMMENDED | Useful, not mandatory |
| CONDITIONAL | Only if that architecture or feature exists |
| NOT APPLICABLE | Do not implement |

Do not introduce backend infrastructure into a static project. Concretely, do not add database
connection pooling with no database, a load balancer for static hosting, server-side caching with no
application server, API caching with no APIs, or skeleton loaders for content that renders instantly.

## 1 · Audit before modifying

Find and name the real defects before major visual change.

**Design:** inconsistent spacing, weak type hierarchy, inconsistent sizing, arbitrary padding, poor
alignment, visual noise, poor contrast, inconsistent components, awkward responsive behavior, random
radii, needless animation, cluttered nav, poor content hierarchy, excessive cards, decoration
without purpose, generic AI layouts, repetitive sections, poor information density.

**Engineering:** repeated code, needless abstraction, oversized or unused components, unused
dependencies, duplicated styles, dead CSS, excessive JavaScript, unnecessary client rendering,
unnecessary re-renders, poor state structure, fragile handlers, unoptimized assets.

**UX:** unclear buttons, ambiguous nav, weak CTAs, inaccessible interactions, keyboard traps,
confusing forms, poor error states, missing loading/error/empty states where they belong, content
that looks interactive but is not, patterns that differ unexpectedly between pages.

## 2 · Remove AI slop

Apply `/polish`, `/distill`, `/clarify`. Aim at intentional simplicity: hierarchy, typography,
spacing, alignment, rhythm, density, readability, navigation, composition. Every element earns its
place. If removing something improves the design, remove it. Restraint over decoration.

## 3 · Design rules

**Unless the project's established visual identity explicitly requires otherwise**, avoid: harsh
gradients; neon; rainbow coloring; purple-and-black hacker SaaS cliche; generic pastel SaaS
palettes; pure white backgrounds everywhere; excessive drop shadows; radial glowing orbs;
decorative dot grids; sparkle icons; animated arrows; liquid glass; generic glassmorphism; bento
grids; fake terminal windows; fake command-line decoration; fake dashboards; fake testimonials;
fake company logos; fake metrics; fake product screenshots; fake user counts; unsupported marketing
claims; generic three-feature-card rows; three-tier pricing unless genuinely required; decorative
left-colored stripes; excessive soft rounded rectangles; excessively rounded cards; excessive cards
generally; emojis in product UI; em dashes in copy; "It's not X, it's Y"; generic checkmark feature
lists; Lucide icons; sparkle/star AI icons; unnecessary iconography; decorative hover animation;
constant floating movement; animation that exists only to look modern.

Do not use Inter, Geist or Space Grotesk by default. Choose type appropriate to the brand instead of
fashionable developer fonts.

Avoid making every section a separate floating card. Flat hierarchy, spacing, typography, borders,
contrast and composition should do most of the work.

## 4 · Motion

Animation needs a reason: state change, expand/collapse, navigation transition, loading, feedback,
or drawing attention to an important change. Avoid gratuitous hover movement, floating cards,
bouncing arrows, constant background motion, and anything that interferes with reading. Respect
`prefers-reduced-motion`. The site must be fully usable with no animation at all.

## 5 · Component strategy

Research components via the **21st.dev MCP** rather than hand-rolling everything, but never copy
blindly. Inspect the code, verify accessibility, dependencies, licensing and bundle impact, strip
unnecessary effects and dependencies, and adapt it to the existing design language so it feels
native. A third-party component must not dictate the site's design. Never add a whole UI framework
for one component without a strong engineering reason.

## 6 · Design system

Define intentional **typography** (display, h1, h2, h3, body, small, labels, metadata, buttons) with
consistent weights, line heights, tracking and measure; no arbitrary sizes. A consistent **spacing**
scale. Semantic **color** tokens: background, surface, elevated surface, primary/secondary/muted
text, border, accent, success, warning, danger. Standardized **components**: buttons, links, inputs,
labels, nav, modals, dialogs, cards where needed, alerts, dropdowns, tables, pagination, errors.

## 7 · Responsive

Must work on small phones through ultrawide. Do not just shrink the desktop layout. Check nav, line
length, content width, font sizing, touch targets, horizontal overflow, tables, forms, image
cropping, grids, menus, modals, footers. Test intermediate widths, not only framework breakpoints.

## 8 · Accessibility

Target **WCAG 2.2 AA** where reasonably achievable: contrast, keyboard navigation, visible focus,
semantic HTML, landmarks, heading hierarchy, form labels and descriptions, validation messages,
screen-reader labels, alt text, skip links, modal focus trapping, accessible menus/dropdowns/tables/
buttons, touch target size, reduced motion.

Never use clickable `div`s where a real control exists. Buttons act, links navigate. Do not remove
focus outlines without an accessible replacement. Informative images need meaningful alt text;
decorative images take empty alt. Normally one primary `h1` per page, then a logical hierarchy.

## 9 · Forms

Keyboard accessible, clearly labeled, understandable, validated, secure, privacy-conscious. Include
labels, required indicators, error and success messages, consent wording, autofill attributes and
correct input types. Never use placeholders as the only label. Collect only what the stated purpose
needs. Where appropriate: server-side validation, sanitization, CSRF protection, rate limiting,
anti-spam. **Client-side validation is UX assistance, not a security boundary.**

## 10 · Security

Review where relevant: HTTPS, HSTS, CSP, `X-Content-Type-Options`, `Referrer-Policy`,
`Permissions-Policy`, clickjacking, CORS, CSRF, XSS, HTML sanitization, input validation, output
encoding, authn, authz, sessions, secure cookies, rate limiting, secrets management, exposed API
keys, public env vars, dependency vulnerabilities, unsafe third-party scripts, file uploads,
redirect handling, external links, iframe/embed permissions.

Never put secret keys in frontend code. Never assume a client-exposed env var is secret. Use
`HttpOnly`, `Secure` and an appropriate `SameSite` for sensitive cookies. Do not invent security
claims; state what still needs infrastructure access to verify.

## 11 · Third-party dependencies

For every third-party script, analytics, widget, embed, font, tracker, payment system, CDN asset or
component ask: is it necessary; does it affect privacy; does it create security risk; does it add
weight; does it block rendering; does it need consent; is the license acceptable; can this be done
more simply. Remove what fails.

## 12 · Privacy

Data minimization. Determine what personal data the site actually collects across contact forms,
analytics, ads, cookies, auth, tracking pixels, error monitoring, payments, newsletters and embeds.
Do not load nonessential tracking before consent where that applies. Do not create fake compliance.
Flag jurisdiction-specific requirements for review rather than claiming compliance.

## 13 · Legal and trust pages

Provide or preserve as appropriate: Privacy Policy, Terms, Cookie Policy, Refund Policy, contact
information, genuine business information.

**Never invent** company numbers, addresses, phone numbers, legal representatives, testimonials,
certifications, regulatory approvals or guarantees. Use clearly marked placeholders. Legal documents
must describe what the site actually does, so do not paste generic policies describing tracking,
cookies, subscriptions, refunds or accounts that do not exist. Flag anything needing professional
jurisdiction-specific review.

## 14 · Claims and content integrity

Remove fake reviews, testimonials, usage numbers, customer logos, case studies, awards and
certifications, plus unsupported superlatives and unsupported security or performance claims. Do not
say "industry-leading", "military-grade", "100% secure", "unhackable" or "guaranteed" without
verifiable evidence. Prefer specific factual statements.

## 15 · Copyright

Check licensing for every image, illustration, logo, icon, font, video, audio file and third-party
component where information is available. Do not assume content found online is free. Prefer
original, properly licensed, user-provided or compatibly licensed open-source assets. Preserve
required attribution.

## 16 · Technical SEO

For public indexable pages: unique meta titles, useful descriptions, canonical URLs, clean slugs,
semantic headings, meaningful internal linking, descriptive anchor text, image alt text, crawlable
content, structured data, `sitemap.xml`, `robots.txt`, Open Graph, `og:image`, Twitter metadata
where appropriate, favicon and site metadata.

Prevent accidental production `noindex`. **Do not remove legitimate `noindex`** from admin, private,
staging, auth or internal pages. Prefer one primary `h1`. Validate structured data against what is
actually visible. Never generate fake review, rating, organization, pricing or availability schema.

## 17 · Sitemap

Valid sitemap of indexable public pages only. Exclude admin, auth routes, private dashboards,
duplicate URLs, non-indexable redirect targets, staging and intentionally blocked pages. Use
framework-native generation when appropriate.

## 18 · robots.txt

Provide an appropriate one. It is **not** a security mechanism: protect sensitive resources with
authentication and authorization.

## 19 · Search Console and external services

If access is available, verify. Otherwise **do not claim verification**; supply the exact steps or
files required. Same rule for analytics, DNS, deployment, CDN, SSL and any external service.

## 20 · Backlinks

Not a frontend task, and never fabricated. Where SEO strategy is relevant, produce an ethical plan:
useful technical content, documentation, research, tools, integrations, community participation,
legitimate directory listings, partnerships, citations, open-source contributions. Never recommend
spam, purchased links, automated comment links or deceptive schemes.

## 21 · Performance

Target real Core Web Vitals: LCP, INP, CLS. Review initial JavaScript, CSS size, fonts, image
weight, render-blocking resources, hydration, client components, third-party scripts, request count,
caching and layout shift. Do not micro-optimize while shipping megabytes of unnecessary JavaScript.

## 22 · Images

Responsive sizing, correct intrinsic dimensions, modern formats where supported, compression, lazy
loading for offscreen images, and preload or fetch priority for critical hero imagery.
**Do not lazy-load the LCP image** just because lazy loading is on a checklist. Reserve dimensions
to prevent layout shift.

## 23 · JavaScript

Hunt unused dependencies, oversized libraries, duplicated functionality, unnecessary hydration,
avoidable re-renders, expensive handlers and heavy client components. Code-split where it genuinely
reduces initial load. Defer noncritical scripts. Debounce or throttle expensive high-frequency
handlers, **not everything indiscriminately**. Minify through normal production tooling.

## 24 · Loading states

Only where users actually wait: API results, large queries, auth transitions, slow remote resources.
Skeletons should resemble the real layout. No skeletons for server-rendered or static content
already present. Never add a loader because a checklist says so.

## 25 · API performance (CONDITIONAL)

If APIs exist: find duplicate and unnecessary requests, waterfalls, oversized payloads, missing
caching, excessive polling and missing pagination. Cache safe responses, compress payloads, use
conditional requests, paginate, deduplicate, batch compatible operations, avoid needless client
fetching. **Never cache private user responses in shared caches.**

## 26 · Database performance (CONDITIONAL)

Only if a database exists: indexes, query patterns, N+1 queries, connection pooling, pagination,
expensive joins, repeated queries, full table scans, cache opportunities. Never add an index without
understanding the query pattern. Never suggest database work for a project with no database.

## 27 · Caching

Use the layer that matches the architecture: browser, CDN, edge, API, application, query. Understand
invalidation before any long-lived cache. Never cache auth responses, highly personalized data or
sensitive responses in public or shared caches.

## 28 · CDN

Use one when appropriate. **If the platform already provides CDN distribution, do not add another**
to satisfy a checklist. For Cloudflare or Vercel, first understand the existing caching and edge
capabilities.

## 29 · Load balancing

Only when the architecture genuinely has multiple application servers or origins. Never for static
hosting or serverless.

## 30 · Audits

Where tooling permits run Lighthouse, build analysis, accessibility tooling and bundle analysis, and
review Performance, Accessibility, Best Practices and SEO. Do not optimize for a score; fix the
user-impacting problem. **Never state a Lighthouse score unless an audit actually ran.**

## 31 · Broken links

Check internal navigation, external links, image URLs, stylesheets, scripts, redirects, canonicals
and sitemap entries. Fix broken internal links. Report unreachable external destinations rather than
silently swapping in unrelated links.

## 32 · HTTPS

Production must use HTTPS; enforce HTTP to HTTPS redirects and transport security where
infrastructure access allows. Do not claim HTTPS or HSTS is configured without deployment evidence.

## 33 · Product demonstration

For a real product, show the real product: real screenshots, real interfaces, actual workflows,
architecture diagrams, code excerpts, demonstrations, documentation, meaningful examples, over
generic marketing cards. Never fabricate product UI and present it as real. Label concepts or
mockups clearly when the product is incomplete.

## 34 · Copywriting

Copy should sound specific to the project. Avoid "revolutionize your workflow", "unlock your
potential", "seamless experience", "cutting-edge solutions", "empowering innovation", "next
generation platform", "transform your digital journey", "designed for everyone". State what the
product is, who it is for, what problem it solves, how it works and why it exists. Do not exaggerate.

## 35 · Code quality

Clear naming, small purposeful components, predictable structure, reusable patterns, minimal
dependencies, comments only where reasoning is non-obvious, native platform features where suitable,
straightforward over clever. Do not refactor working architecture to show activity. Avoid premature
abstraction and a component for every three lines of markup.

## 36 · Existing design

**Do not destroy the project's identity during cleanup.** Preserve useful branding, typography,
colors, imagery, layout concepts, distinctive interactions and personality. The objective is
refinement, not converting every site into the same minimalist template. Where a deliberate visual
style exists, evolve it rather than replace it.

## 37 · Final verification

Re-check design (hierarchy, spacing, typography, no AI-template patterns, no needless decoration,
mobile layout, navigation); accessibility (keyboard, focus, semantics, headings, contrast, alt text,
labeled forms, reduced motion); SEO (titles, descriptions, canonicals, sitemap, robots, metadata,
Open Graph, heading hierarchy, no accidental noindex); security (no exposed secrets, no unsafe HTML
rendering, validation, headers, dependencies, embeds); privacy (minimal collection, consent,
no needless trackers, policies match behavior); performance (images, JavaScript, layout shift,
caching, lazy loading, dependencies); content (no fake testimonials, reviews, claims, statistics,
business details or misleading product representation).

## 38 · Required workflow

1. **ANALYZE** the project: architecture, design system, technical debt, security, accessibility,
   SEO, performance, legal/privacy, and which checklist items are irrelevant here.
2. **PLAN** briefly, prioritized: functional problems, security, accessibility, architecture, UX,
   performance, SEO, visual refinement. Do not polish cosmetics while serious problems remain.
3. **IMPLEMENT**, preserving working behavior. No placeholder work disguised as finished.
4. **TEST** where tooling permits: build, types, lint, tests, accessibility tooling, Lighthouse,
   link checking. Manually reason through responsive layout, keyboard nav, forms, navigation,
   errors and edge cases.
5. **REVIEW** again for slop, unnecessary dependencies, duplication, security and accessibility
   regressions, visual inconsistency and needless complexity.
6. **REPORT** under these headings: Changed · Security · Accessibility · Performance (measured
   results only where actually measured) · SEO · Privacy/Legal · Not Applicable (and why) ·
   **Requires External Verification** (Search Console, DNS, production HTTPS, legal compliance, CDN
   config, analytics, real business information, backlink status).

## 39 · Conflict resolution

Priority order: **1** security, **2** correctness, **3** accessibility, **4** user privacy,
**5** existing project requirements, **6** usability, **7** performance, **8** maintainability,
**9** SEO, **10** visual preferences.

Never sacrifice accessibility or usability to obey an aesthetic preference. If one of the owner's
design restrictions would materially harm usability or accessibility, choose the accessible solution
and explain why.

## 40 · Golden rule

The finished site should feel like a real product built deliberately by experienced people, not a
collection of fashionable components assembled by an AI. Every component, dependency, animation,
color, line of copy, API request, tracking script and design decision must have a defensible reason
to exist. If it does not, remove it.

---

## Applying this to ArxOS

ArxOS is a **static site on Cloudflare Pages** (`arxos.uk`), deployed with `wrangler pages deploy`.
That architecture decides a lot of the classification up front:

- **NOT APPLICABLE:** database indexing, N+1 queries, connection pooling, load balancing,
  server-side/application caching, API response caching (no database, no application server, no
  first-party API). Adding any of these would violate §0.
- **Already provided:** Cloudflare supplies the CDN and edge cache, so per §28 do not add another.
- **CONDITIONAL:** skeleton loaders only where something genuinely loads asynchronously; static
  content must not get them (§24).
- **REQUIRED:** the design, accessibility, SEO, privacy/legal, content-integrity, image, JavaScript
  and security-header work.

Section 3 defers to an established visual identity, and §36 requires preserving it, which settles
the earlier tension with `examples/arxos/DESIGN.md`: the gold-on-near-black palette, Playfair
display type and the existing layout concepts are the project's deliberate identity and are evolved,
not replaced. The open judgement calls are the body typeface (Inter is a §3 default-avoid), the
radius scale, the degree of glass/shadow treatment, and the bento grid. Per §39 these are priority
10, so they are settled last and never at the cost of accessibility or usability. Per §33 a real
terminal shown as a genuine product demo is wanted; only fabricated terminal decoration is banned.
