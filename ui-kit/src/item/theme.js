// SPDX-License-Identifier: MIT
// The theme of an item page follows the StreamOS console: localStorage "sos.theme" ("light" | "dark", none = the
// device's setting, prefers-color-scheme). The kit's useTheme() (ThemeToggle, the "More" sheet) drives <html class=dark>;
// this keeps both in step, both ways, and across tabs. The item's brand primary comes from utils/palette.js.
import { watch } from 'vue'
import { useTheme } from '@kit/composables/useTheme.js'
import { primaryPalette, contrastRatio, mix } from '@kit/utils/palette.js'
import { readStorage, writeStorage } from '@kit/utils/storage.js'

export const THEME_KEY = 'sos.theme'
const fromConsole = () => {
  const v = readStorage(THEME_KEY)
  return v === 'light' || v === 'dark' ? v : 'system'
}

let started = false
export function initItemTheme() {
  const theme = useTheme()
  theme.initTheme()
  theme.setMode(fromConsole())
  if (started) return theme
  started = true
  watch(theme.mode, (mode) => writeStorage(THEME_KEY, mode === 'system' ? null : mode))
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key === THEME_KEY) theme.setMode(fromConsole())
    })
  }
  return theme
}

// the dark surfaces of the kit's tokens (page, card, fill): the dark primary must reach 4.5:1 on all of them
const DARK_SURFACES = ['#121414', '#1e2020', '#222423']
const ON_PRIMARY_DARK = DARK_SURFACES[0]

/** The brand made readable in dark mode: lightened (mixed toward white) until it has 4.5:1 on the dark surfaces (WCAG AA). */
export function brightenForDark(brand) {
  for (let w = 0; w <= 1.0001; w += 0.02) {
    const c = mix(brand, '#ffffff', w)
    if (DARK_SURFACES.every((bg) => contrastRatio(c, bg) >= 4.5)) return c
  }
  return '#ffffff'
}

/** The fills of a primary button under the pointer and pressed. Element Plus takes the light-3 tint for hover (paler: white words
 * drop under 4.5:1) and dark-2 for pressed (darker: in dark mode the near-black words drop under 4.5:1). Here both move AWAY
 * from the words: darker when they are white, lighter when they are near-black, so the ratio only grows. */
export function primaryStates(fill, on) {
  const away = on === '#ffffff' ? '#000000' : '#ffffff'
  const step = (w) => {
    let c = mix(fill, away, w)
    for (let x = w; contrastRatio(c, on) < 4.5 && x < 1; x += 0.02) c = mix(fill, away, x)
    return c
  }
  return { '--agrhub-primary-hover': step(0.12), '--agrhub-primary-active': step(0.24) }
}

/** The item's brand colour as the primary of both themes (a <style> after the kit's tokens): utils/palette.js deepens it for
 * light mode; a dark brand is brightened for dark mode (an operator's red or navy stays readable there too). */
export function applyBrand(brand) {
  if (!brand || typeof document === 'undefined') return
  const { light, dark } = primaryPalette(brand, { dark: brightenForDark(brand) })
  // the words on a primary fill: white, or else a neutral near-black (the dark page), never a deeper shade of the brand: a red
  // button with dark-red words reads as red on red, however good its ratio (the brightened primary has 4.5:1 on that page colour)
  for (const v of [light, dark]) {
    if (v['--agrhub-on-primary'] !== '#ffffff') v['--agrhub-on-primary'] = ON_PRIMARY_DARK
    Object.assign(v, primaryStates(v['--el-color-primary'], v['--agrhub-on-primary']))
  }
  const block = (sel, vars) => sel + '{' + Object.entries(vars).map(([k, v]) => k + ':' + v).join(';') + '}'
  let el = document.getElementById('agrhub-primary')
  if (!el) {
    el = document.createElement('style')
    el.id = 'agrhub-primary'
    document.head.appendChild(el)
  }
  el.textContent = block(':root', light) + block('html.dark', dark)
}

/** A logo for an item without one: its initials on the primary colour (an SVG data URL, drawn with the theme's colours). */
export function initialsLogo(name) {
  // a word that does not start with a letter or a digit ("/", "&", "·") gives no initial: "Modbus / OPC UA" is MO, not M/
  const letters = String(name || '?').split(/[\s-]+/).filter((w) => /^[\p{L}\p{N}]/u.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?'
  const css = typeof document !== 'undefined' ? getComputedStyle(document.documentElement) : null
  const bg = (css && css.getPropertyValue('--el-color-primary').trim()) || 'currentColor'
  const fg = (css && css.getPropertyValue('--agrhub-on-primary').trim()) || 'white'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${bg}"/>` +
    `<text x="32" y="41" font-family="system-ui,sans-serif" font-size="26" font-weight="600" text-anchor="middle" fill="${fg}">${letters}</text></svg>`
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}
