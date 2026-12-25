// SPDX-License-Identifier: Apache-2.0
// The one module an item page imports (web/vendor/agrhub-ui/agrhub-ui.js, put there by tools/sync-ui):
//   import { createItemApp, ref, computed, Icons, ElMessage, StatCard, PageHeader } from './vendor/agrhub-ui/agrhub-ui.js'
// It re-exports Vue (with the template compiler), vue-router, vue-i18n, Element Plus, its icons (as `Icons`), the AgrHub
// kit (agrhub-media-core/ui, unchanged) and the item layer of this repo (src/item: the shell, sign-in, about, settings,
// states, charts). docs/UI.md says which page set an item needs and how to use each component.
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import '@kit/tokens.css'
import '@kit/settings-layout.css'
import './item/item.css'

export * from 'vue'
// names Element Plus also exports: Vue's win
export { useAttrs, useId, version } from 'vue'
export { version as elementPlusVersion } from 'element-plus'
export { createRouter, createWebHashHistory, createMemoryHistory, useRoute, useRouter, RouterView, RouterLink } from 'vue-router'
export { createI18n } from 'vue-i18n'
export * from 'element-plus'
export { ElementPlus }
export * as Icons from '@element-plus/icons-vue'

// the AgrHub kit, as the master exports it
export * from '@kit/index.js'

// the item layer
export * from './item/index.js'
