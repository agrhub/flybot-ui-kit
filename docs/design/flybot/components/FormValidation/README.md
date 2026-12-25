Validation of `el-form` with `rules` on each `el-form-item`; messages through vue-i18n in both languages.

- Validate on blur and on submit, not on every keystroke before the user has left the field. Required fields are marked with `*` in `danger` and the word "required" in the label's accessible name.
- Invalid field: `danger` border, `aria-invalid="true"`, and a 12px message in `danger` below it, linked with `aria-describedby`. Messages say how to fix it ("Enter a number above 0"), not just that it is wrong.
- On a failed submit show one summary `Alert` ("Fix 2 fields to continue"), scroll to and focus the first invalid field.
- Valid fields stay quiet: no green ticks except for async checks such as a camera serial lookup. Helper text stays `text-secondary`.
- Server errors map to the field when known, otherwise to an `Alert` above the form. Never clear what the user typed.