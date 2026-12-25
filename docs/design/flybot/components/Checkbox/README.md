Independent yes/no choices and multi-select lists with `el-checkbox` / `el-checkbox-group`.

- 16px box, `radius-sm`, 1px `border`; checked fills `primary` with an `on-primary` tick (deep green ink in dark mode); indeterminate shows a dash for partly selected groups.
- Label 14px beside the box and part of the click target. Focus: 2px `primary` ring with a gap.
- Use `el-switch` for immediate on/off settings and a checkbox for choices applied on Save.
- Disabled at 50% opacity with the label still readable; explain why nearby.