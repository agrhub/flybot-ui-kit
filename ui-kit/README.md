# ui-kit: the AgrHub UI kit for marketplace items

One prebuilt ES module and one stylesheet that every item page imports, without a build step and without network:

```
ui-kit/dist/agrhub-ui.js     Vue 3.5 (with the template compiler), vue-router 4, vue-i18n 9, Element Plus 2, its icons,
                             the AgrHub kit (agrhub-media-core/ui) and the item layer (src/item), minified
ui-kit/dist/agrhub-ui.css    Element Plus (light + dark variables), the kit's tokens.css and settings-layout.css, the item layer's CSS
ui-kit/dist/BUILD.json       what it was built from: the kit's repo, ref, commit and picked commits; the bundled versions; SHA-256s
ui-kit/dist/LICENSES.md      every bundled package, exact version and licence (only MIT / ISC / Apache-2.0 / BSD)
```

How an item uses it, which pages an item needs, the components, the checks and the phase-2 recipe: **[docs/UI.md](../docs/UI.md)**.

## Commands

```bash
ui-kit/build.sh                  # fetch agrhub-media-core at SOURCE (REF + PICKs), test the item layer, build dist/
ui-kit/build.sh --src DIR        # from a local agrhub-media-core/ui checkout instead (kit development)
ui-kit/build.sh --check          # rebuild to a temp folder and fail when dist/ differs
tools/sync-ui apps/<slug>        # copy dist/ into apps/<slug>/web/vendor/agrhub-ui/ (+ e2e/ui-audit.js), drop the old vendored Vue
tools/sync-ui --all [--check]    # every item and template already on the kit
tools/lint-ui apps/<slug>        # no colour literal, no old glass style, the kit as built
```

Node 22 and git are needed to build; items need nothing (they get `dist/` as files).

## Why a prebuilt bundle (design notes)

- **The master stays the master.** The kit's source is `agrhub-media-core/ui` at the ref in `SOURCE` (today `v3.2.0` plus the
  three commits of `feat/ui-settings-layout` that add `SettingsToc` and `settings-layout.css`, which CamOS v3.2.0 already
  ships but `v3.2.0` of the master does not have yet: drop the `PICK` lines when the master has them). `build.sh` checks it out
  into `.cache/` (git-ignored) and never copies its files into this repo: a change to the kit is made in the master, then
  `build.sh` + `tools/sync-ui --all`.
- **Items keep no build step and run offline.** Items are built by `./build.sh` (Maven) and served by the App Host from their
  `web/` folder; a Vite/npm build per item (360 of them) would add Node to every item's build and CI. One ES module with
  everything inside is imported with a relative path (`./vendor/agrhub-ui/agrhub-ui.js`), and Vue's template compiler is in
  it, so pages stay plain `.js` files with `template:` strings, as before.
- **One bundle for all, not a per-item tree-shake.** All of Element Plus is in (1.5 MB minified JS, ~480 KB gzip; 0.4 MB CSS):
  every item can use any component of the design system, and every item's copy is byte-identical, so git stores it once (one
  blob for 360 paths) and `--check` is a byte compare. The page loads it once from the App Host (LAN, cached).
- **Exact versions.** `package.json` pins every dependency, `package-lock.json` pins the tree; `scripts/licenses.mjs` rebuilds
  `LICENSES.md` from the lock and fails on a licence outside MIT/ISC/Apache-2.0/BSD; `dist/BUILD.json` records the sources.
- **No fonts.** The design's Outfit/Inter are SIL OFL, not in the allowed licences: the kit's font stack falls back to the
  system UI font (`system-ui`, Segoe UI, Roboto…).
- **What the item layer adds** (`src/item`, MIT, ours): `createItemApp` / `createPublicApp` (router, i18n, Element Plus
  locale, theme of the StreamOS console `sos.theme`, brand primary through the kit's `utils/palette.js` (and brightened for dark
  mode to 4.5:1, `brightenForDark`, since the palette keeps the raw brand there), the sign-in flow on a
  401, and the optional sign-in of a service whose status call is open: `signIn: 'optional'` + `signedIn(status)`, About), `ItemShell` (the kit's `AppShell` with the menu from the routes), `SignInPage` / `SignUpPage` /
  `ForgotPasswordPage` (CamOS's login card), `AboutPage`, `ItemSettingsLayout` + `SettingsSection` (CamOS's settings layout
  with the kit's `SettingsToc`), `StatusTag`, `StateBlock`, `ChartCard` + `BarChart` / `LineChart` / `DonutChart`
  (`chart-1..8`), `ListToolbar`, `useList` / `useResource` / `confirmDelete`, form rules, `LanguageSwitch`, and `novalidate` on every `el-form` (the page's rules and the REST validate; the browser's
  min/max/step check never blocks a submit silently; `data-native-validation` or `nativeValidation: true` keeps it). It also gives
  accessible names to the kit's folded menu and makes Element Plus's scrolling drawer/dialog bodies focusable (axe-core
  findings fixed here without editing the master; to report upstream: `AppSidebar` collapsed items need `aria-label`,
  `AppShell` main needs `tabindex`).
- **Theme key.** The kit keeps its theme in `<appId>_theme`; the item layer mirrors it to and from the console's `sos.theme`
  (and follows `prefers-color-scheme` when nothing is set), both ways and across tabs. The old `streamos.theme` key is gone.

## Tests

`npx vitest run` (run by `build.sh`): i18n (flat and nested keys, fallback, `sos.lang`, the kit's own strings), the theme sync with
`sos.theme`, the brand palette, the REST client (token, query, errors, 401), chart scales, `novalidate` on every `el-form`. The components are proven in the
browser by the pilots' and the templates' Playwright tests on a real App Host (`docs/UI.md`).

CI (`.github/workflows/items.yml`, job `ui-kit`) runs `build.sh --check` and `tools/sync-ui --all --check`; reading the
private `agrhub-media-core` from CI needs a read token for it (`git config url."https://x-access-token:${TOKEN}@github.com/".insteadOf https://github.com/`).
