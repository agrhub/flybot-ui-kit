Modal overlays: `el-dialog` for forms and details, `el-drawer` for side panels and settings, `ElMessageBox.confirm` for confirmations.

- Surface `surface-raised`, `radius-2xl`, `shadow-soft` (a floating element); title 16px 600; actions bottom-right, cancel left of the main action.
- Destructive confirmation uses `danger` on the action and names what will be lost.
- Phones: dialogs go near full width (24px margin), body scrolls at `100dvh - 180px`; drawers go full screen; the "More" sheet is a bottom drawer with 16px top radius.
- Always give the dialog a title and a labelled close control; focus returns to the trigger.