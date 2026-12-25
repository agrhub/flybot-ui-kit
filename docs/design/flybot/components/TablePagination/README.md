The footer of a long table: `el-pagination background size="small" layout="total, sizes, prev, pager, next"` inside the card, under the table, separated by a `border-light` rule (admin users, cameras, audit log).

- Total on the left in `text-secondary` 13px; page size and pager on the right; wraps under the total on phones, where buttons grow to 36px.
- Page size options 10, 20, 50 (default 20); changing size returns to page 1. Keep filters and sort when the page changes.
- Keep the table head visible while loading (`v-loading` on the table) and scroll to the top of the table on page change.
- Single page: show only the total, or hide the footer.
- See `Pagination` for the buttons alone and `DataTable` for the rows.