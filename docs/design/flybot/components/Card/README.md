Panels and sections use `el-card shadow="never"`, header through the `#header` slot.

- Flat: `surface-raised`, 1px `border`, `radius-2xl` (16px, `--el-card-border-radius`). No shadows, no gradients, no coloured borders; the only highlighted card is the active camera (`brand` border with `shadow-active-ring`).
- Header 16px 600 with an optional quiet action on the right; body padding 16 to 20px; inner dividers `border-light`.
- Key/value details inside a card use `el-descriptions` or rows of `text-secondary` label and `text-primary` value.
- Metric tiles use `StatCard`, which is this card with a fixed layout.