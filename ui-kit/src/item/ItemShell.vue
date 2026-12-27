<template>
  <AppShell ref="shell" :menu="menu" :active="active" :brand="brand" :user="user" :profile-menu="profileMenu" :max-tabs="maxTabs"
    @profile-command="onProfile">
    <template #topbar-actions><slot name="topbar-actions" /></template>
    <template #language><LanguageSwitch /></template>
    <template #banners>
      <el-alert v-if="ctx.error && !ctx.loading" type="warning" :closable="false" show-icon :title="ctx.t('item.offline')" data-testid="offline" />
      <slot name="banners" />
    </template>
    <slot />
  </AppShell>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElAlert } from 'element-plus'
import { InfoFilled, SwitchButton } from '@element-plus/icons-vue'
import AppShell from '@kit/components/layout/AppShell.vue'
import { useTheme } from '@kit/composables/useTheme.js'
import LanguageSwitch from './LanguageSwitch.vue'
import { useItem } from './context.js'
import { consoleToken } from './api.js'
import { initialsLogo } from './theme.js'
import { menuName } from './a11y.js'

// The app shell of an item (the kit's AppShell): its menu is the routes with meta.label; About and Sign out are in the
// profile menu; the language switch and the theme are in the top bar (in "More" on phones)
const props = defineProps({ maxTabs: { type: Number, default: 4 } })
const ctx = useItem()
const route = useRoute()
const router = useRouter()
const { isDark } = useTheme()

const menu = computed(() =>
  router.getRoutes()
    .filter((r) => r.meta && r.meta.label && !r.meta.hidden && !r.meta.public)
    .sort((a, b) => (a.meta.order ?? 50) - (b.meta.order ?? 50))
    .map((r) => ({
      id: r.name,
      label: ctx.t(r.meta.label),
      shortLabel: r.meta.shortLabel ? ctx.t(r.meta.shortLabel) : undefined,
      icon: r.meta.icon,
      tab: r.meta.tab,
      to: { name: r.name },
      badge: typeof r.meta.badge === 'function' ? r.meta.badge() : r.meta.badge || 0
    })))
const active = computed(() => (route.meta && route.meta.menu) || route.name || '')
const name = computed(() => ctx.t(ctx.name))
// the initials logo is drawn with the theme's primary: redrawn when the theme changes
const logo = computed(() => ctx.logo || (void isDark.value, initialsLogo(name.value)))
const brand = computed(() => ({ name: name.value, tagline: ctx.tagline ? ctx.t(ctx.tagline) : '', logo: logo.value }))
const user = computed(() => ({ name: ctx.t('item.operator'), email: ctx.t('item.consoleSession') }))
const profileMenu = computed(() => [
  { id: 'about', label: ctx.t('item.about'), icon: InfoFilled },
  ...(consoleToken() ? [{ id: 'sign-out', label: ctx.t('item.signOut'), icon: SwitchButton, divided: true, danger: true }] : [])
])
// Accessibility of the kit's shell, without changing the kit (agrhub-media-core/ui; reported upstream, docs/UI.md):
// the folded menu (tablets) shows icons only: each item gets its label as its accessible name; the scrolling page area
// is reachable with the keyboard (axe: aria-command-name, scrollable-region-focusable). The name must also hold what the item
// shows (axe: label-content-name-mismatch): a badge's number ("Clips 3" in the sidebar, "3 Clips" in the phone tab bar), a
// short label: menuName() takes the visible words in their order and adds the label when they do not already say it.
const shell = ref(null)
let observer = null
const isHidden = (el, stop) => {
  for (let p = el; p && p !== stop; p = p.parentElement) {
    const st = getComputedStyle(p)
    if (st.display === 'none' || st.visibility === 'hidden') return true
  }
  return false
}
const visibleWords = (el) => {
  const words = []
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const text = n.nodeValue.replace(/\s+/g, ' ').trim()
    if (text && !isHidden(n.parentElement, el.parentElement)) words.push(text)
  }
  return words.join(' ')
}
// the kit writes the badge right against the label ("Clips" + "3"): read as one word, "Clips3" (axe reads it so too); a space
// on each side of the badge keeps them two words
const spaceBadges = (el) => {
  el.querySelectorAll('.el-badge').forEach((b) => {
    const blank = (n) => n && n.nodeType === 3 && /^\s+$/.test(n.nodeValue)
    if (b.previousSibling && !blank(b.previousSibling)) b.parentNode.insertBefore(document.createTextNode(' '), b)
    if (b.nextSibling && !blank(b.nextSibling)) b.parentNode.insertBefore(document.createTextNode(' '), b.nextSibling)
  })
}
const labelMenu = () => {
  const root = shell.value && shell.value.$el
  if (!root || !root.querySelectorAll) return
  for (const entry of menu.value) {
    root.querySelectorAll('[data-tour="nav-' + entry.id + '"]').forEach((el) => {
      spaceBadges(el)
      const name = menuName(entry.label, visibleWords(el))
      if (el.getAttribute('aria-label') !== name) el.setAttribute('aria-label', name)
    })
  }
  const main = root.querySelector('.agrhub-shell__main')
  if (main && !main.hasAttribute('tabindex')) {
    main.setAttribute('tabindex', '0')
    main.setAttribute('aria-label', name.value)
  }
}
onMounted(() => {
  labelMenu()
  const root = shell.value && shell.value.$el
  if (root && typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(() => labelMenu())
    observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'] })
  }
})
onBeforeUnmount(() => observer && observer.disconnect())
watch(menu, () => nextTick(labelMenu))
const onProfile = (id) => {
  if (id === 'about') router.push({ name: 'about' })
  else if (id === 'sign-out') ctx.signOut()
}
</script>
