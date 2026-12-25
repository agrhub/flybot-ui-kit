Tabs that turn into a `Select` when there is not enough width, so many sections stay reachable on a phone. The app already switches layouts by width with the `useBreakpoints` composable (`src/composables/useBreakpoints.js`: phone below 768px, tablet 768 to 1279px, desktop from 1280px, the same edges as Tailwind `md` and `xl`, updated by `matchMedia` with no resize polling); components such as `DetectionHistory.vue` and `LiveTab.vue` use `isMobile` to change pagination and description columns. No tab set collapses today, so the Select form is extrapolated from `Tabs` and `Select`; confirm before first use.

## When to collapse

- **Phone (`isMobile`, below 768px):** a tab set of more than three sections, or any set with long labels, becomes a Select. Two or three short labels may stay as tabs (or `TabsPill`), since they fit.
- **Wider screens:** do not collapse because of a count alone. Use `TabsOverflow` (More menu) or `TabsScrollArrows` when the tabs overflow, and collapse to a Select only beyond about eight tabs.
- **By container, not window:** a tab bar in a narrow card, drawer or split view collapses according to its own width (container query, or a `ResizeObserver` on the bar), not the screen's. Use the same 768px edge as a reference and a hysteresis of about 24px so the control does not flip back and forth when the width hovers at the limit.

## The Select form

- A full-width `Select` (40px, `radius-xl`, 1px `border`, `surface`) with a visible "View" caption inside it and the current label; opening it shows a listbox in the usual `DropdownMenu` panel, 40px rows, the current option `primary-light-9` with a check, counts and icons kept, disabled tabs kept but muted (with the reason in the row's secondary text, since there is no hover).
- Same labels, order and ids as the tabs: one source list drives both renderings, so the tab set and the Select can never disagree. Switching to the Select does not change the active section, the URL (`TabsUrlSync`) or the loaded panels (`TabsKeepAlive`); resizing across the edge keeps the selection and focus.
- Place it directly above the panel, full width of the content; if the tab bar was sticky (`TabsSticky`) the Select sticks too, at 48px or less. Nested tabs (`TabsNested`) collapse each level into its own Select, the secondary level labelled by its parent.

## Accessibility

- The two renderings use different semantics. The tab bar is `tablist`; the collapsed form is a labelled `combobox` (a native `select` is the most robust on phones and gives the platform picker). Pick native `select` on touch devices unless the options need counts or icons, in which case use Element Plus `el-select` with a 44px option height.
- Give the Select an accessible name that matches the tab list's ("Section"); the selected value is announced as the current option, and changing it announces nothing more than the new panel's heading. Do not render both controls at once, or hide the unused one with `display: none` so it leaves the accessibility tree.
- Text 4.5:1, border 3:1 in both themes, 2px `primary` focus ring; a leave guard (`TabsLeaveGuard`) applies equally to Select changes; mirror in right-to-left (`TabsRTL`).