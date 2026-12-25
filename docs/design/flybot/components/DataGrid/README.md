A dense, interactive table for working with many records (admin users, cameras, insights): `el-table size="small"` with selection, sortable columns and a sticky header, exported to PDF or Excel from the page. For plain read-only lists use `DataTable`.

- 13px text, 8px by 12px cell padding; header `surface`, 600 `text-regular`; row divider `border-light`; hover `fill-light`; selected rows `primary-light-9`.
- Sortable header shows an arrow and `aria-sort`, with the sorted column in `primary`; numbers right-aligned with tabular figures; a selection bar above the grid shows the count and bulk actions.
- Give the grid a `max-height` with a sticky header, or paginate (`TablePagination`); show `SkeletonTable` while loading and `EmptyState` when empty.
- Checkboxes use `Checkbox` styling and are keyboard reachable (Space toggles); row actions live in a trailing `...` `DropdownMenu`.
- On phones switch to stacked cards or hide secondary columns rather than scrolling sideways.

## Footer and pagination states

The footer is part of the grid's card, separated by a 1px `border` rule on `surface-raised`; see `TablePagination` for the pager alone.

- **Default:** total at the left (`Total 238`, 13px `text-secondary`), page size select and pager at the right (`el-pagination background size="small" layout="total, sizes, prev, pager, next"`). Previous is disabled (50% opacity) on page 1 and Next on the last page. Sizes 10, 20, 50.
- **Selection:** the bar above the header shows the count and bulk actions; the footer total becomes "2 of 238 selected". Selection is kept across pages when rows have stable ids, and the bar says so; changing filters clears it.
- **Loading a page:** header and footer stay; body rows become skeleton bars (`SkeletonTable` style) and the pager is non-interactive (`aria-busy` on the grid). Do not move the scroll position or collapse the height.
- **Empty:** header stays, body shows the message (what is missing and how to fix it), footer reads `Total 0` with no pager.
- **Error:** keep the last good rows if any, and add a `danger`-ruled strip in the footer with the message and a text Retry link; never a bare toast.
- **Phones:** total on its own line above a compact pager (`prev, next` and the page number), buttons 36px.
- Changing page size returns to page 1; page, size, sort and filters live in the URL so Back and reload restore them.