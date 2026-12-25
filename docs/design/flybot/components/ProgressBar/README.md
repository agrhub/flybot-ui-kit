Progress and capacity with `el-progress` (`type="line"`, 8px stroke, percentage in a label row).

- Fill `primary` for task progress; `success`, `warning`, `danger` by threshold (e.g. SD card capacity: warning above 80%, danger above 95%). Track `fill-light`.
- Show the number as text beside the bar, so colour never carries the meaning alone.
- Unknown duration: indeterminate sweep, which stops under `prefers-reduced-motion: reduce`.
- Expose `role="progressbar"` with `aria-valuenow`, `min` and `max`.