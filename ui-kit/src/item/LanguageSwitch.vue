<template>
  <el-radio-group v-if="variant === 'buttons'" :model-value="ctx.lang" size="small" :aria-label="ctx.t('item.language')"
    class="item-lang" @update:model-value="ctx.setLang">
    <el-radio-button v-for="l in ctx.languages" :key="l.code" :value="l.code">{{ l.label }}</el-radio-button>
  </el-radio-group>
  <el-dropdown v-else trigger="click" placement="bottom-end" @command="ctx.setLang">
    <el-button round class="item-lang__button" :aria-label="ctx.lang.toUpperCase() + ' – ' + ctx.t('item.language')" :title="ctx.t('item.language')" data-testid="lang">
      {{ ctx.lang.toUpperCase() }}
    </el-button>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item v-for="l in ctx.languages" :key="l.code" :command="l.code" :class="{ 'is-active': l.code === ctx.lang }"
          :data-testid="'lang-' + l.code">
          {{ l.label }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup>
import { ElButton, ElDropdown, ElDropdownItem, ElDropdownMenu, ElRadioButton, ElRadioGroup } from 'element-plus'
import { useItem } from './context.js'

// The language of the page (vi, en, and the others the item has messages for); kept in "sos.lang" like the console
defineProps({ variant: { type: String, default: 'dropdown' } })
const ctx = useItem()
</script>
