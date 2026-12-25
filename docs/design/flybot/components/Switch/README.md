Immediate on/off settings with `el-switch` (alerts, quiet hours, integrations).

- 40 x 22px pill: on = `primary` track with an `on-primary` knob; off = `text-secondary` track with a `surface-raised` knob, so the track is distinguishable from the page (3:1) in both themes.
- Label beside it and a text state ("On"/"Off") where meaning could be unclear; the switch is not colour alone, since the knob moves.
- Takes effect at once. If the change needs a Save, use a `Checkbox`.
- Focus: 2px `primary` ring with a gap; Space toggles; `role="switch"` with `aria-checked`.