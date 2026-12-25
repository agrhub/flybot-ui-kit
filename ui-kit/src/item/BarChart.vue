<template>
  <figure class="item-chart" :style="{ height: height + 'px' }">
    <svg :viewBox="`0 0 ${W} ${height}`" preserveAspectRatio="none" role="img" :aria-label="ariaLabel" class="item-chart__svg">
      <g v-for="tick in scale.ticks" :key="'t' + tick">
        <line :x1="PAD_L" :x2="W - 4" :y1="y(tick)" :y2="y(tick)" class="item-chart__grid" vector-effect="non-scaling-stroke" />
      </g>
      <template v-for="(label, i) in labels" :key="label + i">
        <template v-if="stacked">
          <rect v-for="(s, k) in series" :key="k" :x="groupX(i) + gap / 2" :width="groupW - gap"
            :y="y(stackTop(i, k))" :height="Math.max(0, y(stackTop(i, k) - (s.values[i] || 0)) - y(stackTop(i, k)))"
            :fill="color(k, s)" rx="3"><title>{{ s.name }} · {{ label }}: {{ s.values[i] || 0 }}</title></rect>
        </template>
        <template v-else>
          <rect v-for="(s, k) in series" :key="k" :x="groupX(i) + gap / 2 + k * barW" :width="Math.max(1, barW - 2)"
            :y="y(s.values[i] || 0)" :height="Math.max(0, y(0) - y(s.values[i] || 0))" :fill="color(k, s)" rx="3">
            <title>{{ s.name }} · {{ label }}: {{ s.values[i] || 0 }}</title>
          </rect>
        </template>
      </template>
    </svg>
    <div class="item-chart__y" aria-hidden="true">
      <span v-for="tick in scale.ticks" :key="'l' + tick" :style="{ top: (y(tick) / height) * 100 + '%' }">{{ fmt(tick) }}</span>
    </div>
    <div class="item-chart__x" aria-hidden="true" :style="{ paddingLeft: (PAD_L / W) * 100 + '%' }">
      <span v-for="(label, i) in labels" :key="'x' + i" :class="{ 'is-skipped': skip(i) }">{{ label }}</span>
    </div>
    <table class="item-sr-only">
      <caption>{{ ariaLabel }}</caption>
      <tr><th></th><th v-for="s in series" :key="s.name">{{ s.name }}</th></tr>
      <tr v-for="(label, i) in labels" :key="'r' + i"><th>{{ label }}</th><td v-for="s in series" :key="s.name">{{ s.values[i] || 0 }}</td></tr>
    </table>
  </figure>
</template>

<script setup>
import { computed } from 'vue'
import { chartColor, compact, niceScale } from './charts.js'

// Bars, grouped or stacked: labels ['Mon', ...], series [{ name, values: [..], color? }] (default chart-1..8 in order)
const props = defineProps({
  labels: { type: Array, required: true },
  series: { type: Array, required: true },
  stacked: { type: Boolean, default: false },
  height: { type: Number, default: 220 },
  ariaLabel: { type: String, default: '' },
  locale: { type: String, default: undefined }
})
const W = 600
const PAD_L = 36
const PAD_B = 22
const color = (k, s) => s.color || chartColor(k)
const max = computed(() => {
  let m = 0
  props.labels.forEach((_, i) => {
    if (props.stacked) m = Math.max(m, props.series.reduce((a, s) => a + (s.values[i] || 0), 0))
    else props.series.forEach((s) => { m = Math.max(m, s.values[i] || 0) })
  })
  return m
})
const scale = computed(() => niceScale(max.value))
const y = (v) => 6 + (props.height - PAD_B - 6) * (1 - v / scale.value.max)
const groupW = computed(() => (W - PAD_L - 4) / Math.max(1, props.labels.length))
const gap = computed(() => Math.min(16, groupW.value * 0.25))
const barW = computed(() => (groupW.value - gap.value) / Math.max(1, props.series.length))
const groupX = (i) => PAD_L + i * groupW.value
const stackTop = (i, k) => props.series.slice(0, k + 1).reduce((a, s) => a + (s.values[i] || 0), 0)
const fmt = (v) => compact(v, props.locale)
const every = computed(() => Math.ceil(props.labels.length / 12))
const skip = (i) => i % every.value !== 0
</script>
