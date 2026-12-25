# Resources

The public design-for-AI resources this skill set synthesizes. Read the source when you lean on a skill; credit it. Our skills are our own actionable distillation, not copies.

## DESIGN.md methodology & catalogs
- **awesome-design-md** — https://github.com/VoltAgent/awesome-design-md
  A curated collection of DESIGN.md files extracted from real developer-focused websites (Stripe, Linear, Vercel, Raycast and others). Use references to learn structure, then author a product-specific system.
- **getdesign.md** — https://getdesign.md/
  A catalog of analyzed design systems and a service to generate a custom DESIGN.md.
- **Google Stitch** — https://stitch.withgoogle.com/
  Original product context for the DESIGN.md approach.

## Taste, art direction & frontend quality
- **Anthropic: Prompting for frontend aesthetics** — https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
  Guidance for making explicit decisions about typography, color, motion and backgrounds rather than asking for a vague "modern" page.
- **Taste Skill** — https://www.tasteskill.dev/
  Brief inference, design-system mapping, dark-mode work and a pre-flight review.
- **Impeccable** — https://impeccable.style/slop/
  A design vocabulary and toolset for critique, source / browser detection and design-system checks.
- **Frontend Craft** — https://github.com/nattergabriel/frontend-craft
  A progressive-disclosure skill that synthesizes tell catalogs, design foundations and craft.
- **Signs of AI Design** — https://github.com/febbhav/signs-of-ai-design
  An 85-tell field guide with reliability and false-positive notes; use as a living reference, not an authorship detector.
- **DefiTanjiro/AI Slop Detector** — https://github.com/DefiTanjiro/ai-slop-detector
  A Claude Code / Codex skill with 190 numbered patterns and a smaller static source scanner; use for reference and local source review.
- **Anti-AI Slop** — https://github.com/muris11/anti-ai-slop
  A multi-agent skill taxonomy; useful as a cross-check, not as a bundle to install blindly.

## Visual tell scanners checked 16 December 2026
- **Pixelslop** — https://github.com/gabelul/pixelslop
  Playwright-based browser review, three viewports, computed styles, contrast, 25 design patterns, five quality pillars and eight personas.
- **Design Slop Cop** — https://github.com/AdrianKrebs/design-slop-cop
  Open-source headless-browser scanner with 14 deterministic patterns and a small labeled-evaluation workflow.
- **slop-detect** — https://github.com/ravidsrk/slop-detect
  Versioned Chromium scanner and CLI. The 2026.11 public catalogue lists 45 design and 26 copy patterns plus separate craft, design-system and AEO checks. Its own calibration notes say broader held-out live validation is still pending.
- **Slop Detector** — https://github.com/hayattcodes/Slop-Detector
  Chrome extension and CLI; local deterministic rules with optional screenshot analysis through Claude. The optional screenshot mode is an external data transfer.
- **Unslop UI** — https://unslopui.org/
  Public URL / screenshot check for eight visual defaults. Its agency guidance says it measures the look, not authorship.
- **LumioGuard Tools** — https://github.com/lumioguard/lumioguard-tools
  Public multi-page Slopmeter, Leakpeek security check and Citecheck crawler-readability check. Slopmeter parses HTML and may mark incomplete client-rendered crawls provisional; it is not equivalent to a rendered-browser audit.
- **Is This AI Slop? / Slop Lab** — https://github.com/davidcjw/is-this-ai-slop
  Small server-side HTML heuristic; no JavaScript rendering. Its own README calls it a heuristic toy, not a tribunal.

## Evidence and community discussions
- **Adrian Krebs, "Scoring Show HN submissions for AI design patterns" (20 Apr 2026)** — https://www.adriankrebs.ch/blog/design-slop/
  A Playwright / deterministic DOM study of 1,590 Show HN pages; useful for a sample of pattern prevalence, not a claim about all websites or proof of authorship.
- **Kalka human-judgement benchmark discussion (18–27 Nov 2026)** — https://www.reddit.com/r/ClaudeDesign/comments/1xzct7f/anyone_want_to_help_me_test_a_is_this_ai_slop/
  Reported 435 participants, 60 countries and about 5,400 judgements on 1,207 sites; overall match with reference answers was 66% on labeled screens. Self-selected Reddit sample; useful as a caution about subjectivity, not a representative benchmark.
- **Signs-of-AI-Design discussion (22 Jul 2026)** — https://www.reddit.com/r/SideProject/comments/1v3tj5u/i_built_an_ai_design_slop_detector/
  Community feedback emphasizes that individual tells decay and should be weighted by reliability and false-positive risk.
- **False-positive discussion (4 Sep 2026)** — https://www.reddit.com/r/UI_Design/comments/1w70kqb/question_about_websites_looking_like_ai_slop/
  Practitioners distinguish a single conventional design choice from the repeated, thoughtless combination that produces template sameness.
- **Hierarchy discussion (29–30 Oct 2026)** — https://www.reddit.com/r/UI_Design/comments/1xifkp9/what_is_it_about_aidesigned_interfaces_that_makes/
  Specific feedback about uniform spacing, equal-weight cards, repeated section recipes, badges without meaning and weak hierarchy.

Reddit is self-selected qualitative evidence, not a statistical source. Keep date, sample, method and limits alongside any numbers.

## Motion
## Mobile app UI references
- **Dribbble · Mobile app search** — https://dribbble.com/search/mobile-app
  A changing visual-inspiration feed for discovering screen composition, navigation, information hierarchy, dashboard density and app-specific interaction concepts. Treat shots as concepts to critique, not tested UX specifications or assets to copy.
- **Apple Human Interface Guidelines · Accessibility** — https://developer.apple.com/design/human-interface-guidelines/accessibility
  Platform accessibility conventions, including iOS control sizing and mobility considerations.
- **Android Developers · Edge-to-edge design** — https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge
  System bars, cutouts, gesture regions and safe placement of interactive content.
- **Android Developers · Window insets (Compose)** — https://developer.android.com/develop/ui/compose/system/insets
  Technical reference for system UI, display cutouts and insets.
- **Android Accessibility · Touch target size** — https://support.google.com/accessibility/android/answer/7101858
  Guidance for touch target dimensions, spacing and testing.
- **Material Design 3 · Navigation bar** — https://m3.material.io/components/navigation-bar/overview
  Guidance for small-window top-level destinations and navigation-bar usage.

- **Emil Kowalski — Skill** — https://emilkowal.ski/skill
  Interaction craft: identify where motion helps, choose appropriate curves and durations, compare variants and audit existing motion.

## Testing
- **Playwright** — https://playwright.dev
  Browser automation used to render, screenshot and assert that the built page works at mobile, tablet and desktop sizes.

## Vendored references
- **Taste Skill** — vendor/taste-skill/ (see its upstream README and license before adapting its material).
- **ui-skills.com** — source for skills/08-craft.md: aspect ratio, nested radii, touch targets, readable wrapping, tabular numbers and visible focus.

The tool and pattern catalog is reviewed as a snapshot, not a permanent truth. See [11 · detector guidance](skills/11-visual-ai-tell-detection.md) for tool selection, methodology and limits.
