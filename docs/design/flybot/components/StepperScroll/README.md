A horizontally scrolling stepper for many steps. The app has no stepper today, so this is extrapolated from the theme; confirm before first use.

Part of the stepper family: `Stepper` (horizontal, with error and optional states), `StepperVertical`, `StepperClickable`, `StepperMobile`, `StepperScroll` and `StepperSwipe`.

## Horizontal scroll for many steps

From about 7 steps the labels no longer fit, but the flow still reads best as a strip. Let the strip scroll sideways instead of squeezing the steps, and keep the current one in view. For 12 or more steps prefer the vertical or compact layouts.

- **Fixed step width:** each step is a fixed 104px column (circle, label wrapping to two lines, optional hint); the strip is `width: max-content` inside an `overflow-x: auto` viewport with `scroll-snap-type: x proximity` and centered snap points. Never shrink circles or truncate labels with an ellipsis.
- **Edge cues without gradients:** round 32px arrow buttons on both sides (`border`, `surface-raised`; 40% opacity at the start and end) scroll by about three steps; a count line below ("Step 4 of 10") says where the user is. Do not use fades, which blend into the page.
- **Current step in view:** on load and on every step change, scroll so the current step is centered (`scrollIntoView({ inline: 'center', block: 'nearest' })`); smooth only when `prefers-reduced-motion: no-preference`, otherwise jump.
- **Keyboard and screen readers:** the viewport is a focusable region (`tabindex="0"`, `role="region"`, label "Steps, scrollable") with a 2px `primary` focus ring so arrow keys scroll it; each completed step stays tabbable, and the whole list is an ordered list so reading order and `aria-current="step"` are unchanged. Arrow buttons carry labels and never trap focus.
- **Pointer and touch:** native scroll with the thin scrollbar visible on hover; trackpad, shift + wheel and swipe all work; step links keep a 44px touch target on phones.
- Done, error and optional states look the same as the other layouts; an errored step scrolled out of view adds a `danger` dot on the arrow that leads to it, plus the usual summary `Alert` below.

See `Stepper` for the base states (done, current, upcoming, error, optional), which all variants share.
