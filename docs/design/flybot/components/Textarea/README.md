Multi-line text with `el-input type="textarea"` (`:rows`, `maxlength`, `show-word-limit`), in an `el-form-item` with a top label.

- Same field styling as `FormInputs`: `radius-xl`, 1px `border`, `primary` border and ring on focus, `danger` border and message on error. Placeholder `text-secondary`.
- Show the character count (12px `text-secondary`) whenever there is a limit; start with 3 rows and let it grow (`autosize`) up to about 8.
- Used for notes, treatment logs and the assistant composer. Enter inserts a newline; submit with a button (the assistant may use Enter to send, say so in the hint).