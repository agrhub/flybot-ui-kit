File input for imports (logbook CSV/XLSX, avatars, camera photos). The app uses an `el-button :icon="Upload"` that opens a hidden `<input type="file">` (`accept` set, `aria-hidden`, `tabindex="-1"`), then shows the chosen file name in `text-secondary` 13px.

- Parse in the browser, show a preview table, and only then confirm. Cap rows or size and say so with a warning `Alert`.
- Errors (wrong type, missing columns, too big) appear as an error `Alert` naming what to fix, never only a toast.
- A dashed drop zone (`border` dashed, `surface`, `radius-2xl`) is an optional extra for pages that take many files; it must still work by click and keyboard.
- Show a `ProgressBar` for slow uploads; every string through vue-i18n.