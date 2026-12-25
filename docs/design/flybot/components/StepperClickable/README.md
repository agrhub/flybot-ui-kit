A stepper whose completed steps can be reopened, with a progress summary above it. The app has no stepper today, so this is extrapolated from the theme; confirm before first use.

Part of the stepper family: `Stepper` (horizontal, with error and optional states), `StepperVertical`, `StepperClickable`, `StepperMobile`, `StepperScroll` and `StepperSwipe`.

## Clickable steps and progress summary

For longer setup flows, let people move between steps and see how far along they are.

- **Summary header:** flow name 15px 600 and a right-aligned count in `text-secondary` 13px ("Step 3 of 6, 50% complete"), above a 6px `ProgressBar` (`fill-light` track, `primary` fill). Count required steps only and say so when optional ones are skipped ("3 of 5 required steps done"). The bar is `role="progressbar"` with a label and `aria-valuenow`; the text carries the same value so it is not colour alone.
- **Clickable steps:** completed steps are interactive (link or button): underlined label in `text-primary`, a `primary-light-8` halo on hover and focus, 2px `primary` focus ring with 4px offset, Enter or Space to go. The current step is not a link. Going back keeps entered values and returns to the same step on Next.
- **Locked steps:** upcoming steps behind an unfinished required step are not clickable (`aria-disabled="true"`, 60% opacity, `not-allowed` cursor) with a hint explaining why; optional steps unlock with the step before them. When every earlier required step is done, upcoming steps may be opened directly.
- **Unsaved or invalid input:** leaving a step validates it (`FormValidation`); if it fails, stay and mark the step as an error rather than letting the user jump away. Confirm with a dialog only when leaving would lose input.
- **Tab order and announcements:** steps are in reading order; changing steps moves focus to the new step's heading and announces "Step 2 of 6: Wi-Fi" politely. On phones the summary replaces the horizontal strip, with the vertical list in a `Drawer`.

See `Stepper` for the base states (done, current, upcoming, error, optional), which all variants share.
