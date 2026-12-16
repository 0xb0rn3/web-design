# 12 · High-craft micro-interactions

A catalogue of ten interaction patterns for interfaces that need precise, tactile feedback. These are **design options, not a global mandate**: use the smallest set that improves comprehension or control. A quiet editorial site may need only a gliding tab and a refined button press; a rich application may justify more.

The goal is deliberate physicality, not motion for its own sake. Keep movement short, restrained and tied to a real state change. Preserve each product's visual identity.

## Physics and implementation principles

- Prefer a spring simulation for spatial movement, compression, release and shared-element continuity. A useful starting range is stiffness 350–520, damping 26–38, mass 0.7–1; tune by feel and element size. Avoid large overshoot.
- If using Framer Motion, use its spring transition and shared `layoutId` support where appropriate. Do not add Framer Motion solely to animate one tiny control when CSS or the existing stack can do it cleanly.
- CSS transitions are acceptable for simple states. Use a physically plausible `linear()` curve only where browser support is acceptable; do not describe a generic ease curve as a spring.
- Animate transforms and opacity where possible. Avoid animating layout dimensions on every frame unless the layout engine or measured performance makes it safe.
- Never fake task progress. Loading and success states must correspond to the actual operation lifecycle.
- Do not let motion delay navigation, form submission, error feedback or recovery.
- All interactions must remain understandable with animation disabled.

## The ten patterns

### 1. Toggle squash

On activation, briefly compress the thumb vertically and stretch it horizontally as it begins translating, then spring it back to its natural proportions at the end of travel. Keep the track state, accessible checked state and thumb position synchronized. The deformation should be subtle enough not to distort the control or imply an intermediate value.

**Use for:** switches with a clear on/off state.  
**Avoid:** applying it to every checkbox, radio or segmented control indiscriminately.

### 2. Hold-to-confirm

For destructive or consequential actions, require a deliberate press-and-hold. Show a radial or linear fill that accurately tracks elapsed hold progress, with slight scale tension while held and a crisp spring release on completion. Releasing early, pointer cancellation, loss of focus or pointer leaving the permitted target must cancel and smoothly reset progress.

Keep a keyboard-accessible equivalent (for example, focus plus Space/Enter hold with clear instructions) and a screen-reader announcement of the required action. Do not make holding the only accessible path. For genuinely high-stakes operations, retain a clear summary/confirmation step and offer a safe cancel path; the animation is not a substitute for informed consent. Avoid hold-to-confirm for routine actions.

### 3. Magnetic button

On fine-pointer desktop devices only, let a primary CTA and optionally its inner label move a few pixels toward the cursor within a tight bounded radius. Use pointer coordinates relative to the button, clamp displacement, and spring back to exact center on pointer leave or cancellation.

Disable on touch/coarse pointers, keyboard interaction, reduced motion and when the target is too small or close to other controls. Never let the visual magnetism change the button's hit area, cause layout shift or pull neighboring elements.

### 4. Tab and pill glide

Move one active background indicator between tab, segmented-control or navigation-pill positions using a shared layout animation (such as Framer Motion's `layoutId`). Animate position and width together so the indicator travels from the old selection to the new one rather than appearing independently.

Keep the semantic selected state immediate and correct. Support variable-width labels, wrapping/scrollable tab strips and RTL layouts. Do not animate an indicator behind controls that are not true mutually exclusive selections.

### 5. Skeleton handoff

Use skeletons only when content is genuinely asynchronous and the wait is long enough to warrant a placeholder. Keep skeleton geometry close to the final content to reserve space and prevent layout shift. Crossfade the real content in with a small vertical settle; remove the skeleton without a flash or double announcement.

Do not add skeletons to static content that renders immediately. Honor reduced motion by swapping states without the settle. Mark loading regions appropriately and avoid exposing decorative skeleton blocks as meaningful screen-reader content.

### 6. Button-to-progress

After a real submission begins, morph the action button into a compact loading pill or circular progress indicator while preserving its visual identity and location. On actual success, transition to a concise checkmark/success state, then return to the ready state only when the flow calls for it. On failure, restore an actionable control and show the error.

Prevent duplicate submissions, preserve the accessible name/status, and do not replace the button with an unlabelled spinner. Use determinate progress only when the operation provides a real measurable value; otherwise use an honest indeterminate indicator.

### 7. Origin-aware menu

Open dropdowns, popovers and context menus from the trigger's actual position using a matching `transform-origin` (or measured transform origin), with a restrained scale-and-opacity spring. Close toward the same origin where it helps spatial continuity.

Anchor the menu to its trigger across viewport edges and scrolling. Respect collision handling, focus management, Escape, outside-click behavior and reduced motion. Do not let the animation interfere with menu focus or cause content to be clipped.

### 8. Search expand

Let a compact search icon or pill expand into a full input using a spring-driven width/shape transition. Shift adjacent header content without overlap or abrupt jumps. Move focus into the input at the appropriate moment, expose a clear close/cancel action, and preserve entered text when collapsing if that matches the product's search model.

On narrow screens, prefer a dedicated full-width row or overlay over squeezing navigation into unreadable space. Ensure the input has a persistent accessible label; placeholder text is not a label.

### 9. Velocity tilt

For draggable cards, carousels or interactive tiles where spatial manipulation is meaningful, apply a very subtle perspective tilt or skew proportional to pointer displacement or measured movement velocity. Clamp rotation tightly, use a spring to settle to neutral, and keep text and controls readable.

Disable for touch unless a real touch-gesture model is designed, for reduced motion, and for dense content or controls where tilt harms precision. Avoid scroll-listener-driven decorative tilt; velocity must be measured and throttled, not guessed. Never use tilt as the sole indication of selection or drag state.

### 10. Liquid heart / like state

On a favorite/like action, use a short multi-stage response: compression on tap, elastic overshoot, then a restrained fill/color transition and optional small particle/ring expansion. Keep particles sparse, brief and clipped to the icon's local area.

The visual state must match the actual saved/favorited state. Support un-favoriting, keyboard activation, accessible pressed state and reduced-motion fallback. Do not use this effect on every icon or action; reserve it for genuine affinity/favorite semantics.

## Choosing patterns by context

| Pattern | Strong fit | Usually avoid |
|---|---|---|
| Toggle squash | Preference switches, feature enablement | High-density forms with many toggles |
| Hold-to-confirm | Delete/reset, irreversible publish or revoke | Routine submit, navigation, frequent actions |
| Magnetic button | Desktop landing-page primary CTA | Mobile, dense app toolbars, touch |
| Tab/pill glide | True tabs, segmented selection, nav pills | Links that navigate to unrelated pages |
| Skeleton handoff | Remote data, lazy media, slow search results | Static pages and instant local content |
| Button-to-progress | Network submission, export, upload | Actions with no wait or progress lifecycle |
| Origin-aware menu | Menus, popovers, anchored panels | Full-screen route transitions |
| Search expand | Compact desktop headers and toolbars | Narrow headers with no room to expand |
| Velocity tilt | Gallery tiles, draggable visual objects | Text-heavy cards, forms, accessibility-critical controls |
| Liquid heart | Favorites, likes, saved items | Generic buttons or destructive actions |

## Accessibility and resilience gate

Before shipping any pattern:

1. Test keyboard-only operation, visible focus, screen-reader name/state and cancellation.
2. Test touch without hover assumptions; provide equivalent controls and gestures.
3. Test `prefers-reduced-motion: reduce`: remove squash, magnetic pull, tilt, particles and spring travel; preserve state changes and clear feedback.
4. Ensure color is not the only state signal, and maintain contrast throughout animated color changes.
5. Check 200% zoom, narrow viewport, RTL where relevant, and pointer cancellation.
6. Verify the interface remains fully usable when animation code fails or is disabled.
7. Measure performance on a modest device; avoid layout thrashing, unbounded particles and continuous animation.

## Review checklist

- [ ] Each animation communicates a real state, relationship or action.
- [ ] Spring tuning feels controlled, not bouncy for its own sake.
- [ ] No fake progress, hidden delay or blocked input.
- [ ] Motion does not shift layout unexpectedly or obscure content.
- [ ] Reduced-motion and no-animation modes remain complete.
- [ ] Keyboard, screen-reader and touch behavior are equivalent.
- [ ] Patterns are selected individually for this product, not copied as a bundle.
