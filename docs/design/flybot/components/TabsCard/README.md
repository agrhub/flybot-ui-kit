Card-style tabs with an icon beside each label (`el-tabs type="card"` and, for the separate-chip version, `el-segmented` or radio buttons with icons). Use when the panel below is a framed surface and the tabs should read as its folders, such as the sections of a record or a dashboard view. The app's tabs on Analytics and the Manual are the plain underlined style (`Tabs`), so this is extrapolated from the theme; confirm before first use.

## Card style

- A 1px `border` rule runs under the bar; inactive tabs are transparent with `text-regular` labels; the active tab takes the panel's `surface-raised`, a 1px `border` on its top and sides (no bottom), `radius-xl` top corners and a bar-coloured seam so it merges with the panel, `primary` text and weight 600.
- Hover: `fill-light` with `text-primary`. Disabled: 50% opacity and not focusable, with the reason in a `Tooltip`. Panel: `surface-raised`, 1px `border`, bottom corners `radius-2xl`, 16 to 20px padding, usually inside a `Card`.
- The active state is carried by shape and weight as well as colour, so it survives colour blindness and dark mode; text 4.5:1 and borders 3:1 on both grounds.

## Icons

- Element Plus icons only (`@element-plus/icons-vue`), 18px, inheriting the label colour so the active tab's icon is `primary`; decorative (`aria-hidden`), the label always stays visible, except on phones where the label may collapse to the icon with a `Tooltip` and an `aria-label`.
- Counts go in a 12px 600 chip at the end (`fill-light`, `primary-light-9` when active): "Cameras 14", "Alerts 3". Put the number in the accessible name ("Alerts, 3 new").
- The separate-chip version (icon tile 28px, `radius-md`; the active chip has a `primary` border, `primary-light-9` fill and a filled `primary` tile with `on-primary` icon) suits choosing a view or source, with 2 to 4 options; it is a `radiogroup` rather than a tab list when it does not switch a panel.

## Behaviour and accessibility

- `role="tablist"`, `tab` with `aria-selected`, `tabpanel` with `aria-controls`; Left and Right move, Home and End jump, Enter or Space activates; focus ring 2px `primary`, offset 2px (inside the bar, not clipped by it). Active tab in the URL so Back and reload restore it.
- Keep to 3 to 6 tabs; more need `TabsOverflow`; narrow screens collapse labels or switch to a `Select`. Under `prefers-reduced-motion: reduce` there is no sliding indicator.