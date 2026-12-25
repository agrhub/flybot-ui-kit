A wide navigation panel with grouped links under one top-level item. The current app uses a sidebar (`Sidebar`) and has no mega menu; this is an extrapolation for the public site or a future top-level navigation, so confirm before first use.

- Panel `surface-raised`, `radius-2xl`, `shadow-soft`, 3 columns at about 560px; group headings 12px 600 `text-secondary`; links 14px `text-regular` with a 12px description, hover `fill-light`.
- Open item in the bar on `primary-light-9` with `primary` text and 600 weight.
- Opens on click (and on hover only on desktop), Escape closes; arrows move through links; `role="menubar"` with `aria-expanded`.
- Phones: replace with a full-screen list or the bottom "More" sheet.
- Keep to about 9 links; more means the information architecture needs work.