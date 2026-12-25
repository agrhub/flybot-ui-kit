<template>
  <figure class="item-chart" :style="{ height: height + 'px' }">
    <svg :viewBox="`0 0 ${W} ${height}`" preserveAspectRatio="none" role="img" :aria-label="ariaLabel" class="item-chart__svg">
      <line v-for="tick in scale.ticks" :key="'t' + tick" :x1="PAD_L" :x2="W - 4" :y1="y(tick)" :y2="y(tick)" class="item-chart__grid"
        vector-effect="non-scaling-stroke" />
      <g v-for="(s, k) in series" :key="s.name">
        <path v-if="area" :d="areaPath(s)" :fill="color(k, s)" fill-opacity="0.12" />
        <path :d="linePath(s)" fill="none" :stroke="color(k, s)" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" />
      </g>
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
      <tr v-for="(label, i) in labels" :key="'r' + i"><th>{{ label }}</th><td v-for="s in series" :key="s.name">{{ s.values[i] ?? '' }}</td></tr>
    </table>
  </figure>
</template>

<script setup>
import { computed } from 'vue'
import { chartColor, compact, niceScale } from './charts.js'

// Lines over time: labels, series [{ name, values, color? }]; area fills under the lines
const props = defineProps({
  labels: { type: Array, required: true },
  series: { type: Array, required: true },
  area: { type: Boolean, default: false },
  height: { type: Number, default: 220 },
  ariaLabel: { type: String, default: '' },
  locale: { type: String, default: undefined }
})
const W = 600
const PAD_L = 36
const PAD_B = 22
const color = (k, s) => s.color || chartColor(k)
const scale = computed(() => niceScale(Math.max(0, ...props.series.flatMap((s) => s.values.filter((v) => typeof v === 'number')))))
const y = (v) => 6 + (props.height - PAD_B - 6) * (1 - v / scale.value.max)
const x = (i) => PAD_L + ((W - PAD_L - 8) * i) / Math.max(1, props.labels.length - 1)
const points = (s) => s.values.map((v, i) => (typeof v === 'number' ? [x(i), y(v)] : null)).filter(Boolean)
const linePath = (s) => points(s).map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')
const areaPath = (s) => {
  const p = points(s)
  if (!p.length) return ''
  return linePath(s) + ` L${p[p.length - 1][0].toFixed(1)} ${y(0)} L${p[0][0].toFixed(1)} ${y(0)} Z`
}
const fmt = (v) => compact(v, props.locale)
const every = computed(() => Math.ceil(props.labels.length / 8))
const skip = (i) => i % every.value !== 0 && i !== props.labels.length - 1
</script>
