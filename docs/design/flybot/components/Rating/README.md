Star scale with `el-rate` for feedback such as the assistant's answers or photo quality. The current app does not use it, so confirm before first use.

- Five 24px stars; filled stars in `warning`, empty stars in `border` outlines; always add the value as text ("4 / 5") because colour alone is a weak signal.
- Read-only display uses `role="img"` with a label; the interactive version is a radio group (arrows change the value, Home clears) with a visible `primary` focus ring.
- Offer half stars only for averages; ask for whole stars.
- Pair with an optional `Textarea` for comments.