A compact stepper for phones: a one-line header and a bottom sheet with all steps. The app has no stepper today, so this is extrapolated from the theme; confirm before first use.

Part of the stepper family: `Stepper` (horizontal, with error and optional states), `StepperVertical`, `StepperClickable`, `StepperMobile`, `StepperScroll` and `StepperSwipe`.

## Compact mobile layout

Below 768px the horizontal strip no longer fits labels; collapse it to a single header and show everything else on demand.

- **Header row (one line of context):** a 40px progress ring (`border` track, `primary` arc, "3/5" inside at 12px 600) or, when space is tight, a segmented bar of equal 4px pills (`primary` for done and current), then the current step's title 15px 600 and "Next: Add notes (optional)" or "Step 3 of 5" in 13px `text-secondary`. Always shows the same count as text, so the ring is not the only signal.
- **All steps on demand:** the header is a button (`aria-expanded`); tapping opens a bottom sheet (`Drawer` `btt`, 16px top radius, grab handle) with the vertical stepper and descriptions. Done steps are links to go back; errored steps are marked `!` in `danger` with the fix. Close with the handle, a swipe or Escape; focus returns to the header.
- **Footer:** Back and Next full width side by side at 44px minimum height (touch target), stuck to the bottom of the viewport above the safe area; the last step's primary button names the outcome. Optional steps show a quiet "Skip" text button.
- **Errors and optional steps** keep the same wording and icons as desktop; a failed Next shows an inline `Alert` at the top of the step and moves focus to the first invalid field.
- Respect `prefers-reduced-motion: reduce`: the ring and bar update without animating and the sheet appears without sliding. Layout is chosen by container width, not device type, so a narrow dialog on desktop uses it too.

See `Stepper` for the base states (done, current, upcoming, error, optional), which all variants share.
