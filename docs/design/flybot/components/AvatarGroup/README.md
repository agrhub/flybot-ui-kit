A row of overlapping `Avatar`s showing who has access (sharing, organization members, report recipients).

- Overlap by a quarter of the width (-10px at 36px, -8px at 28px) with a 2px ring in `page-bg` (use `surface-raised` inside a card) so avatars separate in both themes. Show up to 4, then a `+N` chip on `surface` with a `border`.
- Add the count in words beside it ("Shared with 6"), and put the full list in a `Popover` or `Dialog` opened from the group; names also in each `alt` or `title`.
- Alternate tints of `primary-light-9`, `fill-light` and `primary` so neighbours stay distinct; initials in 600, text 4.5:1 on each fill.
- The group is `role="group"` with a label; clicking it opens the member list (`ShareStatus` shows the same info in text).