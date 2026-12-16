# 11 · Visual AI-tell detection & review tools

Research snapshot: **16 December 2026**. This is a practical directory and review method for spotting generic, AI-convergent interface patterns. The tools and their definitions change; re-check versions, terms and permissions before use.

## 1. Know what is being detected

These are different questions and must not be mixed:

1. **Visual-template detection:** does the rendered interface reuse common AI-builder defaults, regardless of who made it?
2. **Source / DOM detection:** do CSS, component structure, typography, motion or copy show repeated template signals?
3. **Design quality review:** does the interface communicate clearly, work at all sizes, remain accessible and fit its audience?
4. **Builder fingerprinting:** do files or scripts suggest a specific website builder or export path?
5. **Text authorship detection:** does prose resemble machine-generated writing?
6. **Image provenance:** is there credible metadata or a content credential indicating an image's origin?

This skill is concerned mainly with the first three. A visual slop score is **not** proof that AI created a site. A hand-built page can look generic; an AI-assisted page can have a strong, coherent art direction. Text detectors and builder-fingerprint tools answer different questions.

## 2. Current tools worth knowing

### Browser and URL scanners

| Tool | What it currently does | Best use | Limits / cautions |
|---|---|---|---|
| **Unslop UI** — https://unslopui.org/ | Public URL or screenshot review; reports eight default-design habits, a score and suggested changes. Its agency page explicitly says it checks visual tells, not authorship or builder identity. | A quick external second opinion on a page you own or are authorized to test. | Its published privacy notes say the scan stores the time and network address; it retains score, matched rules and HTML byte count, not the fetched HTML itself. Use only an authorized public page. Do not submit private preview URLs or sensitive screenshots. |
| **slop-detect** — https://www.slop-detect.com/docs | Deterministic headless Chromium scan with versioned rules. The 2026.11 docs describe 45 design tells, 26 copy tells, 11 craft checks and five separate axes: design, copy, craft, DESIGN.md system compliance and agent-readability. | A reproducible, inspectable scan and optional CI gate when the team wants a versioned baseline. | Scores are rule-set-specific. A score from definitions 2026.09 is not directly comparable with definitions 2026.11. Its agent-readability axis is not an originality score. Do not add a crawler or CI gate to a project without a real need. |
| **Design Slop Cop** — https://github.com/AdrianKrebs/design-slop-cop | Headless-browser DOM analysis against 14 deterministic patterns, with evidence per match and a web UI. Its README reports manual checks across about 150 labeled sites and an estimated 5–10% false-positive rate. | A transparent, compact second opinion with inspectable pattern matches. | The accuracy figure is the maintainer's estimate on a modest manually labeled sample, not an independent benchmark. A flagged pattern needs context. |
| **Pixelslop** — https://github.com/gabelul/pixelslop | Playwright-based rendered-page review. Its README describes three viewports, computed-style extraction, contrast measurement, 25 design patterns, five quality pillars and persona-based evaluation. | A broad browser-first design QA pass for teams already using Claude Code or Codex. | Its installer can modify the agent environment and project files. Review the code, permissions, privacy and proposed diff before installing or running fix mode. Use its scanner as evidence, not as an autonomous art director. |
| **AI Slop Detector** — Chrome Web Store | Chrome extension that reports a 0–100 heuristic score and explains matched webpage patterns; its listing claims the core scan runs locally in the browser. | A quick manual inspection in a browser. | The listing had a small user count and no ratings in the research snapshot. It also declares website content as handled data. Inspect the extension source, permissions and network behavior before installing; do not assume a privacy claim from marketing text. |

### Source and agent-oriented scanners

| Tool | What it currently does | Best use | Limits / cautions |
|---|---|---|---|
| **Impeccable · Slop** — https://impeccable.style/slop/ | The current page describes 63 detector rules and six broader design-review patterns. It can inspect source/styles or rendered browser output and provides visual overlays. | A source-level audit plus a separate subjective critique. | Detector matches are prompts for review. Keep telemetry and any external services configured intentionally. Do not let it rewrite the design system without review. |
| **Slop Detector** — https://github.com/hayattcodes/Slop-Detector | Chrome extension and CLI. Its README describes 46 rules across visual details, typography, color, layout, motion, copy, imagery and general quality; the deterministic scan is local, with an optional screenshot-to-Claude review. | Inspecting computed styles and DOM evidence, especially when a local CLI is useful. | Optional LLM review sends a screenshot to the Claude API and requires a user-provided key. Never enable it on private or sensitive screens without explicit authorization. |
| **Signs of AI Design** — https://github.com/febbhav/signs-of-ai-design | An evolving field guide for visual tells across sites, apps, images, video, logos, slides and print. Each sign includes reliability, status and false-positive guidance. | Keeping the design team's vocabulary current and understanding which tells have migrated. | It is a field guide, not a calibrated authorship detector. Its authors explicitly warn that one sign proves little and detection accuracy for current AI images is weak. |
| **Anti-AI Slop** — https://github.com/muris11/anti-ai-slop | A broad taxonomy and skill toolkit; its current README describes 17 skills and roughly 180 indicators grouped into severity tiers P0–P6. | A reference for organizing severity and separate audit areas. | It is a large third-party skill bundle. Do not install or copy it wholesale; use it as a cross-check and keep our own rules concise, credited and project-aware. |
| **Frontend Craft** — https://github.com/nattergabriel/frontend-craft | A progressive-disclosure agent skill that combines design foundations, an evolving tell catalog and implementation craft. | Learning from a reference-first, context-aware approach to visual quality. | It is another project's skill and ruleset. Do not copy its wording or install extra agent instructions automatically. |

### Other useful current references

- **Unslop UI agency guidance:** https://unslopui.org/for-agencies — confirms the intended use is visual review of an authorized client page, not identifying its author.
- **Anthropic, Prompting for frontend aesthetics:** https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics — useful for prompting focused decisions about typography, color, motion and backgrounds rather than requesting a vague "modern" design.
- **Kill AI Slop:** https://killaislop.com — a practical visual and copy tell catalog.
- **Show HN design-pattern study:** https://www.adriankrebs.ch/blog/design-slop/ — a measured sample of submitted sites; useful for patterns and prevalence, not a universal estimate of the web.

## 3. What changed in the 2026 tell landscape

The tell catalog is perishable. Models and builders learn from criticism, so old tells migrate instead of simply disappearing.

### Earlier defaults that remain worth checking

- Indigo, violet and purple gradients used as the automatic "modern tech" palette.
- Gradient-clipped headline text and blurred glow orbs behind a centered hero.
- Untouched component-library defaults, generic Inter/Geist/Space Grotesk stacks and identical icon-in-a-box feature cards.
- Frosted glass panels, colored side stripes, diffuse shadows, excessive corner radius and nested cards without a hierarchy reason.
- Every section following the same hero / metric / feature-card formula.
- Perpetual fade-up, pulsing indicators, cursor spotlights, floating badges and identical hover motion.
- Generic marketing copy, fabricated statistics, duplicate logo rows, invented reviews and placeholder product screens.

### Newer or migrating defaults to check

- **Cream / beige "tasteful" palette:** warm cream, muted brown or terracotta, brass accents and soft paper textures can become a new generic startup costume when applied without brand evidence.
- **Editorial-serif hero costume:** oversized serif or italic display text paired with a cream background is not automatically original. Use it only when the product's editorial register justifies it.
- **The over-corrected minimalist page:** empty space, tiny labels, thin rules and a single restrained accent can still be a template when all content follows the same formula.
- **Bento-grid monoculture:** mixed-size rounded cards are still a repeated template when the content does not need them.
- **Devtool cosplay:** monospace display headings, fake terminal chrome, scanlines and status telemetry should belong to a real technical product or workflow.
- **New micro-pattern bundles:** tracked eyebrow labels over most headings, a single highlighted word inside every headline, identical card hover tuples, infinite duplicated marquees and repeated section structures.
- **Copy fingerprints:** rule-of-three adjectives, "whether you're..." framing, repeated contrastive slogans, stock openers and formulaic section closers.
- **Prompt residue:** unfilled placeholders, invisible Unicode artifacts, leaked chatbot citations or interface markup, fake bold Unicode, raw Markdown and internal instruction text.
- **Quality defects mistaken for style:** inaccessible contrast, dead CTAs, mobile collisions, missing focus states, content hidden after animation and forms with no failure feedback. These are real defects even when they do not reveal anything about authorship.

Do not respond to the migration by banning cream, serif type, monospace, dark themes, bento layouts or gradients. Choose them when the project's visual thesis supports them. The signal is unexamined accumulation and repetition, not the isolated technique.

## 4. Privacy and permission rules

- Scan your own site or a site whose owner explicitly authorized the test.
- Prefer local source scans, localhost browser scans and locally captured screenshots for unreleased work.
- Never submit authenticated dashboards, customer records, personal information, private admin screens, credentials, session tokens, unpublished client material or confidential designs to a third-party scanner.
- Before any remote scan or screenshot upload, inspect what the service fetches, stores, logs, shares and indexes. A public URL can still expose staging content, query parameters or internal resources.
- Before installing a browser extension, inspect its permissions, source availability, network calls, update history and declared data handling.
- Never enable optional LLM review or remote screenshot analysis without explicit authorization. A local deterministic scan and a cloud model review have different privacy boundaries.
- Do not add a paid service, account, API key, analytics or telemetry dependency to a project just to get an originality score.

## 5. Recommended review protocol

Use a small number of complementary checks. Running every detector produces noise and encourages score chasing.

1. **Read the brief and DESIGN.md.** Record the visual thesis, audience, content, real product constraints and intentional exceptions.
2. **Review the rendered page locally.** Use Playwright at mobile, tablet and desktop sizes. Inspect screenshots, computed styles, page rhythm, overflow, console errors and real interaction states.
3. **Run one deterministic detector.** Choose a source/browser tool that fits the project: for example Impeccable for source plus browser checks, Design Slop Cop for a compact headless scan, or slop-detect for versioned multi-axis output.
4. **Use a second opinion only when useful.** Pixelslop or Unslop UI may reveal a pattern the first scan missed. Use remote services only on authorized, non-sensitive pages.
5. **Classify each finding.** Record the exact matched element or text, why the rule fired, severity, whether it is intentional, the project's reason for keeping or changing it, and the proposed fix.
6. **Fix the cause, not the score.** Recompose a repeated section, replace generic copy with product facts, use real imagery, correct hierarchy or refine the component. Do not swap one cliché for another to lower a score.
7. **Re-scan with the same tool and ruleset version.** Confirm the visual change in the browser and verify that accessibility, responsiveness and existing behavior did not regress.

### Severity guide

| Level | Meaning | Action |
|---|---|---|
| **P0 · Real defect / integrity** | Dead controls, inaccessible interaction, severe layout breakage, fabricated proof, leaked private data or prompt residue. | Fix before release. |
| **P1 · Strong convergence** | Several independent default patterns repeated across unrelated sections with no product reason. | Revisit the direction and composition, not just colors. |
| **P2 · Unexplained default** | One prominent template choice or repeated component pattern that weakens the product identity. | Review against the visual thesis and simplify or adapt. |
| **P3 · Context-dependent** | A common style choice that may be right for the product. | Keep when the rationale is explicit and UX is sound. |
| **P4 · Intentional identity** | A deliberate, documented visual convention or a legitimate requirement. | Preserve it. |

A detector score is never the only release gate. Do not set a universal "AI score" threshold. Scores are not comparable across services or rule definitions unless their version and method match.

## 6. Required review report

For significant work, report:

- **Tool and version / definitions date:** exactly which detector and ruleset were used.
- **Evidence:** matched rules, screenshots, computed-style evidence or exact text. Avoid unexplained scores.
- **False positives:** styles intentionally retained and why they fit the product.
- **Changes made:** the design cause fixed, not just the detector finding dismissed.
- **Regression checks:** viewport screenshots, accessibility, contrast, motion, console and interaction checks.
- **Unverified items:** anything not actually tested.

Never write "AI detected" or "human-made" as a factual conclusion from these tools. Use "visual default patterns observed" or "heuristic matches" instead.

## 7. Maintenance

Review this file at least quarterly and whenever a new detector or builder materially changes the pattern landscape. For every new tell, record its observed example, evidence source, false-positive cases, confidence, first-seen date and review date. Retire stale patterns rather than keeping an ever-growing ban list.

The stable rule is simple: make choices for the product, keep evidence for the review and let the visual system evolve with the work.
