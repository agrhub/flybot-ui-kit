Eight palette variants for the brand colour, each in light and dark: **Mint** (the app's current brand), **Ocean**, **Violet**, **Amber**, **Rose**, **Slate**, **Teal** and **Indigo**. Each changes only the brand scale (`primary`, `on-primary` and the `primary-dark-2` and `primary-light-3/5/7/8/9` steps). Neutrals, surfaces, text, borders, status colours and the chart palette stay the same, so every component card keeps working in every theme. The app itself has one palette today (Mint, dark by default, light as an option, toggled with the `.dark` class on `html`); these variants are extrapolated, and the first colour you want to ship should be checked in the real app.

The primary colour of every variant except Mint (which is `primary`) is in `tokens.json` as a plain token: `primary-ocean`, `primary-violet`, `primary-amber`, `primary-rose`, `primary-slate`, `primary-teal` and `primary-indigo`, each with a light and a dark value like every other token. `color.themes` is untouched (light and dark only), because the page generates `tokens.css` from it and a new theme there might break the generated stylesheet. The full scales (`dark-2`, `light-3` to `light-9`) stay in this card as data until you decide to adopt a theme.

## How each variant was made

- **Hue per theme:** Ocean 210, Violet 262, Amber 36, Rose 340, Slate 215 (low saturation), Teal 178, Indigo 236, Mint is the existing brand.
- **Primary** is the lightest or darkest value of that hue that still passes **4.7:1 against `surface` and its own `primary-light-9` tint in light mode**, and **5.5:1 against the page (`#121414`) in dark mode**. This keeps text and links in the brand colour readable in both themes; every pair listed in the preview is at least 4.5:1 (computed from the hex values, not eyeballed).
- **`on-primary`:** white in light mode, a near-black `#0b0f0e` in dark (Mint keeps its own `#06281a`). Button text passes 4.5:1 on every primary.
- **Scale:** light mode mixes the primary with white (`light-3` 30%, `5` 50%, `7` 70%, `8` 80%, `9` 90%) and with black 20% for `dark-2`, the same rule Element Plus uses and that Mint already follows. Dark mode mixes with the page background (`light-5` 55%, `7` 72%, `8` 80%, `9` 88%), `light-3` is the primary lightened 30%, and `dark-2` is the primary darkened 45%.
- **Flat:** no gradients, no glows; a tint is a solid mix.

## Values

| Theme | primary | on-primary | dark-2 | light-3 | light-5 | light-7 | light-8 | light-9 |
|---|---|---|---|---|---|---|---|---|
| Mint light | #007a4d | #ffffff | #00623e | #4ca282 | #80bca6 | #b2d7ca | #cce4db | #e6f2ed |
| Mint dark | #3ecf8e | #06281a | #22724e | #78ddb0 | #26684b | #1e4836 | #1b392c | #172a23 |
| Ocean light | #206bb6 | #ffffff | #1a5692 | #6397cc | #90b5da | #bcd3e9 | #d2e1f0 | #e9f0f8 |
| Ocean dark | #4591de | #0b0f0e | #26507a | #7db2e8 | #294c6f | #20374d | #1c2d3c | #18232c |
| Violet light | #7d45de | #ffffff | #6437b2 | #a47de8 | #bea2ee | #d8c7f5 | #e5daf8 | #f2ecfc |
| Violet dark | #a179e7 | #0b0f0e | #59437f | #bda1ee | #524173 | #3a304f | #2f283e | #23202d |
| Amber light | #8f6019 | #ffffff | #724d14 | #b1905e | #c7b08c | #ddcfba | #e9dfd1 | #f4efe8 |
| Amber dark | #bf8022 | #0b0f0e | #694613 | #d2a664 | #60451a | #423218 | #352a17 | #272116 |
| Rose light | #c32258 | #ffffff | #9c1b46 | #d5648a | #e190ac | #edbdcd | #f3d3de | #f9e9ee |
| Rose dark | #e35f8b | #0b0f0e | #7d344c | #eb8fae | #70364a | #4d2935 | #3c232c | #2b1d22 |
| Slate light | #606b7b | #ffffff | #4d5662 | #9097a3 | #b0b5bd | #cfd3d7 | #dfe1e5 | #eff0f2 |
| Slate dark | #848f9f | #0b0f0e | #494f57 | #a9b1bc | #454b53 | #32363b | #292d30 | #202325 |
| Teal light | #157572 | #ffffff | #115e5b | #5b9e9c | #8abab8 | #b9d6d5 | #d0e3e3 | #e8f1f1 |
| Teal dark | #1c9c98 | #0b0f0e | #0f5654 | #60bab7 | #16514f | #153a39 | #142f2e | #132424 |
| Indigo light | #4d57e0 | #ffffff | #3e46b3 | #8289e9 | #a6abf0 | #cacdf6 | #dbddf9 | #edeefc |
| Indigo dark | #7d84e8 | #0b0f0e | #454980 | #a4a9ef | #424673 | #30334f | #272a3e | #1f212d |

## Collisions to watch

- **Amber** sits near the warning colour (#9a6200 light, #e6a23c dark) and **Rose** near danger (#c62828 light, #ffb4ab dark). In those themes status pills must keep their text and icon, and a primary button must never be the only difference between a call to action and a warning or an error. Slate is the safest choice where status colours carry a lot of meaning.
- **Mint** is also the `success` colour and `chart-1`. In Ocean, Violet, Amber, Rose and Slate keep success green as it is, and check that a primary-coloured selection is not mistaken for a "good" state.
- **Teal** is the closest to Mint, `success` and chart series 7 (#14b8a6): a selected item in Teal can read as "fine" or as a data series. Keep the active underline, weight and text as the selection signal.
- **Indigo** sits between Ocean and Violet and near chart series 4 (blue) and 5 (violet); on chart pages keep series and brand distinguishable by label, not hue.
- Chart series are not themed (`ChartPalette`): do not recolour data to match the brand.

## Applying a theme

- Set `data-theme="ocean"` (and so on) on `html` next to the existing `.dark` class, and let the theme override the Element Plus variables `--el-color-primary` and `--el-color-primary-dark-2` and `--el-color-primary-light-3/5/7/8/9` for light and dark. Components use these variables only (the guidelines forbid hard-coded colours), so nothing else changes. Store the choice with the `smart_trap_` key style (`TabsRemember`).
- The default stays Mint; a theme is opt-in per user or per tenant, never time-based, and it never changes the light or dark choice.

## Accessibility

- Contrast of the primary colour on the page, on surfaces and on its tint, and of `on-primary` on the primary, is at least 4.5:1 in every variant, as listed in the preview. Text in the brand colour that sits on other tints (`light-7` borders and below) must be re-checked, because only the pairs above were computed.
- Colour is never the only signal (selection, status): use the active underline, weight, icon or text as the other cards already do. Check each theme in forced-colors mode, where theme colours are ignored.