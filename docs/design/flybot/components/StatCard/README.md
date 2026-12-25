Key-number tile (`components/common/StatCard.vue`): label and optional icon on top, large value with unit, optional footer.

- Props: `label` (required), `value`, `unit`, `description`, `icon`, `type` (`default|primary|success|warning|danger`, colours value and icon).
- Built on `el-card shadow="never"`: flat, `radius-2xl`, 1px `border`. Padding 18px 20px (12px 14px on phones).
- Two tiles per row on phones, value drops to 22px.