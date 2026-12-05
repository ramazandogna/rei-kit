<script setup lang="ts">
import { ref } from 'vue'
import { BaseCheckbox } from 'rei-kit'

const remember = ref(true)
const news = ref(false)
const locked = ref(false)
</script>

<template>
  <div class="surface rounded-card flex w-72 max-w-full flex-col gap-3 p-5">
    <BaseCheckbox v-model="news" label="Send me product news" hint="At most one email a month." />
    <BaseCheckbox v-model="remember" label="Remember me" size="sm" />
    <BaseCheckbox v-model="locked" label="Unavailable option" disabled />
  </div>
</template>
