Tabs drawn as a segmented control: a rounded track with a raised pill under the active option. Best for switching the view of the same data (Day, Week, Month; List, Grid, Map; 7d, 30d, 90d) in a card header, toolbar or filter. It overlaps with the segmented control already shown in the `Tabs` card (`el-segmented` / `el-radio-group` button style in the app's filters); this card adds the pill shape, states and rules. For switching between different sections of a page keep the underlined `Tabs`.

## Anatomy

- **Track:** `fill-light`, `radius-full` (or `radius-lg` in the squared variant), 3px padding, 1px `border-light`, 2px between segments. The track hugs its content; on phones and in narrow cards it may fill the width with equal segments.
- **Segment:** 32px tall (26px in the small size), 16px side padding, 14px label (13px small), `text-regular`, `radius-full`.
- **Active:** a raised pill: `surface-raised`, 1px `border`, `shadow-soft`, label `primary` weight 600. Shape, shadow and weight mark it, so it holds up without colour. Keep the pill from changing the track's size (the active segment is 2px shorter to make room for its border).
- **Hover:** `border-lighter` fill with `text-primary`. **Disabled:** `text-muted`, no hover, `aria-disabled` (with a `Tooltip` reason as in `TabsDisabled`). **Focus:** 2px `primary` ring with 2px offset.
- **Counts:** a 18px chip at the end of the label (`TabsBadge`), neutral on `surface-raised`, `primary-light-9` when active. Icons, if any, are 16px and optional; use two to five segments with short labels (about 12 characters).

## Behaviour

- The pill glides to the new segment in 150 ms; under `prefers-reduced-motion: reduce` it jumps. The selection applies at once (no confirm) and the panel or chart updates in place; for a long load use `TabsProgress`.
- It is a view switch: keep the choice in the URL or user settings when it changes what others would see, and do not use it for steps or navigation between pages.
- When the options do not fit, scroll horizontally (never wrap), or turn it into a `Select` below about 360px; do not nest a pill control inside tabs of the same kind.

## Accessibility

- If the control swaps panels use `role="tablist"`, `tab`, `tabpanel` and `aria-selected`. If it only changes a filter or a view option of the same content, use `role="radiogroup"` with `radio` and `aria-checked`, because no panel is controlled. Choose one and do not mix.
- Arrow keys move between segments (and select on arrival for a radiogroup), Home and End jump, Tab leaves the control as one stop; the focus ring is not clipped by the track.
- Label contrast 4.5:1 on `fill-light` and on the pill in both themes; the track edge and pill edge keep 3:1 against their grounds; mirror the order in right-to-left layouts (`TabsRTL`).