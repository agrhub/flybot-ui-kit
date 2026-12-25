Free-form lists such as email recipients or labels: an `el-select` with `multiple filterable allow-create` (or `el-input-tag`), showing each value as a removable tag.

- Field styled like every input; tags `primary-light-9` with a `primary-light-7` border, `primary` text 13px, `radius-md`, 26px high, with a remove control labelled "Remove <value>".
- Enter or comma adds, Backspace removes the last; validate each value (email format) and flag the bad one with a `danger` border and message.
- State the limit in a 12px `text-secondary` hint.
- Do not use for picking from a fixed list of more than a few items: use `Select`.