A stepper in a column, with a description under each title. The app has no stepper today, so this is extrapolated from the theme; confirm before first use.

Part of the stepper family: `Stepper` (horizontal, with error and optional states), `StepperVertical`, `StepperClickable`, `StepperMobile`, `StepperScroll` and `StepperSwipe`.

## Vertical orientation and descriptions

Use `el-steps direction="vertical"` when labels are long, when there are more than 5 steps, in a side `Drawer`, or on phones, where the horizontal stepper would crowd.

- **Layout:** circles 32px in a left column joined by a 2px vertical line (`primary` after a done step, `border` otherwise) with the text column beside them: title 14px 500 `text-primary`, description 13px `text-secondary` below it. 14px between circle and text, 22px between steps.
- **Descriptions:** one short line saying what the step collects or its outcome ("Joined FarmNet at 2.4 GHz"); the current step's title is 600 in `primary`, upcoming ones are `text-secondary` 400, and an errored step's title and description turn `danger` with the fix in the description.
- **States** are the same as the horizontal stepper (done tick, current ring, error `!`, optional dashed and labelled "Optional") and are never colour alone.
- The description of upcoming steps may be hidden on phones to save height, except for the current and errored steps. Show descriptions in horizontal steppers only when there is room under each label (one line, centred).
- Semantics: an ordered list; `aria-current="step"` on the current item; the accessible name joins title, state and description ("Connect Wi-Fi, error: Password rejected").

See `Stepper` for the base states (done, current, upcoming, error, optional), which all variants share.
