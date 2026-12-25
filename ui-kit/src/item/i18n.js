// SPDX-License-Identifier: Apache-2.0
// The language of an item page: the StreamOS console's choice (localStorage "sos.lang"), ?lang=, else the browser's.
// t(key, params) looks a key up in the item's messages (flat keys with dots work, as do nested objects), then English,
// then shows the key; {name} placeholders are filled from params. The kit's components read their own strings through
// vue-i18n (agrhubUi.*): its six locales are registered under the item's language codes.
import { ref, computed } from 'vue'
import { createI18n } from 'vue-i18n'
import { readStorage, writeStorage } from '@kit/utils/storage.js'
import kitEn from '@kit/locales/en.json'
import kitVn from '@kit/locales/vn.json'
import kitJp from '@kit/locales/jp.json'
import kitFr from '@kit/locales/fr.json'
import kitEs from '@kit/locales/es.json'
import kitCn from '@kit/locales/cn.json'
import itemMessages from './messages.js'

export const LANG_KEY = 'sos.lang'
const OLD_LANG_KEY = 'streamos.lang'
export const KIT_LOCALES = { en: kitEn, vi: kitVn, ja: kitJp, fr: kitFr, es: kitEs, zh: kitCn }
export const LANGUAGE_NAMES = { vi: 'Tiếng Việt', en: 'English', ja: '日本語', fr: 'Français', es: 'Español', zh: '中文' }

const lookup = (dict, key) => {
  if (!dict) return undefined
  if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key]
  let node = dict
  for (const part of key.split('.')) {
    if (node && typeof node === 'object' && Object.prototype.hasOwnProperty.call(node, part)) node = node[part]
    else return undefined
  }
  return typeof node === 'string' ? node : undefined
}

export const format = (text, params) =>
  params ? String(text).replace(/\{(\w+)\}/g, (m, name) => (params[name] === undefined ? m : String(params[name]))) : String(text)

export function pickLang(codes) {
  const ok = (v) => codes.includes(v)
  try {
    const q = new URLSearchParams(location.search).get('lang')
    if (ok(q)) return q
  } catch (e) { /* no location */ }
  const stored = readStorage(LANG_KEY) || readStorage(OLD_LANG_KEY)
  if (ok(stored)) return stored
  const nav = (typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en').toLowerCase().slice(0, 2)
  return ok(nav) ? nav : ok('en') ? 'en' : codes[0]
}

/** messages: { en: {...}, vi: {...}, ... } (vi and en required by PLAN §6) */
export function createItemI18n(messages = {}) {
  const codes = Object.keys(LANGUAGE_NAMES).filter((c) => messages[c] || c === 'en' || c === 'vi')
  const lang = ref(pickLang(codes))
  const merged = {}
  for (const c of codes) merged[c] = { ...(itemMessages[c] || {}), ...(messages[c] || {}) }
  const t = (key, params) => {
    const text = lookup(merged[lang.value], key) ?? lookup(merged.en, key) ?? lookup(itemMessages.en, key)
    return text === undefined ? key : format(text, params)
  }
  const has = (key) => lookup(merged[lang.value], key) !== undefined || lookup(merged.en, key) !== undefined
  const vueI18n = createI18n({
    legacy: false,
    globalInjection: true,
    locale: lang.value,
    fallbackLocale: 'en',
    messages: Object.fromEntries(codes.map((c) => [c, KIT_LOCALES[c] || kitEn])),
    missingWarn: false,
    fallbackWarn: false
  })
  const apply = () => {
    vueI18n.global.locale.value = lang.value
    if (typeof document !== 'undefined') document.documentElement.lang = lang.value
  }
  const setLang = (code) => {
    if (!codes.includes(code)) return
    lang.value = code
    writeStorage(LANG_KEY, code)
    apply()
  }
  apply()
  // the console (or another tab) changed the language
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key === LANG_KEY && codes.includes(e.newValue) && e.newValue !== lang.value) setLang(e.newValue)
    })
  }
  const languages = computed(() => codes.map((code) => ({ code, label: LANGUAGE_NAMES[code] })))
  const locale = computed(() => ({ vi: 'vi-VN', en: 'en-GB', ja: 'ja-JP', fr: 'fr-FR', es: 'es-ES', zh: 'zh-CN' })[lang.value])
  return { lang, t, has, setLang, languages, locale, vueI18n, messages: merged }
}
