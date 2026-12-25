# @agrhub/flybot-tokens

The FlyBot design tokens in one place: colour (dark and light), typography, spacing, radius, shadow, motion, and self-hosted Outfit + Inter fonts. One JSON file is the source; CSS is generated from it with a zero-dependency Node script.

Status: `private: true`, version 0.1.0, not published to any registry. It lives in the `flybot-tokens/` folder of the `flybot-ui-kit` repository, which is MIT licensed (root `LICENSE`); this package is covered by it. The bundled Outfit and Inter fonts keep their own SIL OFL licences (`fonts/OFL-*.txt`, `THIRD_PARTY_NOTICES.md`).

## Contents

| Path | What |
| --- | --- |
| `tokens/flybot.tokens.json` | Source of truth, W3C design-tokens style (`$type`, `$value`, `$description`). Colours: `$value` is light, `$extensions.flybot.dark` the dark value. Also holds the contrast pairs the check enforces and the `--sos-*` alias map. |
| `dist/flybot.css` | `--fb-*` custom properties. `:root` = light, `html.dark` = dark (only values that differ). |
| `dist/sos-aliases.css` | Optional `--sos-*` names (StreamOS) that point at `--fb-*`. Load after `flybot.css`. |
| `dist/fonts.css` | `@font-face` for "Outfit" and "Inter", `font-display: swap`, relative `../fonts/` urls. |
| `fonts/` | Variable woff2 (Outfit: latin, latin-ext; Inter: latin, latin-ext, vietnamese) and the OFL texts. |
| `scripts/build.mjs`, `scripts/check.mjs` | Generate / verify. `test/` self-tests the check. |

## Use

Install without a registry, from a clone or by git:

```sh
npm install /path/to/flybot-ui-kit/flybot-tokens   # the package is in a subfolder of the repo, so not installable by git URL alone
```

or copy `dist/` and `fonts/` side by side (fonts.css expects `../fonts/`). Then:

```css
@import "@agrhub/flybot-tokens/fonts.css";
@import "@agrhub/flybot-tokens/css";
@import "@agrhub/flybot-tokens/sos-aliases.css"; /* only if you still use --sos-* names */
body { background: var(--fb-page-bg); color: var(--fb-text-primary); font-family: var(--fb-font); }
```

Commands (run inside `flybot-tokens/`; no dependencies, `npm ci` just validates the lockfile): `npm run build` (regenerate `dist/`), `npm run check` (CI gate), `npm test`. After editing the JSON always run `npm run build` and commit `dist/`.

## Dark is the default

This is the products' rule, not a CSS media query: `:root` holds the light set and `html.dark` the dark set, and **the app adds `class="dark"` on `<html>` unless the user explicitly chose light** (add it in a tiny inline script in `<head>` to avoid a flash). A page without that class renders light. Colour is only ever used through the tokens; light mode uses the deeper `--fb-primary` (#007a4d) so text reaches 4.5:1, dark mode uses mint (#3ecf8e) with `--fb-on-primary` ink on filled controls. `--fb-brand` (#3ecf8e) is decorative in light (2:1 on white).

## What the check enforces (`npm run check`)

1. `dist/*.css` equals what `build.mjs` generates from the JSON (drift).
2. Every family in the font stacks is a registered `@font-face` family (or a generic/known system font); font files and OFL texts exist; `font-display: swap`.
3. WCAG AA 4.5:1 for the listed text-on-surface pairs in both themes (text-primary/regular/secondary/muted and primary, success, warning, danger, info on `page-bg` and `surface-raised`; `on-primary` on `primary`).
4. No external hosts or `@import` in the CSS or JSON (no Google Fonts); `url()` are relative; alias targets exist.
5. Agreement with the repo's design reference `../docs/design/flybot/tokens.json`: every colour by name and theme, plus spacing, radius, shadows and the three font stacks. Known deliberate deviations go in `COLOUR_ALLOWLIST` in `scripts/check.mjs` (empty today). The check is skipped with a note if that file is absent (package copied out of the repo).

## How the products consume it

- StreamOS console: `console/src/styles/flybot.css` is a copy of the light/dark sets; `theme.css` maps `--sos-*` and Element Plus `--el-*` onto `--fb-*`; fonts self-hosted. Target: import `dist/flybot.css` + `fonts.css` instead of the copy, keep `theme.css`.
- StreamOS marketplace items: `tools/restyle-items/tokens.css` embeds a subset plus `--sos-*` aliases for the 377 item stylesheets. Target: `flybot.css` + `sos-aliases.css`.
- StreamStore portal-ui: `src/flybot.css` copy, Inter via `@fontsource-variable`. Target: this package's fonts.
- StreamOS Hub (apphost): `fonts.css` + woff2 copy under `apphost/.../fonts`.

Not tokenised here (product-specific): the logo mark purples (`--sos-brand`, `--sos-brand-2`), console layout sizes (`--sos-sidebar-w`, `--sos-tap`...), Element Plus `--el-*` mappings, and the console's `prefers-contrast: more` override.

## Differences found between the copies (canonical = the FlyBot design-system artifact)

Compared: artifact `project/tokens.json` vs StreamOS console (`feat/ip-camera-page`) vs marketplace `tokens.css` vs StreamStore portal-ui (`feat/streamos-unified-brand`). The artifact and the StreamOS console agree on every colour, spacing, radius and shadow value. Deviations:

| Token | Artifact / StreamOS / marketplace | StreamStore |
| --- | --- | --- |
| `--fb-warning` (light) | `#9a6200` | `#8a5600` |
| `--fb-info` (light) | `#6b6e73` | `#62666b` |
| `--fb-font` | `"Outfit", "Inter", system-ui, -apple-system, sans-serif` (artifact); products add `"Segoe UI"` before `sans-serif` | additionally leads with `"Outfit Variable"` (the family name registered by `@fontsource-variable/outfit`) |

- Font stack: the artifact has no `"Segoe UI"`; StreamOS console, marketplace and StreamStore add it. The kit follows the artifact (`system-ui` already resolves to Segoe UI on Windows).
- Marketplace `tokens.css` is a subset: it lacks `brand-deep`, the seven alternate-brand `primary-*` colours, `risk-*`, `space-*`, `radius-sm/lg` and `shadow-active-ring`. Values it has equal the artifact. It also defines extra `--sos-*` aliases (`surface-2`, `glass*`, `blur`, `wallpaper`, `*-bg`), kept in `sos-aliases.css`.
- Font loading: StreamOS uses `format("woff2")` with plain family names "Outfit"/"Inter"; StreamStore declares Inter with `format('woff2-variations')` from `node_modules` and relies on a separate "Outfit Variable" face. The kit registers plain "Outfit" and "Inter" only.
- Font files: the StreamOS Hub copy (`apphost/.../fonts/fonts.css`) uses different relative paths but the same faces and unicode ranges.
- Artifact README says fonts come from Google Fonts; the products (and this kit) self-host instead.
- Artifact `text-secondary` is documented as 4.5:1 on `page-bg`; all pairs listed above pass in both themes.

## Against the kit in this repository

- `docs/design/flybot/tokens.json` (the design reference): compared value by value, all 43 colours in both themes, 7 spacing, 6 radius, 2 shadows (both themes) and the 3 font stacks are identical, and so are the typography styles. The naming differs only in form: the reference uses `name` with `{light, dark}` values, this package uses `--fb-<name>`.
- `ui-kit/dist/agrhub-ui.css` does not define `--fb-*` custom properties. It sets Element Plus `--el-*` and `--agrhub-*` variables; the FlyBot-mapped ones (primary, page/surface backgrounds, text, success/warning/danger/info, border, fill, on-primary) equal this package's values in both themes. It is not generated from this package.
