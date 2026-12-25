<template>
  <div class="item-about" data-testid="about">
    <PageHeader :title="ctx.t('item.aboutPage.title')" :subtitle="ctx.t('item.aboutPage.subtitle')" />
    <div class="item-about__grid">
      <el-card shadow="never">
        <template #header><span class="item-card-title">{{ ctx.t('item.aboutPage.what') }}</span></template>
        <p class="item-about__text">{{ description }}</p>
        <ul v-if="features.length" class="item-about__features">
          <li v-for="f in features" :key="f"><el-icon class="item-about__check"><CircleCheck /></el-icon><span>{{ f }}</span></li>
        </ul>
        <slot />
      </el-card>
      <el-card shadow="never">
        <template #header><span class="item-card-title">{{ ctx.t(ctx.name) }}</span></template>
        <dl class="settings-kv">
          <dt>{{ ctx.t('item.aboutPage.version') }}</dt><dd data-testid="version">{{ status.version || '–' }}</dd>
          <dt>{{ ctx.t('item.aboutPage.id') }}</dt><dd><code>{{ ctx.id }}</code></dd>
          <template v-if="licence">
            <dt>{{ ctx.t('item.aboutPage.licence') }}</dt>
            <dd><StatusTag :type="licenceType" data-testid="licence">{{ ctx.t('item.licence.' + licence) }}</StatusTag></dd>
          </template>
          <template v-if="status.pro !== undefined">
            <dt>{{ ctx.t('item.aboutPage.edition') }}</dt><dd>{{ status.pro ? ctx.t('item.aboutPage.pro') : ctx.t('item.aboutPage.free') }}</dd>
          </template>
          <template v-if="uptime">
            <dt>{{ ctx.t('item.aboutPage.uptime') }}</dt><dd>{{ uptime }}</dd>
          </template>
          <dt>{{ ctx.t('item.aboutPage.runtime') }}</dt><dd>{{ ctx.t('item.aboutPage.host') }}</dd>
          <template v-for="row in extra" :key="row.label"><dt>{{ row.label }}</dt><dd>{{ row.value }}</dd></template>
        </dl>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ElCard, ElIcon } from 'element-plus'
import { CircleCheck } from '@element-plus/icons-vue'
import PageHeader from '@kit/components/PageHeader.vue'
import StatusTag from './StatusTag.vue'
import { useItem } from './context.js'

// The "About" page of an item: what it does, version, licence, edition, uptime (instead of tiles on the main screen).
// Its text: the item's messages "about.description" and "about.features" (a list joined with |), or the props.
const props = defineProps({
  description: { type: String, default: '' },
  features: { type: Array, default: null },
  extra: { type: Array, default: () => [] }
})
const ctx = useItem()
const status = computed(() => ctx.status || {})
const description = computed(() => props.description || (ctx.has('about.description') ? ctx.t('about.description') : ''))
const features = computed(() => props.features || (ctx.has('about.features') ? ctx.t('about.features').split('|').map((s) => s.trim()).filter(Boolean) : []))
const licence = computed(() => (status.value.license && status.value.license.state) || status.value.licence || '')
const licenceType = computed(() => ({ valid: 'success', 'not-required': 'info', grace: 'warning' })[licence.value] || 'danger')
const uptime = computed(() => {
  const s = status.value.uptimeSec
  if (typeof s !== 'number') return ''
  const d = Math.floor(s / 86400)
  const h = Math.floor((s % 86400) / 3600)
  const m = Math.floor((s % 3600) / 60)
  return (d ? d + 'd ' : '') + h + 'h ' + m + 'm'
})
</script>
