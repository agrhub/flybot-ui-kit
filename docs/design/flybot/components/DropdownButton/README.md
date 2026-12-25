A button that opens a list of related actions (`el-dropdown` around an `el-button`), such as Export with PDF, Excel and CSV.

- Label names the family of actions with a trailing caret; default style for secondary actions, `primary` only for the one main action of the view. Menu panel as `DropdownMenu`: `surface-raised`, `radius-xl`, `shadow-soft`.
- Use when 2 to 6 actions share one purpose. A single action is a plain `Button`; a main action plus alternatives is a `SplitButton`.
- Opens on click, closes on Escape or selection; focus returns to the button. `aria-haspopup="menu"` and `aria-expanded` on the trigger.
- Items are verbs or formats, 14px; destructive ones last under a divider in `danger`.