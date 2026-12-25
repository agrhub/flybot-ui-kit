A small inline confirmation anchored to the control, via `el-popconfirm`, for low-risk, reversible actions (remove a share, clear a filter). Irreversible or high-impact actions use `ElMessageBox.confirm` or a `Dialog` that names what is lost.

- Panel like `Popover`: `surface-raised`, `radius-xl`, `shadow-soft`; one short question in `text-regular`, Cancel left and the action right; destructive actions in `danger`.
- Button labels say the verb ("Remove"), not "OK".
- Opens on click only; Escape cancels, focus goes to Cancel and returns to the trigger.
- Do not use on every action: confirm only where a mistake costs something.