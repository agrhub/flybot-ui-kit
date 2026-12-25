<template>
  <AuthLayout :name="appName" :logo="logo" :title="ctx.t('item.forgot.title')" :subtitle="ctx.t('item.forgot.welcome')">
    <el-result v-if="sent" icon="success" :title="ctx.t('item.forgot.sent')" data-testid="forgot-sent" />
    <el-form v-else ref="formRef" :model="form" :rules="rules" label-position="top" class="item-auth__form" @submit.prevent="send">
      <el-form-item :label="ctx.t('item.signIn.email')" prop="email">
        <el-input v-model.trim="form.email" type="email" autocomplete="email" :placeholder="ctx.t('item.signIn.emailHint')" data-testid="email" />
      </el-form-item>
      <el-alert v-if="error" type="error" :closable="false" show-icon :title="error" class="item-auth__error" />
      <el-button type="primary" round native-type="submit" :loading="busy" class="item-auth__submit" data-testid="send-reset">
        {{ ctx.t('item.forgot.submit') }}
      </el-button>
    </el-form>
    <p v-if="signInTo" class="item-auth__switch">
      <KitLink :to="signInTo"><el-button link type="primary">{{ ctx.t('item.signIn.back') }}</el-button></KitLink>
    </p>
  </AuthLayout>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { ElAlert, ElButton, ElForm, ElFormItem, ElInput, ElResult } from 'element-plus'
import KitLink from '@kit/components/KitLink.vue'
import AuthLayout from './AuthLayout.vue'
import { useItem } from './context.js'
import { emailRule, requiredRule } from './rules.js'

// Forgot password: only for an item whose accounts have a reset by email (submit(email) asks for the link)
const props = defineProps({
  submit: { type: Function, required: true },
  name: { type: String, default: '' },
  logo: { type: String, default: '' },
  signInTo: { type: [String, Object], default: null }
})
const ctx = useItem()
const appName = computed(() => props.name || ctx.t(ctx.name))
const formRef = ref(null)
const form = reactive({ email: '' })
const busy = ref(false)
const sent = ref(false)
const error = ref('')
const rules = computed(() => ({ email: [requiredRule(ctx.t), emailRule(ctx.t)] }))
async function send() {
  error.value = ''
  if (!(await formRef.value.validate().catch(() => false))) return
  busy.value = true
  try {
    await props.submit(form.email)
    sent.value = true
  } catch (e) {
    error.value = (e && e.message) || ctx.t('item.error')
  } finally {
    busy.value = false
  }
}
</script>
