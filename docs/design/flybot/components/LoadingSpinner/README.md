A short wait of unknown length: `v-loading` on the container (a dimmed overlay with a spinner), `:loading` on an `el-button`, or an inline spinner. Use `Skeleton` for the first load of content whose shape is known and `ProgressBar` when progress can be measured.

- Ring in `primary-light-7` with a `primary` arc, sizes 16, 24 and 40px; on a primary button it is `on-primary`. Overlay is `surface-raised` at 70%, never black.
- Do not show one for waits under about 300 ms; after 10 s say what is happening or offer Cancel.
- Buttons keep their width and label ("Saving") and are disabled while loading.
- Spin is 0.8 s linear; under `prefers-reduced-motion: reduce` it slows to 2.4 s (a spinner is the status itself, so it must stay visible) with the text label carrying the message. Add `role="status"` and a label; mark the busy region `aria-busy="true"`.