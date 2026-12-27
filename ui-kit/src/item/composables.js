// SPDX-License-Identifier: MIT
// Data helpers of the management pages: useList (search, filters, sort, pagination of rows held in the page),
// useResource (load with loading / error states, optional polling), confirmDelete.
import { computed, onBeforeUnmount, onMounted, reactive, ref, toValue, watch } from 'vue'
import { ElMessageBox } from 'element-plus'

/**
 * Both return a reactive object: in a template, list.search, list.pageRows, res.data (no .value).
 * useList(() => res.data, { fields: ['name', 'zone'], filters: { state: (row, value) => row.state === value }, pageSize: 20 })
 * -> { search, filters, page, pageSize, sort, filtered, pageRows, total, onSort }
 * A filter whose value is '', null or undefined is off: a cleared el-select sets undefined.
 */
export function useList(rows, { fields = [], filters = {}, pageSize = 20, sort = null } = {}) {
  const search = ref('')
  const off = (v) => v === '' || v === null || v === undefined
  const values = reactive(Object.fromEntries(Object.keys(filters).map((k) => [k, ''])))
  const page = ref(1)
  const size = ref(pageSize)
  const order = ref(sort)
  const filtered = computed(() => {
    const q = search.value.trim().toLowerCase()
    let list = (toValue(rows) || []).filter((row) => {
      if (q && !fields.some((f) => String(row[f] ?? '').toLowerCase().includes(q))) return false
      return Object.entries(filters).every(([k, test]) => off(values[k]) || test(row, values[k]))
    })
    if (order.value && order.value.prop) {
      const { prop, order: dir } = order.value
      const m = dir === 'descending' ? -1 : 1
      list = [...list].sort((a, b) => (a[prop] > b[prop] ? m : a[prop] < b[prop] ? -m : 0))
    }
    return list
  })
  const pageRows = computed(() => filtered.value.slice((page.value - 1) * size.value, page.value * size.value))
  watch([search, () => ({ ...values })], () => { page.value = 1 })
  const onSort = ({ prop, order: dir }) => { order.value = dir ? { prop, order: dir } : null }
  return reactive({ search, filters: values, page, pageSize: size, sort: order, filtered, pageRows, total: computed(() => filtered.value.length), onSort })
}

/** useResource(() => api('incidents'), { poll: 5000, initial: [] }) -> { data, loading, error, load } */
export function useResource(loader, { poll = 0, initial = null, immediate = true } = {}) {
  const data = ref(initial)
  const loading = ref(false)
  const error = ref('')
  let timer = null
  let first = true
  const load = async () => {
    loading.value = first
    try {
      data.value = await loader()
      error.value = ''
    } catch (e) {
      error.value = (e && e.message) || String(e)
    } finally {
      loading.value = false
      first = false
    }
    return data.value
  }
  onMounted(() => {
    if (immediate) load()
    if (poll) timer = setInterval(load, poll)
  })
  onBeforeUnmount(() => clearInterval(timer))
  return reactive({ data, loading, error, load })
}

/** a confirm box before a delete; resolves true when confirmed */
export function confirmDelete(t, name) {
  return ElMessageBox.confirm(t('item.confirmDelete', { name }), t('item.delete'), {
    type: 'warning',
    confirmButtonText: t('item.delete'),
    cancelButtonText: t('item.cancel'),
    confirmButtonClass: 'el-button--danger'
  }).then(() => true, () => false)
}
