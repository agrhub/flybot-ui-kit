A multi-step form in one card or `Dialog`: `Stepper` on top, the current step's fields in the body, Back and Next in the footer. Use for setup flows (add camera, first-run); a short form stays on one page. The app has no wizard today, so this is extrapolated and should be confirmed.

- Title restates progress ("Step 2 of 4: Connect Wi-Fi"), 16px 600. One idea per step, 3 to 5 steps.
- Footer separated by `border-light`: Back (default button) left, Next (primary) right; the last step's primary says what happens ("Add camera"). Back never loses entered data.
- Validate the current step on Next (see `FormValidation`); do not allow jumping ahead past an invalid step, but completed steps may be revisited.
- Moving between steps moves focus to the step title; the stepper carries `aria-current="step"`. Warn before closing with unsaved input.
- Phones: the stepper collapses to "Step 2 of 4" with the title.