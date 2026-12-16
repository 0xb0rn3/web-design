# 04 · Motion & interaction

Motion should feel inevitable, not decorative. Synthesized from Emil Kowalski's animation skill
and Apple's fluid-motion principles (see [resources](../resources.md)).

## What to animate
Search the UI for the few places motion genuinely helps, and **animate only those**:
- **State changes** the user causes — open/close, expand/collapse, toggle, add/remove.
- **Continuity** — an element moving from A to B (shared-element, list reorder) so the eye keeps track.
- **Feedback** — a press, a successful action, a value updating.
- **Entrance** for content that just arrived and needs a beat to be noticed — sparingly.

Do **not** animate: everything on scroll, decorative loops, things the user did not trigger, or
motion that delays the task. When in doubt, cut it.

## How to animate (the craft)
- **Curve**: default to ease-out for things entering/responding (fast start, gentle settle); ease-in
  for things leaving. Reserve spring for playful, physical moves. Avoid linear except for continuous
  loops (spinners, marquees).
- **Duration**: short. ~120–200ms for small UI (hover, toggle, press); ~200–320ms for larger moves
  (panel, modal, page section). Longer feels sluggish; too short feels janky.
- **Property**: animate `transform` (translate/scale) and `opacity` — they are cheap and smooth.
  Avoid animating layout properties (width/height/top/left) in hot paths.
- **Distance**: small. A few px of travel reads as refined; large slides read as slop.
- **Stagger**: for a list, a tiny per-item delay (~20–40ms) gives life without a parade.

## Interaction feel
- Every interactive element has a visible **hover**, **focus-visible**, and **active/pressed** state.
- Keep latency honest: reflect the real state; do not fake progress with a perpetual pulse.
- Match the system's motion tokens (durations/easings live in `DESIGN.md`), so motion is consistent.

## Accessibility
Respect `prefers-reduced-motion: reduce` — drop or shorten non-essential motion, keep essential
continuity as an instant state change. Never gate meaning behind an animation.

## High-craft interaction patterns

Use [12 · High-craft micro-interactions](12-high-craft-microinteractions.md) as the implementation catalogue. These patterns are options, not a checklist to force onto every page. Choose only those that clarify state, improve control feedback or preserve spatial continuity; match their character to the product and keep the interface useful with motion disabled.

## Review
Build **two or three genuinely different** versions of a key interaction and compare them live;
pick the one that feels right, not the first that works. Then audit the codebase for motion that
violates the rules above and remove it.
