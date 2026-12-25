# 13 · Mobile app UI design

A product-specific design and implementation guide for native iOS and Android apps, and cross-platform apps that behave like installed apps. Use it alongside the project's root `DESIGN.md`, [02 · Taste](02-taste.md), [08 · Craft](08-craft.md), [10 · Art direction](10-art-direction-originality.md), and [12 · Micro-interactions](12-high-craft-microinteractions.md).

This is not a universal app theme or a component kit. It defines how to research, structure, design and verify a mobile interface without sacrificing the product's identity or platform usability.

## 1. Start with the actual app

Before choosing a visual style, establish:

- The app's primary job, audience, use environment and frequency of use.
- The top user tasks, the order in which people perform them, and the decisions they need to make.
- The most important screens and the relationships between them.
- Whether the app is native iOS, native Android, shared/cross-platform, or a responsive website installed as a PWA.
- The supported device classes, operating-system versions, system navigation modes, accessibility needs and offline behavior.
- The established product identity and the existing component / state architecture.

Write a one-sentence visual thesis and a short screen inventory. Example: "A calm, precise training companion that makes today's session and next action obvious, while keeping progress detail one tap away." Avoid generic mood statements such as "modern, clean and premium."

Do not confuse a web layout that happens to fit a phone with a mobile app. Mobile app UI needs explicit decisions for navigation, touch, system bars, keyboard, platform conventions, lifecycle and app states.

## 2. Use Dribbble as visual research, not a specification

Start with the user's reference feed: [Dribbble · Mobile app search](https://dribbble.com/search/mobile-app). Narrow the search to the product's actual domain and screen type (for example, finance overview, media library, fitness session, photo editor, settings or onboarding). For a substantial project, inspect three to five useful references rather than collecting dozens of unrelated shots.

For each chosen reference, record:

| Observe | Ask |
|---|---|
| Screen hierarchy | What is seen first, and is that the right priority for this app? |
| Navigation | How are primary destinations, local tabs and back navigation distinguished? |
| Content density | How much information is visible before scrolling, and what earns the space? |
| Surfaces | Are cards, borders, separators and imagery grouping real content or just decoration? |
| Typography | Can the labels, values and supporting copy be scanned at actual phone size? |
| Interaction | What does a tap, swipe, hold, edit or destructive action do? Is the feedback clear? |
| System fit | Does the concept respect status bars, safe areas, gesture regions, keyboard and platform controls? |

Useful observations from the broad mobile-app feed include persistent, labelled navigation for a small set of main destinations; clear metric-to-detail hierarchy in dashboards; and content-led image or list regions where the content itself is the focus. Those are patterns to evaluate, not instructions to reproduce.

**Do not copy** a finished Dribbble screen, brand, illustration, product screenshot, icon set, typography pairing or exact component arrangement. Many shots are presentation concepts or device mockups, not tested production flows. Extract one useful principle, compare it with platform guidance and the product's real tasks, then create an original composition. Do not place the tilted phone mockup, decorative device frame or Dribbble artwork inside the shipped app.

Keep the reference URL, author / shot attribution when relevant, date reviewed, lesson taken and what was deliberately not copied in the project design notes. Check licenses before using any actual asset.

## 3. Map the app before drawing screens

Create a small information architecture:

1. **Top-level destinations** — the few areas users return to frequently.
2. **Local navigation** — tabs, filters or segments within one destination.
3. **Task flows** — create, edit, import, export, pay, clean, share or confirm.
4. **Supporting surfaces** — search, settings, permissions, help, account and detail views.

For each critical flow, map the starting point, action, result, cancel/back route and failure recovery. Do not bury frequent actions in settings or make users traverse a stack of screens to do a simple repeat task.

Define the screen states before styling: initial, populated, loading (only when there is a real wait), empty, offline, permission denied, partial permission, error, success, disabled, selected, saving and destructive confirmation where applicable. A beautiful default screen does not compensate for a broken empty state or a permission flow that strands the user.

## 4. Choose navigation from information architecture

Use persistent bottom navigation only when the app has a small set of equally important, frequently visited top-level destinations. On compact Android layouts, Material navigation bars typically expose three to five destinations; keep the set stable, labelled and directly navigable. See the [Material navigation-bar reference](https://m3.material.io/components/navigation-bar/overview).

- Do not use bottom navigation for one-off actions, filters, steps in a form or screens that are not true top-level destinations.
- With one or two destinations, use a simpler local tab or direct navigation pattern. With more destinations, consider a drawer, navigation rail or a platform-appropriate alternative.
- Keep the active destination unmistakable. Use an icon plus a short label when that improves recognition; do not rely on icon-only navigation without accessible names.
- Keep back navigation separate from top-level destination switching. Preserve predictable history and state when switching tabs.
- A floating action button is for one clear, frequent primary action, not a decorative centrepiece. It must not cover content or compete with navigation.
- Do not invent a custom floating dock because it looks good in a screenshot. Check its touch area, bottom safe area, system gesture conflicts, scroll behavior, contrast and discoverability.

For larger windows, do not stretch a phone bottom bar across a tablet or desktop canvas by default. Adapt to the project's navigation model with a rail, sidebar, split view or wider content grid when that is more usable.

## 5. Design for real device geometry

Build mobile layouts from the available content area, not from a single mockup dimension.

- Handle notches, camera cutouts, status bars, gesture navigation, three-button navigation, home indicators, rounded corners and system overlays.
- Backgrounds may extend edge-to-edge, but text, tappable controls and critical content must respect the relevant safe-area / window insets.
- Never place an app button, bottom dock, scroll target or destructive control under the OS navigation area or system gesture region.
- Reserve bottom content space for persistent navigation and the system bar. The last row must remain reachable and fully visible.
- Use the operating system's actual insets / safe-area APIs; do not hard-code a fixed bottom padding that only works on one phone.
- Account for keyboard / IME appearance, resize or pan behavior, focus movement, validation messages and the return path after submission.
- Handle landscape, split-screen, foldables and tablet windows when the product claims to support them. Reflow content; do not merely scale a portrait screenshot.

Platform references: [Android edge-to-edge design](https://developer.android.com/design/ui/mobile/guides/layout-and-content/edge-to-edge), [Android window insets](https://developer.android.com/develop/ui/compose/system/insets) and [Apple Human Interface Guidelines · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).

## 6. Touch, text and accessibility

Design for a thumb, variable dexterity, screen readers and user-controlled text scaling.

- Aim for at least **48 × 48 dp** Android touch targets, with around 8 dp of separation where practical. An icon can look smaller as long as its actual hit area is large enough. [Android touch-target guidance](https://support.google.com/accessibility/android/answer/7101858).
- Aim for the iOS default **44 × 44 pt** control size. Keep enough separation to prevent adjacent actions being tapped accidentally. [Apple accessibility guidance](https://developer.apple.com/design/human-interface-guidelines/accessibility).
- Make hit areas match the visible affordance. Do not create overlapping invisible touch regions or rely on precision tapping.
- Support Dynamic Type / font scaling. Test the largest useful text setting; allow labels to wrap and layouts to grow instead of clipping or silently shrinking text.
- Use readable body text and adequate line height. Reserve small metadata styles for genuinely secondary information; do not make essential instructions, prices, units or errors tiny.
- Maintain contrast in light and dark themes. Do not communicate selection, error, progress or success through color alone.
- Give controls meaningful accessible names, roles, selected / checked states and hints where needed. Announce important async results and validation errors.
- Preserve logical screen-reader focus order. Keep decorative imagery out of the accessibility tree and provide useful descriptions for meaningful images.
- Respect system font, display size, bold-text, contrast and reduced-motion settings where the platform provides them.
- Provide a non-gesture way to perform important actions. Swipes may speed up a flow but must not be the only way to act.

Target WCAG 2.2 AA where applicable, plus the platform's own accessibility conventions. Do not treat a passing automated audit as proof of a usable app.

## 7. Establish screen composition and hierarchy

A strong screen makes the current location, primary content and next action obvious.

- Give each screen one primary job and one clear focal point. Put the most useful information first.
- Use lists for repeated records, forms for structured input, detail layouts for one object's attributes, and dashboards only when comparison or status monitoring is the actual job.
- Group related content with spacing, alignment and restrained separators before adding more cards.
- Use cards when they create a useful boundary, hierarchy or independent action. Avoid nesting cards or wrapping every section in the same rounded rectangle.
- Vary density according to the task. A media gallery can be image-led; settings should be scannable; a dashboard should prioritize the few metrics that affect a decision.
- Use concise labels and explicit actions. "Clean metadata" is clearer than an internal parser or container term; technical detail can remain available in an optional explanation.
- Keep the primary action in a stable, reachable location. Separate destructive actions from routine actions and label the consequence.
- Avoid long rows of icon-only controls, tiny metadata, horizontally overflowing tables, clipped titles and stacked badges.
- Make search, filter, sort and selection state visible when they change the result set.

Dribbble-quality composition should survive real data: long filenames, translated labels, zero values, unusually large values, missing images, no results, large collections and user-generated content.

## 8. Define components and interaction contracts

In the project's `DESIGN.md`, document the key components and their states:

- App bars, bottom navigation / tabs / rails, list rows and section headers.
- Primary, secondary, quiet and destructive buttons.
- Text fields, search, selection controls, sliders, date / time pickers and permission prompts.
- Cards, media tiles, charts, progress, dialogs, sheets, menus and snackbars / banners where needed.
- Loading, empty, offline, error, success, disabled and selected states.

Specify for each important component: purpose, anatomy, token use, min touch size, focus / pressed / disabled / error state, accessibility semantics, behavior on narrow screens and behavior under large text. Prefer native platform components where they improve familiarity and accessibility; a shared visual language does not require identical platform implementation.

Every apparent control must work. Define tap, long-press, swipe, drag, back, dismiss, cancel, undo, retry and keyboard behavior where relevant. Provide clear pressed feedback without blocking the action. Destructive operations should explain what will happen and offer a safe cancel or undo path when feasible.

## 9. Use motion as feedback

Use motion to explain hierarchy, continuity, navigation, selection or completion. Keep transitions brief and purposeful. Use platform-consistent navigation transitions and subtle press feedback; reserve elaborate spring or shared-element effects for interactions that benefit from them.

- Do not animate every card into view or make the interface feel like a Dribbble prototype.
- Do not delay an action to complete a transition.
- Loading indicators and progress must reflect a real operation.
- Avoid motion that causes content to move away from a finger during a gesture.
- Respect reduced-motion settings and provide an equally complete static state.
- Use haptics only for meaningful confirmation or direct manipulation, and respect platform conventions and user settings.

See [04 · Motion](04-motion.md) and [12 · High-craft micro-interactions](12-high-craft-microinteractions.md). Do not implement the ten examples as a checklist.

## 10. Theme and visual consistency

The product's `DESIGN.md` governs mobile UI as well as web and desktop surfaces.

- Reuse the same semantic color, typography, spacing, radius and motion tokens wherever the design system intends parity.
- Define platform-specific measurements in their correct units (dp, pt, sp or platform-native equivalents); do not copy CSS pixel values as if they were physical units.
- Light and dark themes need independent contrast checks. Respect system appearance when appropriate and avoid mixing custom theme colors with default system surfaces.
- Define clear roles for display, body, label, caption and numeric data typography. Use tabular numerals for values that need to compare or update in place.
- Use a consistent icon family and stroke / fill treatment. Do not mix platform icons, emojis and unrelated pictograms.
- Use real app assets, actual product screenshots or licensed imagery. Label concept screens and unfinished features honestly.

Do not make every app AMOLED black, pastel, glassy, gradient-heavy or card-based. Use the existing product identity and its users' context to choose a visual direction.

## 11. Implementation boundaries

Before adding dependencies or replacing components, inspect the platform stack and current architecture.

- Prefer native controls and system APIs for navigation, status / navigation bars, permissions, keyboard, pickers, accessibility and haptics when that yields expected behavior.
- In a shared-code app, share product tokens, business logic and reusable patterns where practical, but allow platform-specific presentation where conventions differ.
- Avoid shipping browser-style alerts, raw system dialogs with confusing technical copy, dead settings rows, decorative placeholders or inert navigation.
- Keep permission requests contextual. Explain why a permission is needed, handle denial and partial access, and let the user continue where possible.
- Do not add backend services, telemetry or third-party SDKs to solve a visual problem. Follow the product's privacy and architecture rules.
- Preserve user data across updates and process restarts. Confirm before actions that can remove or overwrite it.

## 12. Prove the interface on devices

For a meaningful mobile-app change, test an emulator or physical device rather than relying only on a website screenshot.

Minimum review matrix:

| Test | What to verify |
|---|---|
| Compact phone | Main flow fits; no clipping, tiny text or horizontal overflow. |
| Larger phone | Layout uses space well without stretching every control. |
| Large text | Labels, buttons, dialogs and navigation remain usable. |
| Light and dark | Contrast, status-bar icons, surfaces and selected states remain clear. |
| System navigation | Android gesture and three-button modes; iOS home indicator and safe areas where supported. |
| Keyboard | Focused field stays visible; actions and validation remain reachable. |
| Permissions | Allow, deny, partial access, revoke and return-to-app paths. |
| Screen reader | Names, roles, state, reading order and async announcements. |
| Rotation / resizing | Supported orientations, split-screen, foldable or tablet behavior. |
| No motion | The complete flow remains understandable with reduced motion. |
| Data extremes | Empty, long, missing, large and error-prone content. |

Also test actual tap targets, touch conflicts near system gestures, back behavior, scrolling at the bottom, modal / sheet dismissal and recovery after interruptions. Capture screenshots for important screen states and inspect them at their native display size. Record device, OS, density / font scale and test result. If physical-device testing is unavailable, state exactly what was checked in emulator or source and what remains unverified.

## 13. Review checklist

- [ ] Product-specific visual thesis and screen inventory are documented.
- [ ] Dribbble references informed a design decision; no reference screen or asset was copied.
- [ ] Root `DESIGN.md` defines tokens and key mobile components.
- [ ] Navigation reflects the information architecture and remains consistent.
- [ ] System bars, safe areas, gesture regions, cutouts and keyboard are handled.
- [ ] Touch targets meet platform guidance; text scaling and screen readers are supported.
- [ ] All primary controls work and all important screen states exist.
- [ ] Light / dark, loading / empty / error and destructive states are reviewed.
- [ ] Motion is purposeful and reduced-motion-safe.
- [ ] Compact phone, large text and real device / emulator checks are recorded.
- [ ] Privacy, permission and data-preservation behavior remain intact.

## Definition of done

The mobile interface feels like the same product as its other surfaces, but behaves like a well-designed mobile app. The actual tasks are obvious, system UI never obscures controls, touch and text are comfortable, all important states work, the design remains distinctive without copying references, and device-level checks support every claim made.
