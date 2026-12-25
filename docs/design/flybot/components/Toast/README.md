Transient feedback through `ElMessage` (one line, centred) and `ElNotification` (title plus detail, top right; full width minus 16px on phones).

- Surface `surface-raised`, 1px `border`, `radius-xl`, `shadow-soft`; only the icon takes the status colour, text stays `text-primary` and `text-regular`.
- Success auto-dismisses after a few seconds. Errors and anything needing action stay until closed. Pause on hover and focus.
- Announce with `role="status"` (`alert` for errors). Never the only place a failure is shown for a form: also mark the field.
- Lasting notices belong in an `Alert`.