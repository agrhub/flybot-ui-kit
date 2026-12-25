Multi-step flows such as adding a camera or the first-run tour, with `el-steps` (`align-center`, `finish-status="success"`). Extrapolated from the theme; the current app has no stepper page, so confirm before first use.

- Done steps fill `primary` with a check and `on-primary` mark; the current step has a `primary` ring and 600 label; upcoming steps sit on `border` with `text-secondary` labels (4.5:1).
- Connector lines are 2px: `primary` once passed, `border` after.
- Keep to 3 to 5 steps with one or two word labels; the current step carries `aria-current="step"`.
- Back is a default button, Next a primary one, bottom right.

## Error and optional states

- **Error:** the step circle shows `!` with a `danger` ring and `danger` label (600), and a 12px `danger` message under it ("Password rejected"); never colour alone. The connector line after an errored step stays on `border`, so progress does not look complete. When the user can still reach later steps, add a `danger` `Alert` below naming the step and the fix; on a failed Next, keep them on the current step and mark it errored. The step is a link or button back to the fix, and focus moves to the first invalid field.
- **Optional:** the label carries the word "Optional" (12px `text-secondary`) beneath it. A skipped optional step has a dashed `border` circle and reads "Optional, skipped"; a completed one is a normal done step. Optional steps never block Next, and the footer offers "Skip" as a quiet text button beside Next.
- **Order of states:** done, current, error, skipped, upcoming; only one current step. Done steps stay reachable; skipped and upcoming ones become reachable once the previous required step is done.
- Text and ring colours meet 4.5:1 and 3:1 in both themes (`danger` is lighter in dark mode); expose state in the accessible name ("Wi-Fi, error: Password rejected", "Notes, optional") and keep `aria-current="step"` on the current one.

## Variants

- `StepperVertical`: long labels, more than 5 steps, side panels, descriptions.
- `StepperClickable`: free movement between completed steps, with a progress summary.
- `StepperMobile`: compact one-line header and bottom sheet below 768px.
- `StepperScroll`: a scrolling strip for 7 to 11 steps.
- `StepperSwipe`: swipe between steps on touch devices, never the only route.
