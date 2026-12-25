A mobile stepper whose step content can be swiped like pages. The app has no stepper today, so this is extrapolated from the theme; confirm before first use.

Part of the stepper family: `Stepper` (horizontal, with error and optional states), `StepperVertical`, `StepperClickable`, `StepperMobile`, `StepperScroll` and `StepperSwipe`.

## Swipe gesture on mobile

On phones the compact stepper's step content can be swiped sideways like pages, as a shortcut. It never replaces the Back and Next buttons.

- **Gesture:** a horizontal swipe on the step body moves to the next step (swipe left) or the previous one (swipe right). Commit when the drag passes about 40% of the width or the velocity is high; otherwise snap back. Vertical scrolling has priority: ignore swipes whose angle is steeper than about 30 degrees, and never start one on a slider, map, chart or text field (use `touch-action: pan-y` on the body only).
- **Affordance:** the next step's card peeks in at the edge (about 24px, 70% opacity, `surface`), the progress dots show where you are, and a 12px `text-secondary` hint says "Swipe or press Next"; while dragging past the threshold a polite live line reads "Release to go to Add notes" and the card gets a 2px `primary` ring.
- **Never swipe forward past a step that fails validation or is locked:** the card resists (rubber-band to about 24px), then returns, and the step shows its error as usual (`FormValidation`). Optional steps can be swiped past; swiping back always works and keeps entered values.
- **Alternatives are mandatory:** Back and Next stay visible at 44px height, steps are reachable from the header sheet, and a keyboard or switch user gets the same navigation without gestures (arrow keys on the step region are optional, never the only route). Do not use swipe for destructive actions or to submit.
- **Motion:** the slide follows the finger and settles in about 200 ms; under `prefers-reduced-motion: reduce` it changes steps with no slide (a cross-fade at most), and the peek stays. Haptic feedback, if used, is a single light tick on commit.
- Move focus to the new step's heading after the change and announce "Step 4 of 5: Add notes"; if iOS Back or Android system gestures conflict at the screen edges, keep a 20px dead zone at each edge.

See `Stepper` for the base states (done, current, upcoming, error, optional), which all variants share.
