<script setup lang="ts">
import { ref } from 'vue'
import { OfflineBanner } from 'rei-kit/app'
import { BaseSwitch } from 'rei-kit'

const offline = ref(true)
</script>

<template>
  <div
    class="rounded-shell border-hair surface relative flex h-72 w-full max-w-sm flex-col gap-6 overflow-hidden border p-6"
  >
    <OfflineBanner
      :offline="offline"
      label="You are offline. Changes will sync when you are back."
    />
    <BaseSwitch v-model="offline" label="Simulate offline" />
    <p class="text-ink-soft mt-auto text-sm">The banner floats over the page; nothing reflows.</p>
  </div>
</template>
