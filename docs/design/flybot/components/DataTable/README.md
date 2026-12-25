Lists of records use Element Plus `el-table` (usually `size="small"`) inside an `el-card shadow="never"`, with `el-pagination` below.

- Header on `surface`, 13px 600 `text-regular`; row dividers `border-light`; row hover `fill-light`.
- Name column in `text-primary` 500; numbers right-aligned (`align="right"`) with tabular figures; status as `StatusTag` (colour plus word).
- Give the table `max-height` or paginate rather than letting it grow; set `empty-text` (vue-i18n key) so an empty table says why.
- Consumer supplies: `:data`, columns with i18n labels, `min-width` or `width` for each column.