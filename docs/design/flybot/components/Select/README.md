Pick one (or several) from a list with `el-select`, inside an `el-form-item` with a top label; shares field styling with `FormInputs`.

- Field: `radius-xl`, 1px `border`, `primary` border and 1px ring when open; placeholder `text-secondary`.
- Panel: `surface-raised`, `radius-xl`, `shadow-soft`; options 14px `text-regular`, hover `fill-light`, selected `primary` 600, disabled `text-muted`.
- Use for more than 5 options; use `el-segmented` or radio buttons for 2 to 4. Add `filterable` beyond about 10 and `clearable` when empty is valid.
- Keyboard: arrows move, Enter selects, Escape closes. Selected value is visible text, not colour alone.