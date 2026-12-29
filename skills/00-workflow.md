# 00 · Workflow

The order of operations for any web-design task. Do not skip phases; each feeds the next. For major visual work, read [10 · Art direction](10-art-direction-originality.md); use [11 · detector guidance](11-visual-ai-tell-detection.md) only as a review aid.

For owners with multiple products or sites, read [14 · Multi-brand identity discovery](14-multi-brand-identity-discovery.md) before committing to any redesign. Run the owner interview and establish a separate visual thesis per site. Shared engineering standards are not permission to reuse a visual template.

For native or cross-platform mobile app screens, also read [13 · Mobile app UI design](13-mobile-app-ui.md). Use its screen-flow, platform geometry and device-verification guidance alongside this workflow; do not treat a responsive web screenshot as proof of app usability.

## 1. Brief and project inference

Before choosing anything visual, inspect the request, repository, real product and existing design. Determine:
- **Who** is this for, in what industry, and in what context will it be used?
- **What is the page's job**: persuade, operate or read?
- What does the product actually do, and what evidence can represent it?
- Which existing visual decisions must be preserved?
- What are the technical, brand, accessibility, privacy and performance constraints?

Write a concise brief and a one-sentence visual thesis. The thesis must be specific to the product, not "modern, clean and premium". Record both positive direction and explicit "must never feel like" exclusions. Treat owner-confirmed exclusions as constraints across copy, imagery, layout, color, effects and motion; do not reduce them to a mood-board note.

## 2. Audit and research the existing product

List the elements that work and the real defects before changing anything. Inspect architecture, current tokens, routes, components, content, screenshots and real usage. For major redesigns, gather a small set of purposeful references, including at least one reference outside the product's category. Record what you learned; do not copy full screens.

For mobile apps, additionally inspect screen flows, permission states, app bars, navigation, system bars / insets, keyboard behavior, text scaling, accessibility settings and the actual device sizes in use.

For multi-site owners, compare the sites side by side. Identify shared visual patterns that are intentional and repeated patterns that exist only because a common starter or copied layout was used. Do not fix sameness by changing only colors.

## 3. Explore a direction

For significant work, sketch or describe three genuinely different compositions before committing. Change layout, hierarchy, imagery or visual idea, not just the accent color. If the product already has a strong identity, preserve it and refine it rather than restarting.

Use [10 · Art direction & originality](10-art-direction-originality.md) for the visual thesis, reference selection, composition and imagery decisions.

## 4. Design system

Decide the system deliberately:
- Existing product → inherit its tokens and components; modernize by audit, not wholesale rewrite.
- New product → choose a foundation that fits the brief and team. Fewer, better primitives beat a big kit used shallowly.
- Multi-brand portfolio → keep separate brand tokens, typography, composition, navigation and motion. Share only neutral implementation foundations and components that serve genuinely equivalent tasks.

## 5. DESIGN.md

Author or update DESIGN.md (see [01](01-design-md.md)). Record reasoning alongside color, type, spacing, radii, elevation, motion, image language, composition and component rules. This is the contract for implementation. Each sibling brand gets its own contract.

## 6. Build

Implement against the tokens. Establish hierarchy and composition first, then typography and imagery, then color and detail. Responsive behavior is designed from the first pass, not bolted on.

## 7. Anti-slop and craft review

Run [03](03-anti-slop.md) and [08](08-craft.md). Remove unexamined defaults, repetitive section recipes, fake proof and prompt residue. Check the rendered work against the project's explicit exclusions as well as its visual thesis. Do not mechanically ban one font, color or component, and do not apply one brand's exclusions to unrelated brands. Fix the cause, not a detector score.

## 8. Motion pass

Apply [04](04-motion.md) and consult [12](12-high-craft-microinteractions.md) for the ten high-craft patterns. Select only patterns justified by the product and interaction; do not implement all ten indiscriminately. Use spring physics where physical feedback or continuity benefits, respect prefers-reduced-motion, and preserve keyboard, touch and no-motion operation.

## 9. Prove it

Run [05](05-testing-playwright.md): render web surfaces in a real browser at mobile, tablet and desktop sizes. For app surfaces, follow [13 · Mobile app UI design](13-mobile-app-ui.md) and verify on an emulator or physical device. Capture screenshots, check contrast, focus, touch targets, system insets and key interactions. Inspect the result by eye. A static code read is not proof.

## 10. Optional detector pass

For significant work, select **one** detector from [11](11-visual-ai-tell-detection.md) that fits the material. Record its version and evidence. Use a second opinion only when it adds a different measurement. Never submit confidential material to remote scanners. Detector scores are not authorship verdicts and must not be the only release gate.

## Definition of done

The visual thesis and explicit brand exclusions are reflected in the rendered page · DESIGN.md governs implementation · no unexplained template repetition · truthful content and imagery · accessible and responsive in browser · motion is intentional and reduced-motion-safe · screenshots inspected · tests pass.
