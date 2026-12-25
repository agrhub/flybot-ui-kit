Forms use Element Plus `el-form` with `label-position="top"` and `el-form-item` around `el-input`, `el-select`, `el-date-picker`, `el-input-number` and `el-switch`.

- Labels 14px `text-regular`, above the field. Fields use `radius-xl`, 1px `border`, `surface-raised` fill; placeholders `text-secondary` (4.5:1).
- Focus: border and 1px ring in `primary`. Error: `danger` border plus a 12px message below, never colour alone.
- Two columns on desktop, one on phones. Mode toggles use `el-segmented` or `el-radio-button`; on/off uses `el-switch` with a text state.
- Consumer supplies: i18n labels, validation rules, and the form model.