A chart panel (`CatchBarChart.vue`, Chart.js 4) inside a `Card`: title and period, optionally the headline number (`stat-value`) above the plot.

- Series take the theme colours in this order: `primary`, `warning`, `danger`, `info`, `success`; later series reuse them in lighter steps (`primary-light-3`, `-7`). Lines (temperature) are drawn after the bars in the next colours. `chart-1` to `chart-8` serve the farm charts; do not mix the two ramps in one chart.
- Bars: 3px radius, no border; lines 2px with 2px points and 0.3 tension. Horizontal grid in `border-lighter`, no vertical grid; tick text and legend `text-secondary`, 11 to 12px; legend at the bottom with round markers.
- Index tooltip shows every series for the hovered day. Second Y axis on the right with its own title for a second unit.
- Y axis starts at zero and uses whole numbers for counts. Re-read the CSS variables when the theme changes so light and dark both work.
- Always provide the numbers as text too (an aria-label summary or a table), and an `EmptyState` when there is no data.