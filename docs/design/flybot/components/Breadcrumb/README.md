Shows where a detail page sits (`el-breadcrumb`), above the `PageHeader`, for pages two or more levels deep such as farm, then plot, then camera.

- 13px; ancestors in `text-secondary` and links that turn `primary` on hover, current page in `text-primary` 500 with `aria-current="page"`.
- Separator `/` in `text-muted`, hidden from screen readers.
- Paths longer than 4 levels collapse the middle into an `...` link (labelled, opens the hidden levels in a `Popover`); the first and last two levels stay visible.
- On phones collapse to a single back link to the parent ("< North farm").
- Do not use as the only navigation; the sidebar remains the primary route.