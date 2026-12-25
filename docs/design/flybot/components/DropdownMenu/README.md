Overflow actions and account menus with `el-dropdown` (`trigger="click"`); the sidebar uses `el-menu`.

- Panel `surface-raised`, 1px `border`, `radius-xl`, `shadow-soft`. Items 14px `text-regular`, hover and focus on `fill-light` with `text-primary`.
- Separate destructive items below a divider and colour them `danger`.
- Open on click, close on Escape, arrow-key navigation; trigger carries `aria-haspopup` and `aria-expanded`.
- Keep to about 7 items; anything more deserves a page or dialog.