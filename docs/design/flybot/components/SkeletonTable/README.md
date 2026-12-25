The loading state of a `DataTable` on first load: a header row and 5 to 8 body rows of `fill-light` bars, inside the same card frame, so the table does not jump when data arrives.

- Match the real column grid (widths and alignment); vary bar widths so it does not look like a barcode. Bars 12px high, `radius-md`; header bars in `border` on the `surface` header row.
- Same soft opacity pulse as `Skeleton`, stopped under `prefers-reduced-motion: reduce`.
- First load only. On refresh or page change keep the old rows visible with `v-loading` on the table. If the request fails, replace it with an `Alert`, never a stuck skeleton; if it returns nothing, show an `EmptyState`.
- Mark the container `aria-busy="true"` with a label.