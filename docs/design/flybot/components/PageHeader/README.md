Standard page title row (`components/common/PageHeader.vue`): title, optional subtitle, optional right-aligned actions slot.

- Use once per page; it is the only place a page title (22px, 600) appears.
- Props: `title` (required), `subtitle`. Slot `actions` for buttons, wrapping under the title on narrow screens.
- 24px bottom margin (`space-6`).