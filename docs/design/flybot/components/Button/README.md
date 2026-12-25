Actions use Element Plus `el-button`. One `primary` per view for the main action; default for everything else; `danger` only for destructive confirmations.

- Radius `radius-xl` (12px). Icon-only buttons are `circle` with an `aria-label`.
- Variants `plain`, `text`, `link` reduce emphasis; in dark mode filled primary uses `on-primary` ink, never white.
- Focus ring: 2px `primary`, 2px offset.
- Consumer supplies: label (vue-i18n key in `en.json` and `vi.json`) and an icon from `@element-plus/icons-vue`.