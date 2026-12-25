Hierarchies such as organization, farm, plot, camera, with `el-tree` (`highlight-current`, `node-key`).

- Rows 32px, `radius-md`, 22px indent per level; chevron in `text-secondary`. Hover `fill-light`; current node on `primary-light-9` with `primary` text and 600 weight.
- Counts at the right in 12px `text-secondary`. Expand and collapse by chevron or click; arrows move, Right expands, Left collapses.
- Container is a flat card (`surface-raised`, 1px `border`, `radius-xl`). Keep depth to 3 or 4 levels; deeper belongs in a table.
- `role="tree"` and `treeitem` with `aria-expanded`; the current node is also shown by weight, not colour alone.