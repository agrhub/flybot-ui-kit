The bell in the top bar (`Topbar.vue`): an `el-badge` (warning type, `max` 99, hidden at zero) on a circular `el-button`, opening an `el-popover` list fed by `useNotifications`.

- Header: "Notifications" 15px 600 and a text link "Mark all as read". Rows: severity dot (critical `danger`, warning `warning`, info `brand`), title 14px 600 truncated, description 13px `text-regular`, relative time 12px `text-secondary`. Read items are dimmed; unread ones are the default weight.
- Click or Enter/Space on a row opens the relevant page and marks it read. Empty list uses `el-empty` with "No notifications"; "Load more" fetches 20 at a time.
- New live notifications also appear as a `Toast` (error, warning or success by severity, 6 s) and bump the badge.
- Rows are focusable buttons (`tabindex=0`); the severity dot is paired with the title, never the only signal. Bell has an `aria-label`.