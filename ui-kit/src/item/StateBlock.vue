<template>
  <!-- One of the three states of a data area: loading (skeleton), error (message + retry), empty (EmptyState) -->
  <div v-if="loading" class="item-state" aria-busy="true" data-testid="state-loading">
    <el-skeleton :rows="rows" animated />
  </div>
  <div v-else-if="error" class="item-state" role="alert" data-testid="state-error">
    <el-result icon="error" :title="ctx.t('item.error')" :sub-title="error">
      <template #extra>
        <el-button v-if="retry" :icon="Refresh" @click="retry">{{ ctx.t('item.retry') }}</el-button>
      </template>
    </el-result>
  </div>
  <div v-else-if="empty" class="item-state" data-testid="state-empty">
    <el-empty :description="emptyText || ctx.t('item.empty')" :image-size="88">
      <slot name="empty-actions" />
    </el-empty>
  </div>
  <slot v-else />
</template>

<script setup>
import { ElButton, ElEmpty, ElResult, ElSkeleton } from 'element-plus'
import { Refresh } from '@element-plus/icons-vue'
import { useItem } from './context.js'

defineProps({
  loading: { type: Boolean, default: false },
  error: { type: String, default: '' },
  empty: { type: Boolean, default: false },
  emptyText: { type: String, default: '' },
  retry: { type: Function, default: null },
  rows: { type: Number, default: 4 }
})
const ctx = useItem()
</script>
