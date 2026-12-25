A small floating panel with a little structured content, from `el-popover` (more than a `Tooltip` can hold: a heading, a few values, a link or action).

- Surface `surface-raised`, 1px `border`, `radius-xl`, `shadow-soft`; 14px 600 title, 13px body, 12 to 16px padding, 200 to 320px wide.
- Opens on click (or hover for read-only summaries on desktop only; touch needs click) and closes on Escape or outside click; focus moves in and returns to the trigger. Trigger has `aria-expanded` and `aria-haspopup`.
- Keep it to one task; anything longer or needing a form is a `Dialog` or drawer.
- Used on map markers, filters and table cells that need a quick detail.