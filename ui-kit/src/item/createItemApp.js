// SPDX-License-Identifier: Apache-2.0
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
import { createApp, h } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import ElementPlus from 'element-plus'
import { configureAgrhubUi } from '@kit/config.js'
import { ITEM_KEY, createItemContext } from './context.js'
import { createApi, consoleToken, setConsoleToken } from './api.js'
import { createItemI18n } from './i18n.js'
import { initItemTheme, applyBrand } from './theme.js'
import ItemRoot from './ItemRoot.vue'
import AboutPage from './AboutPage.vue'
import { startA11yPatches } from './a11y.js'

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
  ctx.api = createApi(options.id, { tokenKey, base: options.apiBase, onUnauthorized: () => { if (ctx.signIn !== 'none') ctx.needSignIn = true } })
  const statusPath = options.statusPath === undefined ? 'status' : options.statusPath
  ctx.refresh = async () => {
    if (!statusPath) { ctx.loading = false; return }
    ctx.loading = true
    try {
      ctx.status = await ctx.api(statusPath)
      ctx.needSignIn = false
      ctx.error = ''
    } catch (e) {
      if (e.status === 401 || e.status === 403) ctx.needSignIn = ctx.signIn !== 'none'
      else ctx.error = e.message
    } finally {
      ctx.loading = false
    }
  }
  ctx.signInWithToken = async (token) => {
    await ctx.api(statusPath || 'status', { token })
    setConsoleToken(token)
    await ctx.refresh()
  }
  ctx.signOut = () => {
    setConsoleToken(null)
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
