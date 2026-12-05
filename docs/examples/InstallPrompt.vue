<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton } from 'rei-kit'
import { InstallPrompt } from 'rei-kit/pwa'

const shown = ref(true)
</script>

<template>
  <div class="flex w-full max-w-sm flex-col items-start gap-4">
    <InstallPrompt
      :open="shown"
      storage-key="my-app-install"
      title="Install My app"
      body="Open it from your home screen, even offline."
      action="Install"
      later="Not now"
      @install="shown = false"
      @dismiss="shown = false"
    />
    <BaseButton v-if="!shown" variant="secondary" @click="shown = true">Show prompt</BaseButton>
  </div>
</template>
