# 06 — Legal, SEO, performance & accessibility compliance

Every site we ship carries the same baseline so it is safe to publish and easy to find. Apply what is
**relevant to the site in front of you** — do not bolt on items that do not fit (a free informational
site does not need a real refund flow; a static site with no forms needs no form-consent UI). Pick the
relevant subset, and when in doubt, add the honest version rather than nothing.

## Ground rules (non-negotiable)
- **We are not lawyers.** Policy pages are solid templates, not legal advice; suggest a lawyer's review
  before the owner relies on them. Match the pages to what the operator actually is:
  - **A free/open-source project or a personal site that is not a registered company** has no legal
    entity to name and no place of business. Do **not** add "[legal entity name]" or
    "[country / jurisdiction]" placeholders, and do not ship a raw bracket placeholder to a site that
    does not need one. Attribute the pages to the project or person by name (for example "the ArxOS
    project, published under the Stingray Labs brand" or "0xb0rn3, an independent researcher"), state the
    domain is only a name, and replace the governing-law clause with a neutral line: these terms do not
    limit the user's mandatory local consumer / data-protection rights.
  - **A real registered company** is the only case that names a legal entity and jurisdiction. Only then
    use a flagged `<span class="ph">[LEGAL ENTITY NAME]</span>` placeholder for facts you must not invent,
    and tell the owner exactly which to fill.
  Never invent a company name, address, or jurisdiction.
- **Verify, don't assume.** Before claiming "no cookies" / "HTTPS enforced" / a page is live, observe it
  in the real renderer: `curl -sI` the live URL for `Set-Cookie` and the http→https 301, and `curl` the
  deployed page to confirm the text shipped. A static read of the source is not verification.
- **Honesty in copy.** No fake reviews or testimonials. No unsupported superlatives ("unbreakable",
  "100% secure", "guaranteed", "most secure"). State what the thing *is*, with honest limits — and keep
  the house style: no em-dashes, no "not X, it's Y" framing (see 03-anti-slop.md).
- **Data minimalism is the default.** Collect only what a feature truly needs. Prefer `mailto:` over a
  data-collecting form. No analytics/tracking/pixels unless the owner explicitly wants them (then it
  must be disclosed in the cookie + privacy policy and, if non-essential, gated behind real consent).

## Legal pages (add the ones the site needs)
- **Privacy Policy** — what is collected (ideally: nothing), the host/CDN infrastructure logs (the host's,
  not ours), third parties that see the request (fonts, CDNs, embeds, outbound links), data-subject
  rights (GDPR-style, which apply by the *user's* location wherever the business sits), retention, contact.
- **Terms & Conditions** — "as is" no-warranty, limitation of liability, acceptable/lawful-use clause
  (mandatory for any security/offensive-tooling site: tools are for systems you own or are authorised in
  writing to test), third-party-link disclaimer, IP/licence note. Governing law: name it only for a
  registered company; for a project or personal site use a neutral line and assert no jurisdiction.
- **Cookie Policy** — if the site sets no cookies, say so plainly and state that no consent banner is
  required (no non-essential cookies). Only add a consent banner when non-essential cookies actually exist.
- **Refund Policy** — only a real one if something is sold. For free software / free sites: a short honest
  "nothing is sold, no charges, no refunds; a full policy will be published before any future paid offer."
- Give them a shared `legal.css` in the site's own palette/fonts, a consistent header nav across the four,
  and a `.ph` style for placeholders. Link all of them from every page footer.

## The "we collect nothing" stance (when it is true — and make it true)
When the site genuinely runs no analytics, sets no cookies, keeps no accounts, and ships no AI, say it
loudly and consistently on the privacy + cookie pages, e.g.:
> We do not, in any shape or form, collect any user data. No analytics, no cookies of our own, no
> tracking, no profiling, no age verification or identity checks, and no AI of any kind.
Before publishing that claim, **remove any real tracker** you find so the words are true. A ".uk" (or any)
domain does not imply the operator is based there; say the domain is only a name. For a project or personal
site do not assert any jurisdiction at all (see the ground rule); only a registered company names one.

## SEO / technical baseline (apply what's relevant)
- One `<h1>` per page · unique `<title>` · a real `<meta name="description">` per page.
- `<link rel="canonical">` per page · Open Graph + Twitter card with a real `og:image`.
- `robots.txt` (allow, and point to the sitemap) · `sitemap.xml` (every real page). No stray `noindex`.
- JSON-LD schema where it fits (Organization; SoftwareApplication for a product; Article for posts).
- Clean, lowercase, hyphenated URL slugs · fix broken links · sensible internal links · correct header
  hierarchy (h1→h2→h3, no skips) · enforce HTTPS (http→https redirect) · compress/`loading="lazy"` images.
- Advisory (needs the owner's account/off-site work, flag rather than fake): Search Console verification,
  a backlink strategy, Core Web Vitals tuning beyond image/compression basics.

## Accessibility & forms
- Real `alt` text on every meaningful `<img>` (empty `alt=""` for pure decoration).
- Check colour contrast against the background (WCAG AA); keep a visible `:focus-visible` outline.
- Keyboard-operable: real `<button>`/`<a>` (not clickable `<div>`s), logical tab order, labelled inputs.
- Clear button labels that say what happens ("Patch browsers", "Download ISO"), never "Click here".
- Forms: collect only necessary fields; add an explicit consent line next to any submit that sends data;
  make them keyboard-friendly with associated `<label>`s and accessible error messages.
- `prefers-reduced-motion` respected (see 04-motion.md).
- Only use real, licensed/owned images; confirm image copyright before shipping.

## Performance (pick what a static site can actually use)
Most "web performance checklists" are written for a dynamic app + database + API stack. A static site on
GitHub Pages / Cloudflare Pages behind a CDN cannot use most of them, and bolting them on is noise. Apply
only the items that touch static delivery.

**Applies to our static sites:**
- **Compress images.** No multi-MB asset. A full-res logo used as `rel="icon"` is a common 1-3 MB
  every-page mistake: resize to ~180px and it drops ~95%. Add `loading="lazy"` to every heavy and
  below-the-fold image; keep the header logo eager. Prefer WebP for screenshots.
- **Defer non-critical scripts.** `defer` on external `<script src>`, kept at body-end. Decorative
  canvas/animation scripts are always deferrable.
- **Remove unused / duplicate dependencies.** A page loading the same library twice, or a whole icon-font
  CSS for three glyphs, is dead weight. De-dupe and drop what is unused.
- **Preconnect the CDNs the page uses.** `rel="preconnect"` to each render-blocking origin the page
  actually references (`fonts.googleapis.com` + `fonts.gstatic.com crossorigin`, the icon/JS CDN). Only
  the origins that page uses; an unused preconnect wastes a connection.
- **CDN + edge caching.** Already covered by Cloudflare. On **Cloudflare Pages** ship a `_headers` file:
  long cache for images/css/js, `max-age=0, must-revalidate` for HTML, plus security headers
  (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`). On **GitHub
  Pages** `_headers` is ignored; caching and headers are a Cloudflare dashboard rule, so flag it rather
  than shipping a dead file.
- **Minify.** Optional; Cloudflare can minify at the edge. Hand-minifying tiny inline CSS/JS is low value.
- **Lighthouse audit.** Run it against the deployed URL as the exit check when a headless browser is
  available; otherwise do the manual pass above and say the audit was not run.

**Does NOT apply to a static site (do not fake these):** cache / paginate / index a database, N+1
queries, DB connection pooling, server-side query caching, load balancer, cache or compress API
responses/payloads, loading skeletons (no async data), framework re-render tuning, and code-splitting
(only if a real JS bundle exists). Say "N/A, static site" rather than inventing an implementation.

## Verification (the exit proof)
Deploy, then curl the **live** site: policy pages return 200, robots.txt + sitemap.xml return 200, the
"no data / no AI" copy is present, `Set-Cookie` matches the cookie policy, and http redirects to https.
Record what you observed. A deploy is not done until the live URL confirms it.
