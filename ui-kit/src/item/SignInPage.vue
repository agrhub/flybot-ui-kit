<template>
  <AuthLayout :name="appName" :logo="logo" :title="ctx.t('item.signIn.hello')" :subtitle="ctx.t('item.signIn.welcome')">
    <!-- A console item: the StreamOS console's session, or an API token -->
    <el-form v-if="mode === 'token'" ref="formRef" :model="form" :rules="tokenRules" label-position="top" class="item-auth__form"
      data-testid="token-card" @submit.prevent="submit">
      <el-alert type="info" :closable="false" show-icon class="item-auth__help">
        <p>{{ ctx.t('item.signIn.tokenHelp') }}</p>
        <el-link v-if="consoleUrl" type="primary" :href="consoleUrl" underline="never">{{ ctx.t('item.signIn.openConsole') }}</el-link>
      </el-alert>
      <el-form-item :label="ctx.t('item.signIn.token')" prop="token">
        <el-input v-model.trim="form.token" type="password" show-password autocomplete="off" :placeholder="ctx.t('item.signIn.tokenHint')"
          data-testid="token" @keyup.enter="submit" />
      </el-form-item>
      <el-alert v-if="error" type="error" :closable="false" show-icon :title="error" class="item-auth__error" data-testid="sign-in-error" />
      <el-button type="primary" round native-type="submit" :icon="Unlock" :loading="busy" class="item-auth__submit" data-testid="use-token">
        {{ ctx.t('item.signIn.submit') }}
      </el-button>
      <el-button v-if="ctx.signIn === 'optional'" link class="item-auth__skip" data-testid="sign-in-skip" @click="ctx.needSignIn = false">
        {{ ctx.t('item.signIn.skip') }}
      </el-button>
    </el-form>

    <!-- An item with its own accounts (portals, OTT): email and password -->
    <el-form v-else ref="formRef" :model="form" :rules="accountRules" label-position="top" class="item-auth__form" data-testid="sign-in-form"
      @submit.prevent="submit">
      <el-form-item :label="ctx.t('item.signIn.email')" prop="email">
        <el-input v-model.trim="form.email" type="email" autocomplete="username" :placeholder="ctx.t('item.signIn.emailHint')" data-testid="email" />
      </el-form-item>
      <el-form-item :label="ctx.t('item.signIn.password')" prop="password">
        <el-input v-model="form.password" type="password" show-password autocomplete="current-password" :placeholder="ctx.t('item.signIn.passwordHint')"
          data-testid="password" @keyup.enter="submit" />
      </el-form-item>
      <div v-if="forgotTo" class="item-auth__row-end">
        <KitLink :to="forgotTo"><el-button link type="primary">{{ ctx.t('item.signIn.forgot') }}</el-button></KitLink>
      </div>
      <el-alert v-if="error" type="error" :closable="false" show-icon :title="error" class="item-auth__error" data-testid="sign-in-error" />
      <el-button type="primary" round native-type="submit" :icon="Unlock" :loading="busy" class="item-auth__submit" data-testid="sign-in">
        {{ ctx.t('item.signIn.submit') }}
      </el-button>
      <p v-if="signUpTo" class="item-auth__switch">
        {{ ctx.t('item.signIn.noAccount') }}
        <KitLink :to="signUpTo"><el-button link type="primary" data-testid="to-sign-up">{{ ctx.t('item.signIn.signUp') }}</el-button></KitLink>
      </p>
    </el-form>
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </AuthLayout>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { ElAlert, ElButton, ElForm, ElFormItem, ElInput, ElLink } from 'element-plus'
import { Unlock } from '@element-plus/icons-vue'
import KitLink from '@kit/components/KitLink.vue'
import AuthLayout from './AuthLayout.vue'
import { useItem } from './context.js'
import { emailRule, minLengthRule, requiredRule } from './rules.js'

/**
 * The sign-in page, laid out as CamOS's login.
 *  mode "token": a console item; the token is checked by `submit` (default: the item's own status call).
 *  mode "account": an item with its own end-user accounts; `submit({ email, password })` signs in (throws to show an error).
 */
const props = defineProps({
  mode: { type: String, default: 'token' },
  name: { type: String, default: '' },
  logo: { type: String, default: '' },
  submit: { type: Function, default: null },
  signUpTo: { type: [String, Object], default: null },
  forgotTo: { type: [String, Object], default: null },
  consoleUrl: { type: String, default: '/' },
  minPassword: { type: Number, default: 1 }
})
const emit = defineEmits(['signed-in'])
const ctx = useItem()
const appName = computed(() => props.name || ctx.t(ctx.name))
const formRef = ref(null)
const form = reactive({ token: '', email: '', password: '' })
const busy = ref(false)
const error = ref('')
// computed: the messages follow the language
const tokenRules = computed(() => ({ token: [requiredRule(ctx.t)] }))
const accountRules = computed(() => ({ email: [requiredRule(ctx.t), emailRule(ctx.t)], password: [requiredRule(ctx.t), minLengthRule(ctx.t, props.minPassword)] }))

async function submit() {
  error.value = ''
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return
  busy.value = true
  try {
    if (props.mode === 'token') {
      if (props.submit) await props.submit(form.token)
      else await ctx.signInWithToken(form.token)
      emit('signed-in')
    } else {
      emit('signed-in', await props.submit({ email: form.email, password: form.password }))
    }
  } catch (e) {
    error.value = props.mode === 'token' && e && e.status === 401 ? ctx.t('item.signIn.wrongToken') : (e && e.message) || ctx.t('item.error')
  } finally {
    busy.value = false
  }
}
</script>
