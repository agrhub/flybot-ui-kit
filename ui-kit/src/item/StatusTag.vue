<template>
  <!-- Status = colour + words (FlyBot rule 4): the colour from the type, the words in the slot -->
  <el-tag :type="tagType" :effect="effect" round disable-transitions class="item-status-tag">
    <span v-if="dot" class="item-status-tag__dot" aria-hidden="true"></span><slot />
  </el-tag>
</template>

<script setup>
import { computed } from 'vue'
import { ElTag } from 'element-plus'

const props = defineProps({
  // success | warning | danger | info | primary
  type: { type: String, default: 'info' },
  effect: { type: String, default: 'light' },
  dot: { type: Boolean, default: false }
})
const tagType = computed(() => (props.type === 'default' ? 'info' : props.type))
</script>
