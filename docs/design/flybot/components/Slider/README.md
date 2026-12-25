Pick a number within a range with `el-slider`, paired with a visible value; use `el-input-number` when precision matters.

- Track 6px, `fill-light` with a 1px `border`; filled part and knob border `primary`; knob 18px on `surface-raised`.
- Always show the current value and the min/max (12px `text-secondary`) so it works without seeing the colour or dragging.
- Keyboard: arrows step, Home/End jump; knob is `role="slider"` with `aria-valuenow`. Make the touch target at least 36px on phones.
- Set a sensible `step` and unit in the label.