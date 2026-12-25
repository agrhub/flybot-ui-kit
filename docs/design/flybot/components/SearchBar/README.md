Text search on lists and tables: `el-input` with a search icon prefix (`:prefix-icon="Search"`) and `clearable`, same field styling as `FormInputs`.

- Placeholder says what is searched ("Search cameras"), 4.5:1 `text-secondary`; the icon is decorative. Focus: `primary` border and 1px ring; the clear button has an `aria-label`.
- Filter as you type with a short debounce (about 300 ms), keeping the page's other filters; the container is `role="search"`.
- Suggestions (if any) in a panel like `Select` with the matching part in `primary` 600 and the type of result at the right in 12px `text-secondary`.
- No results: an `EmptyState` that echoes the query and offers to clear it. Use `Select` with `filterable` instead when searching a fixed list inside a form.