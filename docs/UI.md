# The UI of an item (AgrHub design system, FlyBot)

Every page of an app, plugin or model in this repo is built on **one** design: the AgrHub design system (FlyBot,
[`docs/design/flybot/`](design/flybot/README.md)), the same as the CamOS app (landing, sign-in, sign-up, management pages,
dashboard, admin). This guide says which pages an item needs, how to build each one with the kit, what to check, and how to
move an old page to the kit (phase 2).

- **Kit**: `ui-kit/` (see [ui-kit/README.md](../ui-kit/README.md)): the AgrHub UI kit of `agrhub-media-core/ui` (never forked)
  plus the item layer of this repo, prebuilt into one ES module and one stylesheet, with Vue, vue-router, vue-i18n, Element
  Plus and its icons inside. No build step in an item; it works offline on the App Host.
- **Copy in an item**: `web/vendor/agrhub-ui/` (put there by `tools/sync-ui`, never edited).
- **Template**: `templates/app-java/web/` (and the three app templates that extend it). `tools/new-item` makes a new item on
  the kit.
- **Checks**: `tools/sync-ui --check`, `tools/lint-ui`, the UI audit of the Playwright tests (`tools/lib/ui-audit.js`), all
  three read by `tools/make-media --check` (PLAN §6, "UI").

Pilots (all four on a real App Host, light/dark, desktop/iPad/phone, vi/en, axe-core clean):
`apps/abandoned-baggage-transit` (operations), `apps/safety-incident-dashboard` (analytics dashboard),
`apps/linear-playout` (control room), `apps/ott-portal` (public pages with its own viewer accounts + CMS).

## 1. Which pages an item needs

| item | pages |
|---|---|
| every item with a `web/` page | **App shell** (sidebar, top bar, phone tab bar), **sign-in** (the console's session or an API token), **About** (version, licence, edition, what it does), **Settings** (CamOS settings layout) |
| an operations app (alerts, incidents, devices, zones…) | **Dashboard** (what to act on first), **management pages** (list + filters + pagination, detail drawer, create/edit form with validation) |
| an analytics app (reports, KPIs, trends) | **Dashboard** with StatCards and charts (`chart-1..8`), filters in the page header, table views of each chart |
| a control UI (playout, switcher, PTZ, recording) | **Control page** (state, live actions, confirmations), plus the management pages it drives |
| an item with **public pages** (share, kiosk, portal, player, display, widget) | `createPublicApp`: no shell; a visitor page uses **PublicLayout** + Landing sections; a kiosk/display/widget page is a single full-screen component |
| an item with **its own end-user accounts** (OTT/portal, reseller, e-learning) | **Sign-in** (email + password), **Sign-up** (consent), **Forgot password** only when the REST has a reset; an **Account** page (password, my data, delete) |
| a plugin or a model with a settings page | shell + **Settings** + **About**; no dashboard unless the plugin keeps figures |

Do not invent accounts: an item without end-user accounts uses the console's session only (no sign-up, no "forgot password").

## 2. Start a page

```html
<!-- web/index.html -->
<link rel="stylesheet" href="vendor/agrhub-ui/agrhub-ui.css">
<script>try { var t = localStorage.getItem('sos.theme'); if (t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark') } catch (e) {}</script>
<div id="app"></div>
<script type="module" src="app.js"></script>
```

```js
// web/app.js
import { createItemApp, Icons } from './vendor/agrhub-ui/agrhub-ui.js'
import { messages } from './i18n.js'
import Dashboard from './pages/dashboard.js'
import Incidents from './pages/incidents.js'
import Settings from './pages/settings.js'

createItemApp({
  id: 'my-item',                 // REST base /apps/my-item/ (on the StreamOS Hub: /StreamOSHub/apps/my-item/, found from the page's URL)
  name: 'appName', tagline: 'tagline',   // message keys
  brand: '#4591de',              // the item's brand: the ONE colour literal allowed (tools/lint-ui); deepened for light mode (utils/palette.js), brightened for dark mode (brightenForDark): AA in both
  messages,                      // { en, vi } (+ ja, fr, es, zh if the item has them)
  routes: [
    { path: '/', name: 'dashboard', component: Dashboard, meta: { label: 'nav.dashboard', icon: Icons.DataBoard, tab: true, order: 10 } },
    { path: '/incidents', name: 'incidents', component: Incidents, meta: { label: 'nav.incidents', icon: Icons.WarningFilled, tab: true, order: 20, badge: () => openCount() } },
    { path: '/settings', name: 'settings', component: Settings, meta: { label: 'nav.settings', icon: Icons.Setting, order: 90 } }
  ]
}).mount('#app')
```

`createItemApp` installs Element Plus (locale of the language), vue-i18n (the kit's own strings), a **hash router** (deep links:
`#/incidents?state=OPEN`), the theme of the StreamOS console, the brand primary, the **About** page (`#/about`), the sign-in
page and the shell. It calls `GET <id>/status`: 401/403 shows the sign-in page; another error shows the "App Host does not
answer" banner over the shell. Options: `statusPath` (another call, or `null`), `signIn: 'none'`, `signIn: 'optional'` with
`signedIn: (status) => status.admin` (a service whose `status` answers without a token: reading is open, the top bar offers the sign-in or says
signed in, a call refused with 401/403 opens the sign-in page, which can be left, and a token is kept only if `signedIn` says so with it;
with the default `signIn: 'token'`, `signedIn` false shows the sign-in page), `signInPage` (a component),
`topbarActions` (a component in the top bar), `about: { description, features, extra }` or `about: false`, `tokenKey`, `apiBase`.

A page is a plain component object with a `template` string (the bundle has Vue's template compiler):

```js
// web/pages/incidents.js
import { useItem, useResource, useList, PageHeader, ListToolbar, StateBlock, StatusTag, Icons } from '../vendor/agrhub-ui/agrhub-ui.js'
export default {
  components: { PageHeader, ListToolbar, StateBlock, StatusTag },
  setup() {
    const item = useItem()                                    // id, t, lang, locale, status, api, refresh, signOut
    const res = useResource(() => item.api('incidents'), { poll: 5000, initial: [] })
    const list = useList(() => res.data, { fields: ['stream', 'zone'], filters: { state: (r, v) => r.state === v } })
    return { res, list, Icons }
  },
  template: `...`                                            // t('key') works in every template
}
```

**Public pages** (`share.html`, `kiosk.html`, a portal): `createPublicApp({ id, name, brand, messages, component | routes, tokenKey })`
gives the same theme, language, `t()`, `useItem()` and `item.api` (with the page's own session key, never the console's token),
without the shell or the console sign-in.

### Theme and language

- Theme: **follows the StreamOS console** (`localStorage "sos.theme"`: `light`, `dark`, none = the device's
  `prefers-color-scheme`), both ways and across tabs; the old `streamos.theme` key is gone. Dark mode is `html.dark`.
- Language: `sos.lang` (the console's), `?lang=vi|en` for a link, else the browser's. vi + en at least; the kit's strings are in six languages.
- `item.*` message keys are the kit's own (sign-in, About, tables…): an item can override one, but must not define a top-level
  key `item`.

## 3. The components

From `vendor/agrhub-ui/agrhub-ui.js` (`import { … }`): all of Vue (`ref`, `computed`, `h`…), vue-router (`useRoute`,
`useRouter`), Element Plus (`ElMessage`, `ElMessageBox`; every `el-*` tag is registered), the icons as `Icons.<Name>`, the AgrHub
kit and the item layer.

| need | use | notes |
|---|---|---|
| page title row | `PageHeader` (kit) | `title`, `subtitle`, slot `actions` (filters, the one primary button) |
| key figure | `StatCard` (kit) in `<div class="item-stats">` | `label`, `value`, `unit`, `description`, `icon`, `type` (`danger` when the operator must act); link it to the filtered list |
| status | `StatusTag` | `type` = success/warning/danger/info/primary + **words** (never colour alone); `dot` for live states |
| loading / error / empty | `StateBlock` | `loading`, `error` (with `retry`), `empty` + `empty-text`; wraps the table or chart |
| a list | `el-table` in `el-card class="item-table-card"`, `ListToolbar` above (search, filters, count, actions), `el-pagination` in `.item-pagination` | `useList(getter, { fields, filters, pageSize })`, `@sort-change="list.onSort"`; a server-side list keeps its own page/query |
| a row's detail | `el-drawer` (560px; full screen on phones) with `el-descriptions`, `el-timeline` for history | row click opens it: `row-class-name="is-clickable"` |
| create / edit | `el-dialog` (short) or `el-drawer` (long) with `el-form :rules` (`requiredRule`, `emailRule`, `minLengthRule`, `sameAsRule`, ranges `{ type: 'number', min, max }`) | validate in the page first; show the REST's refusal in an `el-alert` inside the form. Every `el-form` is `novalidate` (kit 1.2.0): the browser's min/max/step check of a number field never blocks a submit; `data-native-validation` on one form, or `createItemApp({ nativeValidation: true })`, keeps it |
| delete / dangerous action | `confirmDelete(t, name)` or `ElMessageBox.confirm` with `confirmButtonClass: 'el-button--danger'` | never `window.confirm` |
| done | `ElMessage.success(t('item.saved'))` | errors: `ElMessage.error` or the form's alert |
| a chart | `ChartCard` + `BarChart` / `LineChart` / `DonutChart` | series in `chart-1..8` order; each chart has a hidden table for screen readers; give a "table view" for exact numbers |
| a chart the kit has not | SVG in the item, colours `var(--agrhub-chart-N)` / `--el-color-*`, labels outside filled shapes | see `safety-incident-dashboard/web/charts.js` |
| settings | `ItemSettingsLayout` (navigation card + sections, `SettingsToc` from 2 sections) + `SettingsSection` or one `el-form class="el-col settings-wide"` | section in the query (`?section=`), one save per section |
| About | automatic (`#/about`, profile menu) | text from messages `about.description`, `about.features` (`a|b|c`) |
| sign-in / sign-up / forgot | `SignInPage` (`mode: token` automatic, `mode: account` with `submit`), `SignUpPage`, `ForgotPasswordPage` | CamOS login card (`AuthLayout`) |
| public landing | `PublicLayout`, `HomeLanding` or `LandingHero` / `LandingFeatures` / `LandingSteps` / `LandingPlans` / `LandingCta` / `LandingFooter`, `LegalPage` (kit) | content already translated (a `computed` of `t()`) |
| language | `LanguageSwitch` (in the shell already) | |

Layout helpers (`item.css`): `item-page` (column, 16px gap), `item-stats`, `item-grid-2`, `item-grid-3` (2:1), `item-kv`
(key/value list), `item-actions`, `item-form-actions`, `item-muted`, `item-card-title`, `item-card-caption`, `item-sr-only`.
Spacing tokens `--agrhub-space-1..8`, chart tokens `--agrhub-chart-1..8`, `--agrhub-risk-low|moderate|high`.

### Do / don't

| do | don't |
|---|---|
| colours from tokens: `--el-color-*`, `--el-text-color-*`, `--el-bg-color*`, `--el-border-color*`, `--agrhub-chart-*`; status from the component `type` | hex/rgb/named colours in an item (lint), gradients, glows, glass (`backdrop-filter`), coloured shadows |
| one primary button per view; `round` only on the sign-in submit and landing CTAs | several primary buttons, icon-only buttons without `aria-label` |
| `el-card shadow="never"`, flat surfaces, 16px card radius | custom card/kpi/table CSS (`.card`, `.kpi`, `.grid`, `.tabs` of the old template) |
| what to act on first at the top of the dashboard (overdue, open, alarms), linked to the filtered list | version / licence / uptime tiles on the main screen (they are on About) |
| status = colour + words; series labelled | colour alone |
| every string in vi and en (`t('…')`) | strings in templates; `alert()`/`confirm()` |
| `data-testid` on what tests click: on `el-input`/`el-select`/`el-button` it reaches the element; on `el-date-picker`, wrap it | testids on table cells to find a row (use `.el-table__row`) |

## 4. Accessibility (WCAG 2.1 AA) and widths

- The kit's tokens are AA (text 4.5:1 in both themes; the brand primary is deepened by `utils/palette.js`); custom text on a
  coloured fill uses `--el-text-color-primary` on a light `color-mix()` of the colour, or the label goes outside the shape.
- Every control has a name (`aria-label` when there is no visible label; a visible label must be part of the name), focus is
  visible (2px primary outline), scrolling regions are focusable (the kit patches Element Plus drawers/dialogs and the shell),
  charts have `role="img"` + `aria-label` + a hidden data table, live states use words.
- Widths checked by the audit: **desktop 1440×900**, **iPad 820×1180** (sidebar folds to icons), **phone 390×844** (bottom
  tab bar with "More", dialogs near full-width, drawers full screen, tables scroll inside their card, `item-stats` two per row).
- The audit (`tools/lib/ui-audit.js`, copied to `e2e/ui-audit.js` by `tools/sync-ui`) opens each page in light and dark, vi and
  en, on the three widths, screenshots it to `docs/screenshots/<page>-<width>-<theme>-<lang>.png` and runs axe-core (WCAG 2.0/2.1
  A + AA); a serious or critical finding fails the test and `make-media --check`.

```js
const audit = require('./ui-audit.js')
test('UI audit: light and dark, vi and en, desktop, iPad and phone, axe-core', async ({ page }) => {
  test.setTimeout(300000)
  await audit.signIn(page, TOKEN)
  const rows = await audit.pages(page, [
    { name: 'dashboard', url: UI + '#/', ready: '[data-testid=status-card]' },
    { name: 'incident', url: UI + '#/incidents', ready: '[data-testid=incidents]', before: async (p) => { /* open the drawer */ } }
  ], { dir: SHOTS })
  expect(audit.blocking(rows)).toEqual([])
})
```

## 5. Definition of Done (PLAN §6, "UI")

`tools/make-media <item> --check` (and CI's publish) checks, for an item with `web/vendor/agrhub-ui`:

1. `ui-kit`: the copy is exactly `ui-kit/dist` and `e2e/ui-audit.js` is `tools/lib/ui-audit.js` (`tools/sync-ui --check`); every
   `web/*.html` loads the kit's CSS; no `vue.esm-browser`; `LICENSES.md` lists the kit.
2. `ui-colours`: `tools/lint-ui` finds no colour literal and no old glass style.
3. `ui-audit`: `docs/screenshots/ui-audit.json` has pages in light **and** dark, vi **and** en, the screenshots it names exist,
   and no serious/critical axe-core finding.

An item not on the kit yet is a warning ("not on the AgrHub UI kit yet"), not a failure, until phase 2 is done; then the
`uses_kit` branch of `tools/lib/uicheck.py` turns it into a failure.

## 6. Phase 2: moving an item to the kit (the recipe)

One item = one commit "Move the <name> page to the AgrHub UI kit" (with its tests), then one commit for the regenerated
screenshots/media if any. Budget: a small page (< 400 lines of JS) ≈ 30–45 min, a mid page (400–900) ≈ 1–1.5 h, a big one ≈ 2–3 h.

1. **Read** `web/app.js`, `web/i18n.js`, `web/*.html`, `e2e/*.spec.js`, `e2e/media.scenario.js`. List the old screens: the
   `tab` values (or sections), the token card, the status card, each `<section class="card">`, each form, each table.
2. **Map** them (table below) and decide the routes: one route per old tab; a detail panel becomes a drawer; a form becomes a
   dialog/drawer (create/edit) or a settings section.
3. **Vendor the kit**: `tools/sync-ui apps/<slug>` (adds `web/vendor/agrhub-ui/`, `e2e/ui-audit.js`, removes the old Vue).
4. **Rewrite `index.html`** (section 2), **`app.js`** with `createItemApp` and the routes, **`pages/*.js`** per route. Keep
   the REST calls as they are; replace the hand-made `api()` with `item.api(path, { method, body, query })` (401 → sign-in
   page automatically). Keep `data-testid`s where they still mean the same thing.
5. **Delete**: `web/style.css` (keep only what the kit has no component for, in a small `web/<slug>.css` with tokens), the
   token card, `needToken`/`useToken`/`storedToken`, `pickLang`/`setLang`/the language `<select>`, the `streamos.theme`
   script, the version/licence/uptime/pro tiles (→ About), `vendor/vue.esm-browser.prod.js`, any `confirm()`/`alert()`.
6. **Strings** (`i18n.js`): keep the keys; delete `token`, `tokenHelp`, `useToken`, `version`, `licence`, `uptime`, `pro`,
   `language`, `error`, `license.*`; add `appName`, `tagline`, `nav.*` (if not there), page subtitles, `about.description`,
   `about.features`, validation texts; the same keys in vi and en (`node -e` check in section 7). Never a top-level key `item`.
7. **Brand**: pick the item's colour once (`brand:` in `createItemApp`; catalogue category colour or one of
   `primary-teal/indigo/ocean/violet/amber/rose/slate` of `tokens.json`).
8. **Tests**: update `e2e/*.spec.js` (hash routes instead of tab clicks: `goto(UI + '?lang=en#/incidents')`; `el-select`:
   click the select then the option's testid in `.el-select-dropdown:visible`; a StatCard's number:
   `.locator('.agrhub-stat-card__value')`; a table row: `getByTestId('table').locator('.el-table__row')`; "Saved":
   `.el-message--success`; a confirm: `.el-message-box` button), add the **UI audit test**, `axe-core` 4.14.1 in
   `e2e/package.json` (`npm install` updates the lock), update `e2e/media.scenario.js` the same way.
9. **LICENSES.md**: replace the Vue row with the kit bundle row, add axe-core (tests only) — see a pilot.
10. **Run**: `tools/lint-ui apps/<slug>`, `./build.sh`, `STREAMOS_HOME=… ./host-test.sh` (Playwright on the real App Host, the
    UI audit included), `STREAMOS_HOME=… tools/make-media apps/<slug>`, `tools/make-media apps/<slug> --check`.
11. **REPORT.md / DESIGN.md**: one line each ("UI on the AgrHub kit, audit: N pages × 3 widths × 2 themes × 2 languages, 0
    serious/critical").

### Old → new map

| old (template `app-java` and its copies) | new |
|---|---|
| `<header class="bar">` (title, refresh, language select) | the shell's top bar (title = menu label) + `PageHeader` (title, subtitle, `actions`: refresh, filters, the primary button) |
| `<nav class="tabs">` / `tab === 'x'` | routes + sidebar menu (`meta.label`, `meta.icon`, `meta.tab` for the phone tab bar, `meta.order`, `meta.badge`) |
| `section.card` + `h2` | `el-card shadow="never"` with `#header` → `span.item-card-title` |
| `.grid` of `.kpi` | `div.item-stats` of `StatCard` (only what to act on; version/licence/uptime → About) |
| `table` | `el-table` (+ `ListToolbar`, `el-pagination`, `StateBlock`) |
| `p.sub` "none yet" | `StateBlock :empty` / `el-empty` |
| `p.error` | `el-alert type="error"` in the form, `ElMessage.error`, or `StateBlock :error` with retry |
| `p.ok` "Saved" | `ElMessage.success` |
| `.tag`, `.st.OPEN`, `.pill` | `StatusTag :type` + words |
| `<form class="form">` with `input`/`select`/checkbox | `el-form label-position="top" :rules` with `el-input`, `el-select`, `el-switch`, `el-date-picker`, `el-input type="number"` |
| detail section under a table | `el-drawer` opened by a row click |
| settings section with many fields | `ItemSettingsLayout` with sections in the navigation card |
| `confirm('…')` | `confirmDelete(t, name)` / `ElMessageBox.confirm` |
| hand-drawn SVG chart with `--sos-*`/hex colours | `BarChart`/`LineChart`/`DonutChart`, or the SVG with `--agrhub-chart-N` |
| token card (`needToken`) | gone: the kit's sign-in page |
| a public page (`share.html`, `kiosk.html`…) | `createPublicApp` with its component; a visitor page in `PublicLayout` |

## 7. Checks while migrating

```bash
tools/sync-ui apps/<slug> && tools/lint-ui apps/<slug>
node -e "import('./apps/<slug>/web/i18n.js').then(m=>{const e=Object.keys(m.messages.en),v=Object.keys(m.messages.vi);console.log(e.filter(k=>!v.includes(k)),v.filter(k=>!e.includes(k)))})"
(cd apps/<slug> && ./build.sh && STREAMOS_HOME=<StreamOS, built> ./host-test.sh)
STREAMOS_HOME=<StreamOS, built> tools/make-media apps/<slug> && tools/make-media apps/<slug> --check
```

When the kit changes (a new `agrhub-media-core` ref in `ui-kit/SOURCE`, or the item layer): `ui-kit/build.sh`, then
`tools/sync-ui --all`, then the host tests of the items on the kit (their screenshots change).

## 8. Phase 2 split

362 pages: 292 apps (+ 47 with extra public pages), 67 plugins, 3 models; about 159 000 lines of page JS. By size: 143 small
(< 400 lines), 215 mid (400–900), 4 big.

| batch | items per session | sessions |
|---|---|---|
| plugins + models (mostly one settings page) | 12–15 | 5 |
| small apps (< 400 lines) | 8–10 | 10 |
| mid apps (400–900 lines) | 5–6 | 25 |
| apps with public pages (share/kiosk/portal/player/display) | 3–4 | 12 |
| big apps + portals with accounts (reseller-portal, elearning-vod-portal, league-streaming-portal, live-shopping) | 1–2 | 4 |

About **55 sessions**, 3–4 in parallel per account (PLAN §5.7): roughly 14 waves. Order: plugins/models first (fast, prove the
recipe at scale), then by catalogue category so one session sees similar pages (security ops, retail, broadcast, analytics…),
the four account portals last. Each session: one branch, one PR, one commit per item, the host test of each item green, its
media regenerated.
