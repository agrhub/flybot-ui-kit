<template>
  <!-- optional sign-in (a service whose reading is open): who is signed in, or the way to sign in, in the top bar -->
  <el-tag v-if="ctx.signedIn" type="success" effect="light" round data-testid="signed-in">{{ ctx.t('item.signIn.signedIn') }}</el-tag>
  <el-button v-else size="small" :icon="Key" data-testid="sign-in-open" @click="ctx.needSignIn = true">{{ ctx.t('item.signIn.open') }}</el-button>
</template>

<script setup>
// SPDX-License-Identifier: MIT
import { ElButton, ElTag } from 'element-plus'
import { Key } from '@element-plus/icons-vue'
import { useItem } from './context.js'

const ctx = useItem()
</script>
