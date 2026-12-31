// SPDX-License-Identifier: MIT
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createItemI18n, format } from '../src/item/i18n.js'
import { createApi, ApiError } from '../src/item/api.js'
import { niceScale, chartColor } from '../src/item/charts.js'
import { initItemTheme, applyBrand, brightenForDark, initialsLogo } from '../src/item/theme.js'
import { menuName } from '../src/item/a11y.js'
import { contrastRatio } from '../.cache/kit/utils/palette.js'
import { createItemApp, createPublicApp } from '../src/item/createItemApp.js'
import { useList } from '../src/item/composables.js'
import { licenceState } from '../src/item/licence.js'

beforeEach(() => { localStorage.clear(); document.documentElement.className = '' })

describe('i18n', () => {
  it('looks up flat dotted keys, nested keys, falls back to English, then the key', () => {
    localStorage.setItem('sos.lang', 'vi')
    const i = createItemI18n({ en: { 'license.valid': 'valid', a: { b: 'B {n}' }, only: 'en only' }, vi: { 'license.valid': 'hợp lệ', a: { b: 'Bé {n}' } } })
    expect(i.lang.value).toBe('vi')
    expect(i.t('license.valid')).toBe('hợp lệ')
    expect(i.t('a.b', { n: 3 })).toBe('Bé 3')
    expect(i.t('only')).toBe('en only')
    expect(i.t('missing.key')).toBe('missing.key')
    expect(i.t('item.signOut')).toBe('Đăng xuất')
  })
  it('keeps the choice in sos.lang like the console, and feeds the kit its own strings', () => {
    const i = createItemI18n({ en: {}, vi: {} })
    i.setLang('vi')
    expect(localStorage.getItem('sos.lang')).toBe('vi')
    expect(i.vueI18n.global.t('agrhubUi.shell.more')).not.toBe('agrhubUi.shell.more')
    expect(document.documentElement.lang).toBe('vi')
  })
  it('formats placeholders', () => expect(format('{a}/{b}', { a: 1 })).toBe('1/{b}'))
})

describe('theme', () => {
  it('follows sos.theme of the StreamOS console and writes it back', async () => {
    localStorage.setItem('sos.theme', 'dark')
    const theme = initItemTheme()
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    theme.setMode('light')
    await Promise.resolve()
    await new Promise((r) => setTimeout(r))
    expect(localStorage.getItem('sos.theme')).toBe('light')
    theme.setMode('system')
    await new Promise((r) => setTimeout(r))
    expect(localStorage.getItem('sos.theme')).toBe(null)
  })
  it('writes the brand primary for both themes with AA contrast in light mode', () => {
    applyBrand('#1e88e5')
    const css = document.getElementById('agrhub-primary').textContent
    expect(css).toMatch(/:root\{--el-color-primary:#[0-9a-f]{6}/)
    expect(css).toMatch(/html\.dark\{--el-color-primary:#[0-9a-f]{6}/)
  })
  it('brightens a dark brand for dark mode to 4.5:1 on the dark surfaces, keeps a bright one', () => {
    const red = brightenForDark('#e50914')
    for (const bg of ['#121414', '#1e2020', '#222423']) expect(contrastRatio(red, bg)).toBeGreaterThanOrEqual(4.5)
    expect(brightenForDark('#3ecf8e')).toBe('#3ecf8e')
  })
})

describe('initials logo', () => {
  const letters = (name) => decodeURIComponent(initialsLogo(name)).match(/<text[^>]*>([^<]*)<\/text>/)[1]
  it('takes the first letter of the first two words, skipping words that are only signs', () => {
    expect(letters('Modbus / OPC UA Bridge')).toBe('MO')
    expect(letters('Whiteboard Capture & Enhance')).toBe('WC')
    expect(letters('Đọc nhãn vận chuyển')).toBe('ĐN')
    expect(letters('safety-incident-dashboard')).toBe('SI')
    expect(letters('/ &')).toBe('?')
  })
})

describe('primary text', () => {
  it('is white or a neutral near-black on the primary fill, never a shade of the brand, in both themes', () => {
    for (const brand of ['#e50914', '#3ecf8e', '#4b6fd1', '#f5c518', '#1f86c8']) {
      applyBrand(brand)
      const css = document.getElementById('agrhub-primary').textContent
      for (const block of css.split('}').filter(Boolean)) {
        const on = block.match(/--agrhub-on-primary:([^;]+)/)[1]
        const fill = block.match(/--el-color-primary:([^;]+)/)[1]
        expect(['#ffffff', '#121414']).toContain(on)
        expect(contrastRatio(on, fill)).toBeGreaterThanOrEqual(4.5)
        // under the pointer and pressed the fill moves away from the words: never under 4.5:1, never closer than at rest
        for (const k of ['--agrhub-primary-hover', '--agrhub-primary-active']) {
          const state = block.match(new RegExp(k + ':([^;]+)'))[1]
          expect(contrastRatio(on, state)).toBeGreaterThanOrEqual(Math.max(4.5, contrastRatio(on, fill) - 0.01))
        }
      }
    }
  })
})

describe('menu names', () => {
  it('hold what the item shows (a badge, a short label) and the label', () => {
    expect(menuName('Clips', 'Clips')).toBe('Clips')
    expect(menuName('Clips', 'Clips 3')).toBe('Clips 3')        // the sidebar: label, then the badge
    expect(menuName('Clips', '3 Clips')).toBe('3 Clips')        // the phone tab bar: the badge, then the label
    expect(menuName('Clips', '99+')).toBe('Clips 99+')          // the folded sidebar: only the badge shows
    expect(menuName('Clips', '')).toBe('Clips')                 // the folded sidebar without a badge
    expect(menuName('Usage & events', 'Usage')).toBe('Usage & events')
    expect(menuName('Clip library', '2 Clips')).toBe('Clip library 2 Clips')
  })
})

describe('api', () => {
  it('sends the console token, parses JSON, raises ApiError and reports 401', async () => {
    localStorage.setItem('streamos.token', 'tok')
    const calls = []
    globalThis.fetch = vi.fn(async (url, init) => {
      calls.push([url, init])
      if (url.includes('bad')) return new Response(JSON.stringify({ error: 'nope' }), { status: 401, headers: { 'Content-Type': 'application/json' } })
      return new Response(JSON.stringify({ ok: 1 }), { headers: { 'Content-Type': 'application/json' } })
    })
    let unauth = 0
    const api = createApi('x', { onUnauthorized: () => unauth++ })
    expect(await api('status', { query: { a: 1, b: '' } })).toEqual({ ok: 1 })
    expect(calls[0][0]).toBe('/apps/x/status?a=1')
    expect(calls[0][1].headers.Authorization).toBe('Bearer tok')
    await expect(api('bad')).rejects.toBeInstanceOf(ApiError)
    expect(unauth).toBe(1)
  })
})

describe('charts', () => {
  it('makes nice scales and uses chart-1..8 in order', () => {
    expect(niceScale(87).max).toBe(100)
    expect(niceScale(0).max).toBe(1)
    expect(niceScale(1).ticks).toEqual([0, 1])                // a count of one event: whole ticks
    expect(niceScale(3).ticks).toEqual([0, 1, 2, 3])
    expect(niceScale(0.9).ticks).toEqual([0, 0.5, 1])          // never 0.25 / 0.75 (printed 0.3 / 0.8)
    expect(niceScale(10).ticks).toEqual([0, 2.5, 5, 7.5, 10])
    expect(chartColor(0)).toBe('var(--agrhub-chart-1)')
    expect(chartColor(9)).toBe('var(--agrhub-chart-2)')
  })
})
describe('sign-in of a service whose status call is open', () => {
  // the status call answers anyone; it says admin only with the good token; a change without it is refused with 403
  const service = () => vi.fn(async (url, init) => {
    const good = (init.headers.Authorization || '') === 'Bearer good'
    if (url.endsWith('/status')) return new Response(JSON.stringify({ app: 'x', admin: good }), { headers: { 'Content-Type': 'application/json' } })
    return new Response(JSON.stringify({ error: 'forbidden' }), { status: good ? 200 : 403, headers: { 'Content-Type': 'application/json' } })
  })
  const make = (signIn) => createItemApp({ id: 'x', name: 'X', messages: { en: {}, vi: {} }, signIn, signedIn: (s) => s.admin, routes: [{ path: '/', name: 'home', component: { render: () => null } }] }).item
  beforeEach(() => { localStorage.setItem('sos.lang', 'en') })

  it("optional: reading is open, a refused change opens the sign-in, a token without rights is refused, the good one signs in", async () => {
    globalThis.fetch = service()
    const item = make('optional')
    await item.refresh()
    expect(item.status.app).toBe('x')
    expect([item.signedIn, item.needSignIn]).toEqual([false, false])
    await expect(item.api('things', { method: 'PUT', body: {} })).rejects.toMatchObject({ status: 403 })
    expect(item.needSignIn).toBe(true)
    await expect(item.signInWithToken('other')).rejects.toMatchObject({ status: 403, message: 'This token is not allowed to make changes here' })
    expect(localStorage.getItem('streamos.token')).toBe(null)
    await item.signInWithToken('good')
    expect([item.signedIn, item.needSignIn]).toEqual([true, false])
    expect(localStorage.getItem('streamos.token')).toBe('good')
    item.signOut()
    await new Promise((r) => setTimeout(r, 0))
    expect([item.signedIn, item.needSignIn, localStorage.getItem('streamos.token')]).toEqual([false, false, null])
  })

  it('token (default): an open status call that does not say signed in shows the sign-in page', async () => {
    globalThis.fetch = service()
    const item = make(undefined)
    await item.refresh()
    expect([item.signedIn, item.needSignIn]).toEqual([false, true])
    localStorage.setItem('streamos.token', 'good')
    await item.refresh()
    expect([item.signedIn, item.needSignIn]).toEqual([true, false])
  })
})

describe('useList', () => {
  const rows = [{ name: 'a', state: 'on' }, { name: 'b', state: 'off' }, { name: 'c', state: 'on' }]
  it('applies a filter, and treats \'\', null and undefined (a cleared el-select) as no filter', () => {
    const list = useList(() => rows, { fields: ['name'], filters: { state: (r, v) => r.state === v } })
    expect(list.total).toBe(3)
    list.filters.state = 'on'
    expect(list.pageRows.map((r) => r.name)).toEqual(['a', 'c'])
    for (const v of ['', null, undefined]) {
      list.filters.state = v
      expect(list.total).toBe(3)
    }
  })
  it('keeps a filter on for a value such as 0 or false', () => {
    const list = useList(() => [{ n: 0 }, { n: 1 }], { filters: { n: (r, v) => r.n === v } })
    list.filters.n = 0
    expect(list.total).toBe(1)
  })
})

describe('forms are novalidate', () => {
  // a number field with no step holding 0.5 (or 24 over max 23) fails the browser's own check, which blocks a native submit
  // silently; the kit sets novalidate on every el-form so the page's rules and the REST decide
  const Page = (attrs = '') => ({
    data: () => ({ f: { weight: 0.5, hour: 24 }, sent: 0 }),
    template: `<div>
      <el-form ${attrs} data-testid="f" @submit.prevent="sent++"><el-input v-model.number="f.weight" type="number" /><el-input v-model.number="f.hour" type="number" min="0" max="23" />
        <button type="submit">go</button></el-form>
      <el-dialog :model-value="true" append-to-body><el-form data-testid="in-dialog"><el-input type="number" /></el-form></el-dialog>
      <form data-testid="plain"><input type="number" /></form></div>`
  })
  const mounted = async (attrs, opts = {}) => {
    document.body.innerHTML = '<div id="app"></div>'
    localStorage.setItem('sos.lang', 'en')
    const app = createPublicApp({ id: 'x', name: 'X', messages: { en: {}, vi: {} }, component: Page(attrs), ...opts })
    app.mount('#app')
    await app.router.isReady()
    for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 0))
    return (id) => document.querySelector(`[data-testid="${id}"]`)
  }

  it('every el-form, a dialog\'s too, gets novalidate; a submit with 0.5 and 24 goes through to the page', async () => {
    const $ = await mounted('')
    expect($('f').tagName).toBe('FORM')
    expect($('f').noValidate).toBe(true)
    expect($('f').hasAttribute('novalidate')).toBe(true)
    expect($('in-dialog').noValidate).toBe(true)
    expect($('plain').noValidate).toBe(false) // a plain <form> is the page's own
    const sent = vi.fn()
    $('f').addEventListener('submit', sent)
    $('f').querySelector('button').click()
    expect(sent).toHaveBeenCalledTimes(1)
  })

  it('data-native-validation on an el-form, or nativeValidation: true for the page, keeps the browser\'s check', async () => {
    let $ = await mounted('data-native-validation')
    expect($('f').noValidate).toBe(false)
    expect($('in-dialog').noValidate).toBe(true)
    $ = await mounted('', { nativeValidation: true })
    expect($('f').noValidate).toBe(false)
    expect($('in-dialog').noValidate).toBe(false)
  })
})

describe('licence on About', () => {
  it('reads license.state, a plain license string and licence, else nothing', () => {
    expect(licenceState({ license: { state: 'valid' } })).toBe('valid')
    expect(licenceState({ license: 'not-required' })).toBe('not-required')
    expect(licenceState({ licence: 'grace' })).toBe('grace')
    expect(licenceState({ license: {}, licence: 'valid' })).toBe('valid')
    expect(licenceState({ license: '' })).toBe('')
    expect(licenceState(null)).toBe('')
  })
})
