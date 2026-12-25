Counters on icons with `el-badge` (notifications, alerts, unread). Status words use `StatusTag`, not a badge.

- `danger` fill, 12px 600 count, `radius-full`; use `is-dot` when only presence matters. Cap counts with `max` (`99+`).
- Counts must also be in the control's accessible name ("Notifications, 3 unread").
- Hide the badge at zero.