<template>
  <!-- The filter row above a table: search, the page's filters (slot), the result count, the actions (slot) -->
  <div class="item-toolbar" role="search">
    <el-input v-if="search !== null" :model-value="search" clearable :prefix-icon="Search" class="item-toolbar__search"
      :placeholder="placeholder || ctx.t('item.search')" :aria-label="placeholder || ctx.t('item.search')" data-testid="search"
      @update:model-value="emit('update:search', $event)" />
    <slot name="filters" />
    <span v-if="count !== null" class="item-toolbar__count" aria-live="polite">{{ ctx.t('item.table.rows', { n: count }) }}</span>
    <div class="item-toolbar__actions"><slot name="actions" /></div>
  </div>
</template>

<script setup>
import { ElInput } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
import { useItem } from './context.js'

defineProps({
  search: { type: String, default: null },
  placeholder: { type: String, default: '' },
  count: { type: Number, default: null }
})
const emit = defineEmits(['update:search'])
const ctx = useItem()
</script>
