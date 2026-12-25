# FlyBot UI kit

The AgrHub design system (FlyBot) as a ready-to-use UI kit for Vue 3 pages: one prebuilt ES module and one stylesheet,
no build step and no network needed by the page that uses it. Used by the StreamOS marketplace items and meant to be
reused by any AgrHub project (CamOS, RealGIS, CloudyTV, VidGen, new apps).

| path | what |
|---|---|
| `ui-kit/dist/` | the prebuilt kit: `agrhub-ui.js` (Vue 3.5 with the template compiler, vue-router 4, vue-i18n 9, Element Plus 2 + icons, the AgrHub kit and the item layer), `agrhub-ui.css`, `BUILD.json` (what it was built from, SHA-256s), `LICENSES.md` (every bundled package and its licence) |
| `ui-kit/src/item/` | the item layer: `createItemApp` / `createPublicApp`, app shell (sidebar, top bar, phone tab bar), sign-in / sign-up / forgot-password, About, settings layout, StatusTag, StateBlock, charts (chart-1..8), ListToolbar, `useList` / `useResource`, form rules; theme (`sos.theme`, `prefers-color-scheme`) and language (vi, en, + 4) |
| `ui-kit/build.sh` | rebuilds `dist/` (see below) |
| `docs/design/flybot/` | the design system reference: brand book, `tokens.json`, every component's guidelines and live preview |
| `docs/UI.md` | how to use the kit: page set per app type, components, do/don't, accessibility (WCAG 2.1 AA), phone/iPad widths, migration recipe |
| `flybot-tokens/` | the FlyBot design tokens as a package: `tokens/flybot.tokens.json` (source), generated `dist/*.css` (`--fb-*` custom properties, optional `--sos-*` aliases, fonts), self-hosted Outfit + Inter woff2. Build and verify with `cd flybot-tokens && npm run build && npm run check && npm test` (Node 18+, no dependencies). Its check compares the tokens with `docs/design/flybot/tokens.json`; the kit's `ui-kit/dist/agrhub-ui.css` is not generated from it (no `--fb-*` there), but the FlyBot colours it sets agree with it |
| `tools/sync-ui`, `tools/lint-ui`, `tools/lib/uicheck.py` | vendor `dist/` into an app's `web/vendor/agrhub-ui/` and check it; lint (no colour literals, tokens only) |

## Use it in a page

Copy `ui-kit/dist/` into your app (for example `web/vendor/agrhub-ui/`), then:

```html
<link rel="stylesheet" href="./vendor/agrhub-ui/agrhub-ui.css">
<script type="module">
  import { createItemApp } from './vendor/agrhub-ui/agrhub-ui.js'
  createItemApp({ id: 'my-app', name: { en: 'My app', vi: 'Ứng dụng của tôi' }, routes: [/* ... */] }).mount('#app')
</script>
```

Pin a release: take `dist/` from a tag (or add this repo as a git submodule at a tag) and never edit the copy.
`docs/UI.md` has the full API and page patterns (written for the StreamOS marketplace; the paths `apps/<slug>` and
`tools/...` there refer to that repo's layout).

## Build

`ui-kit/build.sh` checks out the AgrHub kit master (`agrhub-media-core/ui`, ref in `ui-kit/SOURCE`), tests the item
layer and builds `dist/`; `ui-kit/build.sh --src DIR` builds from a local kit folder; `--check` fails when `dist/` is not
reproducible. The master repository is private, so rebuilding from source needs access to it; using `dist/` needs
nothing. Node 22 and git.

## Licence

MIT (`LICENSE`), for the kit, the item layer, the tools and the design reference. Bundled third-party packages keep
their own licences (all MIT / ISC / Apache-2.0 / BSD), listed in `ui-kit/dist/LICENSES.md`. Fonts: the design names
Outfit/Inter (SIL OFL); the kit does not ship them and uses the system UI font. `flybot-tokens/fonts/` does ship Outfit and Inter (variable woff2) under their SIL OFL licences, see `flybot-tokens/THIRD_PARTY_NOTICES.md`.
