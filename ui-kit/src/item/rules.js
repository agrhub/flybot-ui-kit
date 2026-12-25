// SPDX-License-Identifier: Apache-2.0
// Element Plus form rules with the item's strings: requiredRule(t), emailRule(t), minLengthRule(t, 8), sameAs(t, () => form.password)
export const requiredRule = (t) => ({ required: true, message: t('item.required'), trigger: 'blur' })
export const emailRule = (t) => ({ type: 'email', message: t('item.signIn.badEmail'), trigger: 'blur' })
export const minLengthRule = (t, n) => ({ min: n, message: t('item.signIn.shortPassword', { n }), trigger: 'blur' })
export const sameAsRule = (t, other) => ({
  validator: (rule, value, cb) => (value === other() ? cb() : cb(new Error(t('item.signUp.mismatch')))),
  trigger: 'blur'
})
