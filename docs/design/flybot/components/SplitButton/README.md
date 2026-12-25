A main action with a caret that reveals alternatives (`el-dropdown` with `split-button`), e.g. "Send report" with schedule and link options.

- Two joined segments sharing one radius (`radius-xl`) with a 1px divider: `on-primary` on a primary button, `border` on a default one. The left part runs the default action; the caret opens the menu.
- The caret button needs its own `aria-label` ("More send options"), `aria-haspopup="menu"` and `aria-expanded`; each segment has its own 2px focus ring.
- The left action is also the first item's meaning; never hide the default only in the menu. Remember the last-used alternative only when it is safe and visible in the label.
- One per view at most; for peers of equal weight use `DropdownButton`.