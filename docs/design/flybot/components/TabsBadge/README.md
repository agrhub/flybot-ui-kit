Tabs that show how much is waiting in each panel, using the same badge language as the top bar's notification bell (`el-badge` with `max` 99, `type="warning"` and `is-dot`, hidden at zero). Use it when a panel has items the user should act on; do not decorate every tab. The app's tab sets do not have badges today, so this is extrapolated from `Tabs`, `Badge` and `NotificationCenter`; confirm before first use.

## Count badge

- A 20px round chip at the end of the label (`radius-full`, 12px 600, 6px side padding, 1px border) in a neutral tone (`fill-light`, `text-regular`) for plain counts such as "Cameras 14"; the active tab's chip is `primary-light-9` with `primary` text.
- Severity tones when action is needed: `danger` for over-threshold or failed items, `warning` for due or near threshold; text and border take the status colour on `surface` (4.5:1 text, 3:1 border in both themes). Do not use a solid red fill that outshouts the tab.
- Numbers: hide at 0; cap at 99 (`99+`); never show decimals or units. Counts change in place without animating under `prefers-reduced-motion: reduce`.

## Notification dot

- An 8px dot at the top right of the label with a 2px ring in the page colour (`page-bg`) so it reads on any ground: `danger` for needs attention, `primary` for new but not urgent. Use a dot when the number would be noisy or meaningless (activity feeds, unseen settings).
- The dot clears when the tab is opened (or the items are seen), not when the page loads. Never pair a dot and a count on one tab.

## Accessibility

- Colour is never the only signal: the chip carries a number, and the dot has a text equivalent in the tab's accessible name ("Activity, new items"; "Alerts, 3 need attention"). The badge itself is `aria-hidden` to avoid reading the number twice.
- Announce changes politely when a hidden tab's count rises (`role="status"`: "2 new alerts") but not on every poll; keep announcements rate-limited.
- Tab keyboard behaviour is as in `Tabs`; the badge is not a separate focus stop. Dot and chip contrast is checked on the active, hover and disabled tab backgrounds in both themes.
- Related: `Badge` for icon counters, `NotificationCenter` for the list behind the bell, `TabsCard` for count chips inside card tabs.