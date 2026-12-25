Collapsible sections with `el-collapse` (help topics, grouped settings, long forms).

- One container (`surface-raised`, 1px `border`, `radius-2xl`), rows split by `border-light`. Header 15px 500; open header in `primary`; chevron in `text-secondary`.
- Body 14px `text-regular`, 20px side padding.
- Use `accordion` (one open at a time) for FAQs; allow several open for settings groups. Do not hide required fields or errors inside a closed panel.
- Headers are buttons: Enter and Space toggle, `aria-expanded` reflects state, focus ring `primary`.