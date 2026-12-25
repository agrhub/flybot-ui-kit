Series colours for Chart.js charts, the farm charts and the map. Take series in order: `chart-1` first, `chart-8` last.

- The same in light and dark. Never use these for UI chrome (that stays on theme variables).
- Colour alone must not identify a series: add a legend, direct labels or tooltips, and use no more than 8 series (group the rest into `chart-8` as 'other').
- `risk-low`, `risk-moderate`, `risk-high` colour map markers and risk levels only.
- Bar charts derive shades from `--el-color-<type>` and its `light-3/5/7` steps (`CatchBarChart`). The PDF reports use a slightly different series order: #10b981, #f59e0b, #ef4444, #64748b, #3b82f6, #8b5cf6, #ec4899, #14b8a6 with text #4b5563.