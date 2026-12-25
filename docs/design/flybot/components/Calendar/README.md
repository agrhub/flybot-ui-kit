Month grid for browsing days with data (history, spray logbook, report schedule): `el-calendar`, or the `DatePicker` panel when only a date is needed.

- Card on `surface-raised`, `radius-2xl`; header 16px 600 with month navigation (labelled buttons). 7 columns, weekday labels 12px `text-secondary`, days 40px high with `radius-lg`.
- Today = 1px `primary` outline with `primary` text; selected = filled `primary` with `on-primary` text; days outside the month in `text-muted`.
- Dots mark days with alerts or entries (`danger` dot, 5px), explained in a legend, never the only carrier of the information: selecting the day lists the entries as text.
- Week starts Monday for vi and en-GB users; arrows move by day, PageUp and PageDown by month; each day has an accessible full-date label.