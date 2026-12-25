<template>
  <el-card shadow="never" class="item-chart-card">
    <template #header>
      <div class="item-chart-card__head">
        <div>
          <span class="item-card-title">{{ title }}</span>
          <p v-if="subtitle" class="item-card-caption">{{ subtitle }}</p>
        </div>
        <slot name="actions" />
      </div>
    </template>
    <StateBlock :loading="loading" :error="error" :empty="empty" :empty-text="emptyText" :retry="retry" :rows="3">
      <slot />
      <ul v-if="legend && legend.length" class="item-legend">
        <li v-for="(name, i) in legend" :key="name"><span class="item-legend__swatch" :style="{ background: chartColor(i) }"></span>{{ name }}</li>
      </ul>
    </StateBlock>
  </el-card>
</template>

<script setup>
import { ElCard } from 'element-plus'
import StateBlock from './StateBlock.vue'
import { chartColor } from './charts.js'

// A chart in a card: title, caption, the chart (slot), its legend (series in chart-1..8 order), the three states
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  legend: { type: Array, default: null },
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  empty: { type: Boolean, default: false },
  emptyText: { type: String, default: '' },
  retry: { type: Function, default: null }
})
</script>
