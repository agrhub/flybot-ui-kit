Loading placeholders: `el-skeleton` for content whose shape is known, `v-loading` on the container for tables and charts.

- Blocks use `fill-light` with `radius-md` and match the final layout (label line, 26px value line, footer line for a StatCard) so nothing jumps when data arrives.
- The gentle opacity pulse stops under `prefers-reduced-motion: reduce`, leaving static blocks.
- Mark the container `aria-busy="true"`. Show a skeleton only on first load; keep stale data visible during refreshes.
- Never replace an error with a skeleton: fail to an `Alert` or `EmptyState`.