# Changelog: FlyBot UI kit

Release tags `vX.Y.Z` of this repository. From 1.2.0 the bundle's own version (`ui-kit/package.json`, `ui-kit/dist/BUILD.json`)
is the release's version.

## 1.2.1
- About shows the licence when an item's status gives it as a plain string (`"license": "valid"`), not only as
  `license.state` or `licence`: `licenceState(status)` in `src/item/licence.js` reads the three shapes in that order. The tag
  colours are unchanged. Kit test: `licence on About`. (From #3, redone on 1.2.0.)

## 1.2.0
- Every `el-form` of a page made with `createItemApp` / `createPublicApp` is `novalidate`: the browser's own check of a number
  field (min / max / step: 0.5 in a field with no step, 24 over `max="23"`) no longer blocks a native submit without a word,
  before the page's rules run. The page's rules and the REST keep validating. `data-native-validation` on one `el-form`, or
  `createItemApp({ nativeValidation: true })`, keeps the browser's check. Kit test: `forms are novalidate`.
- The bundle's version is the release's: 1.2.0 (it said 1.0.0 in the v1.0.0 and v1.1.0 releases).
- `agrhub-media-core`'s tag `v3.2.0` now points at c12bed7 (3822a28 plus two Java-only merges; `ui/` unchanged), so
  `dist/BUILD.json` records that commit. The kit part of `agrhub-ui.js` / `agrhub-ui.css` is the same as a build at 3822a28.

## 1.1.0
- The kit synced with streamos-marketplace main (bundle 1.0.0; agrhub-media-core v3.2.0 + 3 picks of feat/ui-settings-layout).

## 1.0.0
- The AgrHub UI kit, the FlyBot design reference, the tools, and the FlyBot design tokens package (`flybot-tokens`).
