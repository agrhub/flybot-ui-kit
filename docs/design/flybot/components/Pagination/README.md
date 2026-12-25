Page switcher under tables and lists: `el-pagination background`.

- Card lists: `layout="prev, pager, next"`, centred (`self-center`). Admin lists such as the audit log: `size="small"` and `layout="total, prev, pager, next"`.
- Current page fills `primary` with `on-primary` text; other pages sit on `fill-light`. Total in `text-secondary` 13px.
- On phones the buttons grow to 36px for touch.
- Hide it when there is a single page; page change reloads data and keeps the filters.