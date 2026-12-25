Tabs stacked in a column on the left of their panel (`el-tabs tab-position="left"`), for settings pages and records with many sections, where a horizontal bar would run out of room. The app's settings page and Analytics use horizontal tabs today, so this is extrapolated from `Tabs` and the theme; confirm before first use. For a few short sections keep horizontal `Tabs`; see also `TabsOverflow`.

## Layout

- A 200px tab column on `surface` with a 1px `border` on its right, next to the panel on `surface-raised`; the whole set sits in a flat `Card` (`radius-2xl`). In a dialog or narrow card a compact 160px column with text only and a 2px `primary` line on the inside edge works better than the filled pill.
- Each tab is 40px high, `radius-md`, 12px padding, optional 18px Element Plus icon, label 14px `text-regular`, 2px gap. Hover `fill-light` with `text-primary`.
- **Active tab:** `primary-light-9` fill, `primary` text and icon, weight 600, and a 3px `primary` marker on the outer edge, so the state is carried by shape and weight as well as colour (3:1 or better against the column).
- **Disabled tab:** 50% opacity, not focusable, with the reason in a `Tooltip`. Group related tabs with 12px 600 `text-secondary` headings; do not exceed about 10 tabs.

## Behaviour and accessibility

- `role="tablist"` with `aria-orientation="vertical"`; Up and Down arrows move between tabs, Home and End jump, Enter or Space activates (or arrows activate automatically if the panels are cheap); focus ring 2px `primary` with 2px offset.
- Each tab controls a `tabpanel` (`aria-controls`); the panel has a heading that repeats the tab's name. Put the active tab in the URL (`?tab=notifications`) so reload, Back and sharing work.
- Unsaved changes in a form panel are guarded before switching, as with `Wizard`.
- Right-to-left layouts mirror the column and marker.

## Responsive

- Below 768px the column becomes a `Select` at the top of the panel (or a horizontal scrolling strip for 3 or 4 short labels); never squeeze a 200px column beside a phone-width panel.
- Under `prefers-reduced-motion: reduce` the marker jumps instead of sliding.