Side panel for editing or inspecting something while keeping the page in view: `el-drawer` (widget settings, filters, camera details). Quick confirmations belong in a `Dialog`.

- Slides from the right (`rtl`), 340 to 480px; on phones it takes the whole screen, and the "More" menu is a bottom sheet with a 16px top radius (`btt`).
- `surface-raised`, 1px `border` on the open edge, `shadow-soft`; header 16px 600 with a labelled close button, scrolling body, footer actions (cancel left of the primary one) separated by `border-light`.
- A scrim in `text-primary` at about 45% dims the page; Escape and scrim click close it, unless there are unsaved changes (then confirm).
- Focus moves into the drawer and returns to the trigger; the page behind is inert.
- Slide animation stops under `prefers-reduced-motion: reduce`.