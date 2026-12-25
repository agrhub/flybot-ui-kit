Loading state for a grid of content cards, such as `GridCameraCard`: the same frame (`surface-raised`, 1px `border`, `radius-2xl`) holding a photo area (`fill-light`, 4:3 or the card's own ratio), an icon tile with two text bars and a row of pill bars for the status tags.

- Show as many as will fit (usually 4 to 6) so the page height is stable; keep the real card's paddings (16px) and gaps (16px).
- Soft opacity pulse, stopped under `prefers-reduced-motion: reduce`; `aria-busy="true"` with a label on each card, and one polite announcement for the whole grid.
- First load only. Refreshes keep the current cards; failures become an `Alert`, empty results an `EmptyState`.
- Related: `Skeleton` (stat tiles) and `SkeletonTable` (tables).