When a list, table or chart has nothing to show, use `el-empty` (or the table's `empty-text`) inside the container that would hold the data.

- A title that says what is missing, one line of `text-secondary` saying what to do, and at most one primary action.
- Distinguish never-had-data (offer the action) from filtered-to-nothing (offer to clear filters) and failed to load (use an `Alert` with retry).
- Icon from `@element-plus/icons-vue` on a `fill-light` disc; decorative, so `aria-hidden`.
- All strings through vue-i18n.