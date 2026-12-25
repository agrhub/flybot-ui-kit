<template>
  <figure class="item-donut">
    <svg viewBox="0 0 120 120" role="img" :aria-label="ariaLabel" class="item-donut__svg">
      <circle cx="60" cy="60" r="46" fill="none" class="item-donut__track" stroke-width="16" />
      <circle v-for="(seg, i) in segments" :key="seg.label" cx="60" cy="60" r="46" fill="none" :stroke="seg.color" stroke-width="16"
        :stroke-dasharray="`${seg.length} ${C - seg.length}`" :stroke-dashoffset="-seg.offset" transform="rotate(-90 60 60)">
        <title>{{ seg.label }}: {{ seg.value }}</title>
      </circle>
      <text x="60" y="58" text-anchor="middle" class="item-donut__total">{{ total }}</text>
      <text v-if="centerLabel" x="60" y="74" text-anchor="middle" class="item-donut__label">{{ centerLabel }}</text>
    </svg>
    <ul class="item-legend item-legend--column">
      <li v-for="seg in segments" :key="seg.label">
        <span class="item-legend__swatch" :style="{ background: seg.color }"></span>{{ seg.label }}<b>{{ seg.value }}</b>
      </li>
    </ul>
  </figure>
</template>

<script setup>
import { computed } from 'vue'
import { chartColor } from './charts.js'

// Parts of a whole: items [{ label, value, color? }]
const props = defineProps({
  items: { type: Array, required: true },
  centerLabel: { type: String, default: '' },
  ariaLabel: { type: String, default: '' }
})
const C = 2 * Math.PI * 46
const total = computed(() => props.items.reduce((a, i) => a + (i.value || 0), 0))
const segments = computed(() => {
  let offset = 0
  return props.items.map((item, i) => {
    const length = total.value ? (C * (item.value || 0)) / total.value : 0
    const seg = { ...item, color: item.color || chartColor(i), length, offset }
    offset += length
    return seg
  })
})
</script>
