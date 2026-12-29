# 03 · Anti-slop audit

This is a **design-quality filter**, not an authorship detector. It catches generic defaults, repeated visual formulas, unfinished work and fake content that make an interface feel templated. A match never proves AI wrote the design.

The audit is context-first: check whether the choice fits the project, whether it is repeated without reason, and whether the rendered experience works. The live tool catalog is in [11 · visual AI-tell detection](11-visual-ai-tell-detection.md); art direction and originality are in [10](10-art-direction-originality.md).

## The rule that matters most

**The tell is the absence of decisions, not the presence of a style.**

A serif typeface, purple accent, dark theme, gradient, glass panel, card grid or animation can be the right choice. A cluster of unrelated defaults with no connection to the product is the problem. A human-built site can trigger a detector; an AI-assisted site can be highly distinctive.

Do not trade one template for another. Purple gradients have been followed by cream-and-serif templates, minimalist editorial kits, bento walls and devtool cosplay. A new trend is not an original direction.

## Review by category

### 1. Composition and layout

Look for:
- The same centered hero repeated: eyebrow pill, oversized slogan, subtitle, two buttons and a blurred orb.
- The same feature-card recipe repeated across unrelated sections.
- Three equal cards by reflex, or a bento grid used even when the content is not modular.
- Every section following the same height, width, alignment, padding and content density.
- The same landing-page sequence copied regardless of product, such as hero, logo wall, three cards, testimonials, metrics, pricing, FAQ and final CTA.
- Repeated 01 / 02 / 03 section markers, eyebrow labels or highlighted H1 words used without information value.
- A page made from floating cards rather than a considered hierarchy of sections, type, rules, tables, imagery and space.

Fix the content structure first. Change section scale, crop, density, alignment and reading path to reflect the story. Do not introduce random asymmetry.

### 2. Color and atmosphere

Look for:
- Indigo / violet / fuchsia gradients as an automatic modern-tech palette.
- Saturated glow shadows, blurred orbs, aurora meshes and gradient headline text without a brand or functional reason.
- A second-wave "tasteful" kit: cream or beige ground, muted terracotta / brass accent, paper grain and editorial serif.
- Neon-on-black, pastel SaaS, emerald accents or monochrome minimalism applied as a generic shortcut.
- Every section receiving its own accent color, status strip or rainbow badge.
- Low-contrast grey labels on colored surfaces or weak text/background hierarchy.

Fix the palette from the actual brand, environment and use case. Test contrast in all required themes. A palette can be quiet or vivid; it needs a reason and readable states.

### 3. Typography and content hierarchy

Look for:
- One fashionable family used for every role without a deliberate hierarchy.
- Inter, Geist, Space Grotesk, Instrument Serif, Fraunces, Syne, Sora, Outfit, Playfair, Lora or JetBrains Mono used as an unconsidered default. None is banned.
- Oversized italic serif display type used to fake editorial taste on a product that has no editorial character.
- Monospace display headings, all-caps labels, crushed tracking or tiny captions applied across an entire product by reflex.
- Every headline using the same long sentence structure, title case, highlighted word or contrastive slogan.
- Weak separation between headings, body, metadata, control labels and data.

Choose type for the product and reading conditions. Define a complete scale, measure, weight and line-height system in DESIGN.md. Use a second family only when it adds a real role.

### 4. Components and surfaces

Look for:
- Untouched component-library defaults with no product-specific visual treatment.
- Overused rounded rectangles, identical radii on all elements, nested cards, diffuse shadows on every surface and glassmorphism by default.
- Colored left / top / bottom card stripes used as decoration rather than semantic status.
- Same icon tile, line icon or emoji before unrelated feature descriptions.
- Pills, badges, labels and status chips competing for attention.
- Fake terminal windows, macOS traffic-light dots or dashboard decoration that does not show a real workflow.
- Identical hover, pressed and entrance behavior applied to every component.

Use component libraries as building blocks. Adapt their typography, spacing, state, surface and semantics to the product. Keep interaction states clear and accessible.

### 5. Motion and feedback

Look for:
- Fade-up-on-scroll applied to every section.
- Endless marquees, floating badges, pulsing status dots, cursor-tracking spotlights or perpetual background movement without a meaningful job.
- The same spring, bounce, scale or shadow transition attached to every control.
- Decorative motion that hides content, causes layout shift, competes with reading or ignores reduced-motion preferences.
- Loading indicators where no real wait exists; skeletons for content that is already present.

Animate state change, navigation, feedback or a real focal moment. The whole experience must remain usable with motion disabled.

### 6. Copy, imagery and trust

Look for:
- Generic promises that could describe any product: "seamless", "powerful", "unlock", "elevate", "revolutionize", "cutting-edge", "next-generation" and similar filler.
- Repeated "not X, but Y" / "not just X" constructions, rule-of-three adjective strings, "whether you're..." framing and formulaic openers or closers.
- FAQ accordions or testimonial carousels included because a landing-page template expects them.
- Fabricated user counts, ratings, company logos, testimonials, awards, performance claims or product screenshots.
- Generic AI-looking imagery with no relationship to the real product, environment or audience.
- Repeated generic icon choices (sparkle for AI, shield for security, lightning for speed) without semantic reason.

Replace the copy with true product facts, direct labels and useful examples. Use actual product evidence. Keep unsupported claims out.

#### Honor the product's explicit exclusions

Read the project's owner interview and DESIGN.md before approving the tone or art direction. A rejected aesthetic can reappear through copy, image selection, page composition, badges, motion or interaction even when the colors change. Check exclusions across all of those surfaces and record any deliberate exception.

For FitMe, the confirmed exclusions are specific to that brand:
- **No AI-hype landing page:** do not make AI the identity, imply magic or autonomy that does not exist, use inflated capability language, fake precision, speculative accuracy numbers or gratuitous futuristic effects. Describe real AI-assisted functions plainly and only when verified in the current product.
- **No generic supplement-brand selling:** avoid miracle transformations, body-shaming, hard-sell urgency, glossy supplement-ad layouts and empty performance slogans.
- **No intimidating bodybuilding presentation:** avoid extreme physique-first imagery, competitive posturing, hostile copy or assumptions that the visitor is already advanced.
- **No cold clinical health-portal feel:** explain measurements and safety-related information responsibly, but use practical, approachable language and humane visual presentation rather than sterile medical-dashboard conventions.

FitMe's confirmed writing voice is **quietly encouraging**:
- Prefer calm, plain-spoken support that respects the user's effort and autonomy.
- Encourage steady progress without guilt, shame, pressure, competitive bravado or exaggerated praise.
- Avoid motivational clichés, forced slang, exclamation-heavy slogans, overfamiliar coach banter and commands such as "no excuses".
- In setbacks or difficult sessions, offer a practical next step without judgement. Keep advice within verified product capability; do not imply diagnosis or medical assessment.

Illustrative tone: "Start where you are. Build from there." / "Your session is saved. Keep going at your pace." These are tone examples, not mandatory copy.

These FitMe exclusions and voice rules are not universal rules for other brands. Another product may legitimately need a clinical, technical or specialist presentation when its audience and purpose call for it.

### 7. Residue and incomplete output

Remove accidental user-facing artifacts such as:
- Unfilled placeholders, "Lorem ipsum", sample company names or unresolved TODOs.
- Chatbot residue such as "As an AI language model", "Here is the revised..." or pasted tool instructions.
- Leaked citation / conversation markers, internal UI markup, broken reference tokens or unrendered Markdown.
- Fake-bold Unicode, invisible characters, stray prompt delimiters or template syntax.
- Generic alt text, filenames exposed as labels, duplicate logos and irrelevant metadata.

Preserve required copyright notices, source attribution, licenses, AI disclosures where required, and truthful provenance. Do not remove them to disguise how an asset or product was made.

## Signal strength and false positives

Use this review scale:

- **P0 · Real defect / integrity:** inaccessible controls, broken layout, dead CTA, false proof, private data exposure or leaked prompt artifacts. Fix before release.
- **P1 · Strong convergence:** several unrelated template patterns co-occur and repeat with no product rationale. Revisit the art direction and composition.
- **P2 · Unexplained default:** one prominent generic pattern weakens the product identity. Adapt or remove it.
- **P3 · Context-dependent:** a normal style choice that can be good or bad depending on the product. Keep it when intentional and usable.
- **P4 · Intentional identity:** a deliberate design convention or product requirement. Preserve it.

Do not fail a page because it uses one gradient, one card grid, a particular font or a dark palette. Count patterns by **independent signal and repetition**, not by the number of individual DOM elements. Five repeated instances of the same card treatment are one design decision that may deserve review, not five separate convictions.

## The test

For every notable finding ask:
1. What exact visual or copy evidence triggered this?
2. What job is this pattern doing for the user or product?
3. Is it part of the documented design system?
4. Does it recur in unrelated places without a reason?
5. Would a more specific content or composition decision improve the experience?

If the answer is "it is there because the generator usually does this", change it. If the answer is "it is a deliberate product convention and it works", keep it and document why.

## Gate

A significant UI change is not ready until:
- The visual thesis and DESIGN.md still describe the rendered result.
- High-severity usability, accessibility, integrity and privacy problems are fixed.
- Generic patterns have been reviewed in context, not mechanically banned.
- The rendered page, copy, imagery and motion have been checked against every confirmed owner exclusion.
- Mobile, tablet and desktop screenshots have been inspected.
- The tool and ruleset version are recorded when a detector was used.
- The page remains useful and recognizable after decorative effects are removed.

See [10 · Art direction & originality](10-art-direction-originality.md), [11 · Visual AI-tell detection](11-visual-ai-tell-detection.md), [05 · Playwright](05-testing-playwright.md) and [08 · Craft](08-craft.md).
