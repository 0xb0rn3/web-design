# 14 · Multi-brand identity discovery

Use this skill when one owner has multiple products, project sites or sub-brands and the websites are beginning to look like copies of one another. It is a discovery and governance method, not a ready-made visual theme.

**Core rule: share engineering quality, not visual identity.** Accessibility, responsive behavior, performance, content honesty, semantic HTML, testing, security and implementation craft may be shared. Brand expression must be independently reasoned for each product.

## 1. Build an inventory before styling

For every site, record:
- Product / organisation and its real purpose.
- Primary audience and the situation in which they arrive.
- The first visitor action and the intended order of subsequent actions.
- Evidence the site can show: real screens, screenshots, product artifacts, documentation, verified outcomes, photography or research.
- Existing logo, wordmark, icon, colors, type, photography and language that must be preserved.
- What is already recognisable and what currently feels generic.
- Claims, roadmap items and product states that must be labelled accurately.

Inspect the live site and repository. Do not assume a Canva board, Figma concept or old README represents the current implementation. Treat them as references and reconcile them against the product.

## 2. Run an owner interview

Do not guess the brand personality from the product category. Ask the owner for the missing decisions before committing to a redesign. Ask one focused question at a time in conversation, or use a short written worksheet when the owner explicitly asks for a multi-brand interview. Capture answers verbatim where wording matters.

For each brand, collect:
1. **Audience:** Who should feel this site was made for them?
2. **Emotional register:** What should they feel in the first 10 seconds?
3. **Positioning:** What should this brand be known for, and what should it never be mistaken for?
4. **Primary action and journey:** What should a first-time visitor do first, and in what order should later actions or trust information appear? Record the hierarchy rather than collapsing every step into one CTA.
5. **Proof:** What real artifact or evidence earns trust?
6. **Imagery:** Product screenshots, documentary photography, diagrams, technical drawings, real-world objects, or no imagery? Record the desired style, intended role, source/provenance and licensing requirements; distinguish photography used for emotional context from screenshots and artifacts used as product proof.
7. **Typography:** Quiet and functional, expressive, technical, editorial, or another direction? Verify actual font availability and licensing.
8. **Signature device:** What repeatable visual or interaction idea could be recognised without the logo?
9. **Exclusions:** What styles, phrases, imagery, effects or patterns feel wrong?
10. **Constraints:** Accessibility, performance, privacy, content, platform, deployment and maintenance boundaries.

Record unanswered questions as unknown; never silently convert a proposal into an approved brand decision. Keep a dated or versioned decision log per brand so future design work uses confirmed answers rather than inferred personality.

Treat owner-defined exclusions as **binding design constraints**, not optional mood-board preferences. Translate each exclusion into concrete checks for copy, imagery, composition, color, interaction and motion. Keep exclusions brand-specific: a style rejected for one product is not automatically forbidden for its siblings. Record the rejected pattern and the reason so later contributors do not reintroduce it under a new name.

## 3. Create independent brand territories

Explore at least three materially different directions for significant redesigns. A direction must change composition, content hierarchy, imagery or interaction grammar—not merely the accent color or font.

A useful direction card includes:
- One-sentence visual thesis.
- Signature visual / interaction device.
- Composition grammar (hero, navigation, section rhythm, content width, density).
- Typography rationale and verified fonts.
- Color roles and usage proportions.
- Image / diagram language and source requirements.
- Component character (surface, border, radius, density, states).
- Motion behavior and reduced-motion fallback.
- What is intentionally not shared with sibling brands.
- Explicit anti-patterns and exclusions, translated into observable decisions for copy, imagery, composition, effects and motion.

Do not give every project the same centered hero, three feature cards, bento grid, gradient, pill buttons, dark surface, icon style or scroll animation. Shared components are allowed only when the information architecture and task genuinely match; skinning one universal template is not a brand strategy.

## 4. Starting hypotheses — verify with the owner

These are research hypotheses based on current project context, not approved final directions.

| Brand | Known foundation | Initial territory to test | Must not assume |
|---|---|---|---|
| FitMe | Training and personal progress; angular three-ribbon F; AMOLED / graphite with violet and a small pink terminal accent. **Confirmed emotional register:** balance a focused performance instrument with a supportive, approachable coaching companion. **Confirmed audience:** beginners, experienced home-workout users and gym users. **Confirmed visitor journey:** explore features → download → offline approach → privacy details. **Confirmed evidence preference:** combine real app screens, workout/progress examples and posture-analysis demonstrations; label current, demonstration-only and planned capabilities honestly. **Confirmed imagery:** realistic training photography supports the product evidence; use authentic, documentary-style scenes rather than generic fitness advertising. **Confirmed exclusions:** never resemble an AI-hype landing page, generic supplement brand, intimidating bodybuilding brand or clinical health portal. **Confirmed writing voice:** quietly encouraging — calm, plain-spoken, supportive and non-judgemental; no pressure, guilt, clichés or exaggerated praise. | A precise training instrument with human warmth: clear feature and progress evidence paired with quietly encouraging, non-judgemental guidance; realistic training photography supplies human context while real UI and product artifacts prove capability. Keep AI-assisted capabilities factual and subordinate to real product utility; keep health-related information accurate without adopting a cold medical-portal aesthetic. | That every planned vision / coaching feature is already released, that demonstrations establish production accuracy or device support, or that photography implies endorsements, outcomes or shipped features. Also avoid hype language/effects, supplement-style hard selling, intimidation and clinical coldness. |
| MetaClean | Metadata and duplicate cleaning; Rust-first direction; local processing and explicit review / recovery | A precise media inspection tool: provenance, clean state, comparison and reversible decisions | That a proposed palette, AI model capability or every format is already shipped |
| ArxOS | Arch-based OS; black / blue; mountain motif; technical desktop audience | A systems-focused environment: desktop evidence, architecture, release information and deliberate technical typography | That it should look like another generic Linux distribution landing page |
| Stingray Security Labs | Security / research / services identity | A credible research lab: measured evidence, clear service boundaries, diagrams and restrained technical language | That dramatic hacker imagery, threat claims or unsupported certifications add trust |
| Oxborn3 portfolio | Personal engineering / project portfolio context | An authored engineering journal / project index with real artifacts and decisions | That it should visually imitate any one product site |

Replace or refine these hypotheses after the interview. If another site is in scope, add it as a separate row and interview it independently. The FitMe answer and remaining questions are tracked in [brands/fitme-interview.md](../brands/fitme-interview.md).

## 5. Use Figma and Canva for different jobs

- **Figma:** editable structure, responsive page compositions, components, variables, states, prototypes and design-to-code specifications. Keep each brand on its own page or file section with explicit labels.
- **Canva:** brand exploration boards, visual narratives, presentation-ready identity comparisons, editorial assets and owner-facing review documents. Use the exact source logo and licensed product imagery; do not invent substitutes.
- Neither tool's generated design is production proof. Reconcile it with the live site, code, actual assets, content and deployment constraints.
- Never use a flattened screenshot as the editable Figma UI. Rebuild screens as semantic, editable layers and components.

## 6. Write separate project contracts

Each product site keeps its own DESIGN.md. Include the visual thesis, audience, approved identity assets, tokens, typography, imagery, composition grammar, signature device, component rules, motion, responsive behavior and explicit exclusions.

A portfolio-level document may define shared implementation standards, but must not impose one palette, hero pattern, type pairing, card recipe or navigation system on every brand.

## 7. Review for sameness

Before approval, compare the sites side by side with their logos hidden. Ask:
- Could the hero, section order or component arrangement be swapped between these sites without anyone noticing?
- Do they share the same palette proportions, type pairing, card silhouettes, button shapes, navigation and motion for no task-based reason?
- Does each site show evidence that only its own product can provide?
- Is the signature device recognisable without decorative noise?
- Does the design remain useful at phone width and under real content?

If two sites feel interchangeable, change their visual grammar—not just their colors.

## 8. Approval and implementation gates

1. Owner interview captured.
2. Current product and assets audited.
3. Three differentiated territories explored where scope warrants.
4. Owner approves one territory per brand.
5. Separate DESIGN.md contracts written.
6. Figma structure and Canva review material inspected.
7. Production implementation completed without false claims or unlicensed assets.
8. Playwright, accessibility, responsive and performance checks pass.
9. Screenshots inspected at mobile, tablet and desktop.
10. Live deployment verified.
11. Every confirmed owner exclusion is checked against the rendered page, assets and copy; any exception is deliberate, documented and approved.

Do not call a concept a redesign, a mockup a shipped UI, or a preview a production deployment.
