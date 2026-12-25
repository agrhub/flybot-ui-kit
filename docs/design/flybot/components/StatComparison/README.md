A period-over-period comparison panel (`ComparisonCard.vue`): an `el-card` whose header holds a 15px 600 title, a 12px description, an `el-segmented` period choice (7, 30, 90 days) and the `FilterPanel`; below, three `StatCard`s with the change in the footer and a ranking `DataTable` with the same change tag per trap.

- Change tag (`ChangeTag.vue`): round, light, small `el-tag`. Fewer flies is good news: at -10% or lower `success`, at +10% or higher `danger`, between those `info`; no data shows `--` in `text-secondary`. The tag always carries the signed percentage as text, so colour is never the only signal.
- Footer text "vs previous" names what the comparison is against; when there is no previous period the footer says so instead of showing 0%.
- `v-loading` on the body while fetching (`SkeletonCard` on first load); `EmptyState` when there are no statistics.
- Cards stack on phones; the ranking table scrolls inside its card or drops secondary columns.