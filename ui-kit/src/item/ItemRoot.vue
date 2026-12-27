<template>
  <el-config-provider :locale="elLocale">
    <router-view v-if="isPublic" />
    <div v-else-if="ctx.loading && !ctx.status" class="item-boot" data-testid="boot">
      <el-skeleton :rows="6" animated />
    </div>
    <component :is="signInComponent" v-else-if="ctx.needSignIn" @signed-in="ctx.refresh()" />
    <ItemShell v-else>
      <template #topbar-actions><SignInState v-if="ctx.signIn === 'optional'" /><component :is="topbarActions" v-if="topbarActions" /></template>
      <router-view />
    </ItemShell>
  </el-config-provider>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ElConfigProvider, ElSkeleton } from 'element-plus'
import en from 'element-plus/es/locale/lang/en.mjs'
import vi from 'element-plus/es/locale/lang/vi.mjs'
import ja from 'element-plus/es/locale/lang/ja.mjs'
import fr from 'element-plus/es/locale/lang/fr.mjs'
import es from 'element-plus/es/locale/lang/es.mjs'
import zhCn from 'element-plus/es/locale/lang/zh-cn.mjs'
import ItemShell from './ItemShell.vue'
import SignInPage from './SignInPage.vue'
import SignInState from './SignInState.vue'
import { useItem } from './context.js'

const props = defineProps({
  signIn: { type: [Object, Function], default: null },
  topbarActions: { type: [Object, Function], default: null }
})
const ctx = useItem()
const route = useRoute()
const EL = { en, vi, ja, fr, es, zh: zhCn }
const elLocale = computed(() => EL[ctx.lang] || en)
const isPublic = computed(() => !!(route.meta && route.meta.public))
const signInComponent = computed(() => props.signIn || SignInPage)
</script>
