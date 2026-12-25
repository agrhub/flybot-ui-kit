<template>
  <div class="el-col item-settings-section" :class="{ 'settings-wide': wide }" :data-testid="testid">
    <h3 class="item-settings-section__title">{{ title }}</h3>
    <p v-if="caption" class="item-settings-section__caption">{{ caption }}</p>
    <div class="item-settings-section__body"><slot /></div>
    <el-divider class="item-settings-section__divider" />
  </div>
</template>

<script setup>
import { ElDivider } from 'element-plus'

// A section of a settings page (inside ItemSettingsLayout): title (listed by the contents), caption, fields.
// wide: the section takes the whole row (a table, a long form)
defineProps({
  title: { type: String, required: true },
  caption: { type: String, default: '' },
  wide: { type: Boolean, default: false },
  testid: { type: String, default: undefined }
})
</script>
