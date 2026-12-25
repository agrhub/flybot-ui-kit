<template>
  <!-- The sign-in / sign-up frame of CamOS (views/Login/ByEmail.vue): one card in the middle, the logo and the app's
       name in its header, theme on the left and language on the right of the header -->
  <div class="item-auth">
    <el-card class="item-auth__card" shadow="never">
      <template #header>
        <div class="item-auth__header">
          <div class="item-auth__theme"><ThemeToggle /></div>
          <div class="item-auth__brand">
            <img :src="mark" alt="" class="item-auth__logo" width="64" height="64" />
            <h3 class="item-auth__name" data-testid="app-name">{{ name }}</h3>
          </div>
          <div class="item-auth__lang"><LanguageSwitch /></div>
        </div>
      </template>
      <div class="item-auth__intro">
        <h2 class="item-auth__title">{{ title }}</h2>
        <p v-if="subtitle" class="item-auth__subtitle">{{ subtitle }}</p>
      </div>
      <slot />
    </el-card>
    <div v-if="$slots.footer" class="item-auth__footer"><slot name="footer" /></div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { ElCard } from 'element-plus'
import { useTheme } from '@kit/composables/useTheme.js'
import { useItem } from './context.js'
import { initialsLogo } from './theme.js'
import ThemeToggle from '@kit/components/ThemeToggle.vue'
import LanguageSwitch from './LanguageSwitch.vue'

const props = defineProps({
  name: { type: String, required: true },
  logo: { type: String, default: '' },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' }
})
const ctx = useItem()
const { isDark } = useTheme()
// the item's logo, else its initials on the primary (redrawn with the theme)
const mark = computed(() => props.logo || ctx.logo || (void isDark.value, initialsLogo(props.name)))
</script>
