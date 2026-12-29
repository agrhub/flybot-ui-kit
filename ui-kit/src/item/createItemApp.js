// SPDX-License-Identifier: MIT
// An item page in one call:
//
//   createItemApp({
//     id: 'my-item', name: 'app.name', brand: '#1e88e5', messages: { en, vi },
//     routes: [
//       { path: '/', name: 'dashboard', component: Dashboard, meta: { label: 'nav.dashboard', icon: Icons.DataBoard, tab: true } },
//       { path: '/incidents', name: 'incidents', component: Incidents, meta: { label: 'nav.incidents', icon: Icons.Warning } },
//       { path: '/settings', name: 'settings', component: Settings, meta: { label: 'nav.settings', icon: Icons.Setting, order: 90 } }
//     ]
//   }).mount('#app')
//
// Installs Element Plus, vue-i18n (the kit's strings), a hash router (deep links: #/incidents), the theme of the
// StreamOS console, the item's brand primary; adds the About page (#/about); checks the item's `status` call: a 401 shows
// the sign-in page (the console's session, or a token). Every component gets t(key, params) and useItem().
// A service whose status call is open (reading needs no token, a change does): signIn: 'optional' and signedIn: (s) => s.admin;
// the top bar then offers the sign-in (or says signed in), a refused call opens it, and a token is kept only if signedIn(status).
// Every el-form is novalidate (the page's rules and the REST validate a value, not the browser's min/max/step check):
// nativeValidation: true keeps the browser's check for the whole page.
import { createApp, h } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import ElementPlus from 'element-plus'
import { configureAgrhubUi } from '@kit/config.js'
import { ITEM_KEY, createItemContext } from './context.js'
import { createApi, consoleToken, setConsoleToken, ApiError } from './api.js'
import { createItemI18n } from './i18n.js'
import { initItemTheme, applyBrand } from './theme.js'
import ItemRoot from './ItemRoot.vue'
import AboutPage from './AboutPage.vue'
import { startA11yPatches } from './a11y.js'

/** Sets novalidate on the <form> of every ElForm when it is mounted (unless that el-form has data-native-validation). */
export const formNoValidate = {
  mounted() {
    if (this.$options.name !== 'ElForm') return
    const el = this.$el
    if (!el || el.tagName !== 'FORM' || el.hasAttribute('data-native-validation')) return
    el.noValidate = true
  }
}

function baseApp(options, root, rootProps) {
  configureAgrhubUi({ appId: 'streamos', ...(options.kit || {}) })
  applyBrand(options.brand)
  initItemTheme()
  const i18n = createItemI18n(options.messages)
  const ctx = createItemContext(options)
  Object.defineProperties(ctx, {
    t: { value: i18n.t }, has: { value: i18n.has }, setLang: { value: i18n.setLang }
  })
  // reactive views of the language (a reactive object unwraps the refs)
  ctx.lang = i18n.lang
  ctx.languages = i18n.languages
  ctx.locale = i18n.locale
  const app = createApp({ render: () => h(root, rootProps) })
  app.use(ElementPlus)
  app.use(i18n.vueI18n)
  app.provide(ITEM_KEY, ctx)
  // t() in every template, as the old pages had it
  app.config.globalProperties.t = i18n.t
  app.config.globalProperties.item = ctx
  app.mixin({ mounted() { if (this.$root === this) startA11yPatches() } })
  // every el-form is novalidate: the browser's own check of a number field (min / max / step, so 0.5 with no step, or 24 over
  // max 23) would block a native submit without a word, before the page's rules run; the page's rules and the REST validate.
  // A page that wants the browser's check: createItemApp({ nativeValidation: true }), or data-native-validation on that el-form.
  if (options.nativeValidation !== true) app.mixin(formNoValidate)
  return { app, ctx, i18n }
}

export function createItemApp(options) {
  const routes = [...(options.routes || [])]
  if (options.about !== false && !routes.some((r) => r.name === 'about')) {
    routes.push({ path: '/about', name: 'about', component: options.about && options.about.component ? options.about.component : AboutPage,
      props: options.about && !options.about.component ? options.about : undefined, meta: { label: 'item.about', icon: undefined, hidden: true } })
  }
  if (!routes.some((r) => r.path === '/:pathMatch(.*)*')) routes.push({ path: '/:pathMatch(.*)*', redirect: '/' })
  const router = createRouter({ history: createWebHashHistory(), routes })
  const { app, ctx } = baseApp(options, ItemRoot, { signIn: options.signInPage || null, topbarActions: options.topbarActions || null })

  const tokenKey = options.tokenKey
  // optional sign-in: a call refused (401, or 403 while not signed in) opens the sign-in page, which can be left again
  const refused = (forbidden) => {
    if (ctx.signIn === 'none' || (forbidden && (ctx.signIn !== 'optional' || ctx.signedIn))) return
    ctx.needSignIn = true
  }
  ctx.api = createApi(options.id, { tokenKey, base: options.apiBase, onUnauthorized: () => refused(false), onForbidden: () => refused(true) })
  const statusPath = options.statusPath === undefined ? 'status' : options.statusPath
  // a status call that answers without a token (a service whose reading is open) says who is signed in: signedIn(status),
  // e.g. (s) => s.admin. Without it, an answer means signed in (the App Host refuses a status call without a session).
  const signedIn = typeof options.signedIn === 'function' ? options.signedIn : () => true
  ctx.refresh = async () => {
    if (!statusPath) { ctx.loading = false; return }
    ctx.loading = true
    try {
      ctx.status = await ctx.api(statusPath)
      ctx.signedIn = !!signedIn(ctx.status || {})
      // signed out by the status call itself: the page asks for the sign-in, unless reading is open (optional)
      ctx.needSignIn = !ctx.signedIn && ctx.signIn === 'token'
      ctx.error = ''
    } catch (e) {
      if (e.status === 401 || e.status === 403) { ctx.signedIn = false; ctx.needSignIn = ctx.signIn !== 'none' }
      else ctx.error = e.message
    } finally {
      ctx.loading = false
    }
  }
  ctx.signInWithToken = async (token) => {
    const s = await ctx.api(statusPath || 'status', { token })
    // an open status call answers any token: the token is good only if the answer says it is signed in
    if (!signedIn(s || {})) throw new ApiError(ctx.t('item.signIn.notEnough'), { status: 403 })
    setConsoleToken(token)
    await ctx.refresh()
  }
  ctx.signOut = () => {
    setConsoleToken(null)
    ctx.signedIn = false
    if (ctx.signIn === 'optional') { ctx.refresh(); return }
    ctx.status = null
    ctx.needSignIn = true
  }
  ctx.hasToken = () => !!consoleToken()
  app.use(router)
  const mount = app.mount.bind(app)
  app.mount = (el) => {
    ctx.refresh()
    router.isReady().then(() => mount(el))
    return app
  }
  app.router = router
  app.item = ctx
  return app
}

/**
 * A public page of an item (landing, watch, kiosk, share, portal): no shell, no console sign-in. routes are optional
 * (one `component` is enough). Same theme, language, brand, t() and useItem() (ctx.api without the console's token
 * unless `tokenKey` names the page's own session key).
 */
export function createPublicApp(options) {
  const routes = options.routes || [{ path: '/', name: 'home', component: options.component }]
  const router = createRouter({ history: createWebHashHistory(), routes: routes.map((r) => ({ ...r, meta: { ...(r.meta || {}), public: true } })) })
  const { app, ctx } = baseApp({ ...options, signIn: 'none' }, ItemRoot, {})
  ctx.loading = false
  ctx.api = createApi(options.id, { tokenKey: options.tokenKey || '-none-', base: options.apiBase })
  app.use(router)
  const mount = app.mount.bind(app)
  app.mount = (el) => {
    router.isReady().then(() => mount(el))
    return app
  }
  app.router = router
  app.item = ctx
  return app
}
