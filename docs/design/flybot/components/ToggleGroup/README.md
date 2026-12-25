Mode toggles for the same data (hour/day/month, grid/single): `el-segmented` or `el-radio-group` with `el-radio-button`.

- Exactly one option is always selected; 2 to 4 short labels. More options belong in a `Select`.
- Segmented: `fill-light` track, selected item `primary` with `on-primary` text and weight 600. Radio buttons: joined 1px `border` buttons, selected one filled `primary`.
- Selected state is shown by fill and weight, so it does not rely on colour alone.
- Keyboard: arrows move and select; the group is `role="radiogroup"` with a label. Changing the toggle updates the view at once.