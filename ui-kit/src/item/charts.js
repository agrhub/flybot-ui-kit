// SPDX-License-Identifier: Apache-2.0
// Chart series colours: the design's chart-1..8 tokens (the same in both themes), in order; label series, never colour alone.
export const CHART_COLORS = 8
export const chartColor = (i) => `var(--agrhub-chart-${(i % CHART_COLORS) + 1})`

/** nice axis maximum and ticks for values up to max */
export function niceScale(max, ticks = 4) {
  if (!(max > 0)) return { max: 1, step: 1, ticks: [0, 1] }
  // a small count (1, 2, 3 events) gets whole ticks; below 1 a step of 0.25 would print as 0.3 / 0.8, so it is 0.2 or 0.5
  if (Number.isInteger(max) && max <= ticks) return { max, step: 1, ticks: Array.from({ length: max + 1 }, (_, i) => i) }
  const raw = max / ticks
  const pow = Math.pow(10, Math.floor(Math.log10(raw)))
  const step = (pow < 1 ? [1, 2, 5, 10] : [1, 2, 2.5, 5, 10]).map((m) => m * pow).find((s) => s >= raw)
  const top = Math.ceil(max / step) * step
  const list = []
  for (let v = 0; v <= top + step / 2; v += step) list.push(Math.round(v * 1000) / 1000)
  return { max: top, step, ticks: list }
}

export const compact = (v, locale) => {
  try { return new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(v) } catch (e) { return String(v) }
}
