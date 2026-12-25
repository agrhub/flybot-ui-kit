Hints with `el-tooltip`, for an icon-only control or a short definition.

- Inverted surface (`text-primary` fill, `page-bg` text), 12px, `radius-md`.
- One short sentence, no links or buttons. Anything essential goes in visible text, since touch users cannot hover.
- Must open on keyboard focus as well as hover; the trigger carries `aria-describedby`.
- Icon-only buttons still need an `aria-label`.