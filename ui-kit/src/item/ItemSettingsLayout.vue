<template>
  <!-- The settings of an item as CamOS lays them out (views/Admin/pages/system/SettingsLayout.vue): a navigation card on
       the left (title, caption, the sections in groups), the section on the right with its contents list (SettingsToc) -->
  <div class="settings-layout item-settings" :class="{ mobile: isMobile }">
    <aside class="settings-nav" :aria-label="title || ctx.t('item.settings.title')">
      <div v-if="!isMobile" class="settings-nav__head">
        <h2 class="settings-nav__title">{{ title || ctx.t('item.settings.title') }}</h2>
        <p class="settings-nav__caption">{{ caption || ctx.t('item.settings.caption') }}</p>
      </div>
      <template v-for="group in groups" :key="group.label">
        <div v-if="!isMobile && group.label" class="settings-nav__group">{{ group.label }}</div>
        <button v-for="entry in group.items" :key="entry.id" type="button" class="settings-nav__item" :class="{ 'is-active': entry.id === active }"
          :aria-current="entry.id === active ? 'page' : undefined" :data-testid="'settings-' + entry.id" @click="emit('select', entry.id)">
          <el-icon v-if="entry.icon" :size="18"><component :is="entry.icon" /></el-icon>
          <span>{{ entry.label }}</span>
        </button>
      </template>
    </aside>
    <section class="settings-content">
      <div v-if="current" class="settings-content__head">
        <h2 class="settings-content__title">{{ current.label }}</h2>
        <p v-if="current.caption" class="settings-content__caption">{{ current.caption }}</p>
      </div>
      <SettingsToc v-if="showToc" :rescan="active" />
      <!-- SettingsToc and settings-layout.css read the sections as the columns of a tab pane -->
      <div class="el-tab-pane item-settings__pane">
        <div class="el-row"><slot /></div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, useSlots, Fragment } from 'vue'
import { ElIcon } from 'element-plus'
import SettingsToc from '@kit/components/SettingsToc.vue'
import { useBreakpoints } from '@kit/composables/useBreakpoints.js'
import { useItem } from './context.js'

// groups: [{ label, items: [{ id, label, icon?, caption? }] }]; active: the id on screen; emits select(id).
// The default slot holds SettingsSection components (each a titled section of the page).
const props = defineProps({
  groups: { type: Array, required: true },
  active: { type: String, required: true },
  title: { type: String, default: '' },
  caption: { type: String, default: '' },
  // the contents list (search, anchors): default when the page has two sections or more
  toc: { type: Boolean, default: null }
})
const emit = defineEmits(['select'])
const ctx = useItem()
const { isMobile } = useBreakpoints()
const slots = useSlots()
const flat = (nodes) => (nodes || []).flatMap((n) => (n.type === Fragment ? flat(n.children) : [n]))
const showToc = computed(() => (props.toc === null ? flat(slots.default && slots.default()).filter((n) => typeof n.type === 'object').length > 1 : props.toc))
const current = computed(() => props.groups.flatMap((g) => g.items).find((i) => i.id === props.active))
</script>
