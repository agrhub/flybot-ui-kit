A menu at the pointer for secondary actions on an item (cards, rows, map markers); built on `el-dropdown trigger="contextmenu"`.

- Same panel as `DropdownMenu`: `surface-raised`, 1px `border`, `radius-xl`, `shadow-soft`, 6px padding, items 14px `text-regular`, hover `fill-light`, disabled `text-muted`, destructive items below a divider in `danger`.
- Never the only way to reach an action: every item must also exist in a visible button or the row's `...` dropdown, since touch and keyboard users need a route (long-press and the Menu key may open it).
- Opens at the pointer, stays inside the viewport, closes on Escape, outside click or selection. Arrows navigate; optional shortcut hints in 12px `text-secondary`.
- Keep to about 7 items.