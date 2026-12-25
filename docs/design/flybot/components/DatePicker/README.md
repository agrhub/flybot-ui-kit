Date and range selection with `el-date-picker` (`type="date"` or `daterange`), usually through `DateRangeFilter` for analytics and history.

- Input styled like every field (`radius-xl`, `border`, `primary` focus ring); popover `surface-raised`, `radius-xl`, `shadow-soft`.
- Selected endpoints fill `primary` with `on-primary` text; days between sit on `primary-light-9` with `primary` text; days outside the month in `text-muted`.
- Offer shortcuts (today, last 7 days, this month) for ranges; format by locale (vi `DD/MM/YYYY`, en `D MMM YYYY`).
- Phones: the popover fits the screen width; keep a typeable input as an alternative to the calendar.