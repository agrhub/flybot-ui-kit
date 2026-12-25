<template>
  <AuthLayout :name="appName" :logo="logo" :title="ctx.t('item.signUp.title')" :subtitle="ctx.t('item.signUp.welcome')">
    <el-form ref="formRef" :model="form" :rules="rules" label-position="top" class="item-auth__form" data-testid="sign-up-form" @submit.prevent="send">
      <el-form-item :label="ctx.t('item.signUp.name')" prop="name">
        <el-input v-model.trim="form.name" autocomplete="name" :placeholder="ctx.t('item.signUp.nameHint')" maxlength="200" data-testid="name" />
      </el-form-item>
      <el-form-item :label="ctx.t('item.signIn.email')" prop="email">
        <el-input v-model.trim="form.email" type="email" autocomplete="email" :placeholder="ctx.t('item.signIn.emailHint')" data-testid="email" />
      </el-form-item>
      <el-form-item :label="ctx.t('item.signIn.password')" prop="password">
        <el-input v-model="form.password" type="password" show-password autocomplete="new-password" data-testid="password" />
      </el-form-item>
      <el-form-item :label="ctx.t('item.signUp.confirm')" prop="confirm">
        <el-input v-model="form.confirm" type="password" show-password autocomplete="new-password" data-testid="confirm" />
      </el-form-item>
      <el-form-item v-if="consent" prop="consent">
        <el-checkbox v-model="form.consent" data-testid="consent">{{ consentLabel || ctx.t('item.signUp.consent') }}</el-checkbox>
      </el-form-item>
      <el-alert v-if="error" type="error" :closable="false" show-icon :title="error" class="item-auth__error" data-testid="sign-up-error" />
      <el-button type="primary" round native-type="submit" :loading="busy" class="item-auth__submit" data-testid="sign-up">
        {{ ctx.t('item.signUp.submit') }}
      </el-button>
      <p v-if="signInTo" class="item-auth__switch">
        {{ ctx.t('item.signIn.haveAccount') }}
        <KitLink :to="signInTo"><el-button link type="primary" data-testid="to-sign-in">{{ ctx.t('item.signIn.submit') }}</el-button></KitLink>
      </p>
    </el-form>
  </AuthLayout>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { ElAlert, ElButton, ElCheckbox, ElForm, ElFormItem, ElInput } from 'element-plus'
import KitLink from '@kit/components/KitLink.vue'
import AuthLayout from './AuthLayout.vue'
import { useItem } from './context.js'
import { emailRule, minLengthRule, requiredRule, sameAsRule } from './rules.js'

// Sign-up, only for an item with its own end-user accounts: submit({ name, email, password, consent }) creates the
// account (throws to show the server's reason)
const props = defineProps({
  submit: { type: Function, required: true },
  name: { type: String, default: '' },
  logo: { type: String, default: '' },
  signInTo: { type: [String, Object], default: null },
  consent: { type: Boolean, default: true },
  consentLabel: { type: String, default: '' },
  minPassword: { type: Number, default: 8 }
})
const emit = defineEmits(['signed-up'])
const ctx = useItem()
const appName = computed(() => props.name || ctx.t(ctx.name))
const formRef = ref(null)
const form = reactive({ name: '', email: '', password: '', confirm: '', consent: false })
const busy = ref(false)
const error = ref('')
const rules = computed(() => ({
  name: [requiredRule(ctx.t)],
  email: [requiredRule(ctx.t), emailRule(ctx.t)],
  password: [requiredRule(ctx.t), minLengthRule(ctx.t, props.minPassword)],
  confirm: [requiredRule(ctx.t), sameAsRule(ctx.t, () => form.password)],
  consent: [{ validator: (r, v, cb) => (!props.consent || v ? cb() : cb(new Error(ctx.t('item.signUp.consentNeeded')))), trigger: 'change' }]
}))

async function send() {
  error.value = ''
  if (!(await formRef.value.validate().catch(() => false))) return
  busy.value = true
  try {
    emit('signed-up', await props.submit({ name: form.name, email: form.email, password: form.password, consent: form.consent }))
  } catch (e) {
    error.value = (e && e.message) || ctx.t('item.error')
  } finally {
    busy.value = false
  }
}
</script>
