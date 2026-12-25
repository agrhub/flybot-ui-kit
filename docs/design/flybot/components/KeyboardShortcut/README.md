Key hints beside actions and a shortcut list, using the semantic `<kbd>` element. The current app has no custom keyboard shortcuts beyond standard focus and Enter/Space handling, so this is extrapolated; confirm before first use and list only shortcuts that exist.

- Keycap: mono family 12px, `text-regular` on `surface`, 1px `border` with a 2px bottom edge, `radius-sm`, 22px high. Combinations use `+` in `text-secondary`; sequences say "then".
- Show the platform's key (Cmd on Mac, Ctrl elsewhere) and write them out in the accessible name (`aria-label="Control K"`).
- Never a single-letter shortcut that fires while typing in a field; allow turning custom shortcuts off; no shortcut is the only route to an action.
- Hints live in tooltips, menu items (right-aligned in 12px `text-secondary`) and a help dialog opened with `?`.