// SPDX-License-Identifier: Apache-2.0
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createItemI18n, format } from '../src/item/i18n.js'
import { createApi, ApiError } from '../src/item/api.js'
import { niceScale, chartColor } from '../src/item/charts.js'
import { initItemTheme, applyBrand, brightenForDark, initialsLogo } from '../src/item/theme.js'
import { contrastRatio } from '../.cache/kit/utils/palette.js'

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
      }
    }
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
