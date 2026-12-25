Code and API examples for the API docs, webhooks and help pages (`API.md` content): a block with a language label and Copy button, plus inline code.

- Block on `surface`, 1px `border`, `radius-xl`; header 12px `text-secondary` with the language and a text Copy button (confirm with a `Toast`: "Copied"); code in the mono family (`--font-mono`) 13px/20px, `text-primary`, scrolls horizontally rather than wrapping.
- Highlight sparingly: keys in `primary` (4.5:1 on `surface` in both themes), strings in `text-regular`, comments in `text-secondary`; never a third accent colour.
- Inline code: `fill-light` chip, `radius-sm`, 12px mono.
- Never place real tokens or secrets in examples (`$TOKEN`, placeholder hosts). Blocks are focusable when they scroll, and the Copy button has an `aria-label` naming the language.