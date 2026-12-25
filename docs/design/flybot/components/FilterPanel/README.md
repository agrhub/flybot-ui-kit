The per-widget and per-page filter (`WidgetFilter.vue`): a small circular `el-button` with the Filter icon in the corner of a card or toolbar, opening a 320px `el-popover` with a compact `el-form` (`label-position="top"`, `size="small"`).

- Trigger: default style; when a filter differs from the page default it becomes `primary` plain with a dot badge (`el-badge is-dot`), and its tooltip says so. Always an `aria-label`.
- Panel: 15px 600 title, then fields as needed: camera (`Select`, searchable), cameras (multiple, collapsed tags), date range (`DatePicker`), days or granularity (`ToggleGroup`), status (`Select`). Popper stays open while nested lists and date panels open outside it.
- Footer: "Reset" link left, primary "Done" right; changes apply immediately to the widget so Done only closes.
- Active filters are also named in text (subtitle or chips), never only the dot.
- Phones: the panel becomes a `Drawer` from the bottom.