Explains marker colours on the field map (`pages/map/index.vue`). In the app the legend is three round `el-tag`s in the `PageHeader` actions beside the Plots switch: Safe (`success`), Moderate (`warning`), Alert (`danger`), `effect="light"`, `size="small"`.

- Markers use `risk-low`, `risk-moderate`, `risk-high` (the same hues as the three tags) with a 2px light ring so they read on any map tile; the heat map uses the same ramp.
- Each level has a word, never a colour alone: marker popups repeat the level as text, and the tags keep their labels. Where the legend sits on the map (not in the app today), use a small `surface-raised` panel bottom-left, `radius-lg`, 12px text, with dots next to labels.
- Do not add levels without updating the tags, markers and popups together; keep to three so each stays distinguishable for colour-blind viewers (lightness differs: green lighter than red).
- The Plots layer toggle is an `el-switch` with a text label.