<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton } from 'rei-kit'
import { UpdatePrompt } from 'rei-kit/pwa'

const needRefresh = ref(true)
</script>

<template>
  <div
    class="rounded-shell border-hair surface relative flex h-64 w-full max-w-sm transform-gpu flex-col items-start gap-4 overflow-hidden border p-6"
  >
    <BaseButton variant="secondary" @click="needRefresh = true">Show prompt</BaseButton>
    <UpdatePrompt
      :open="needRefresh"
      title="A new version is ready"
      body="Reload to get it."
      action="Reload"
      dismiss-label="Later"
      @update="needRefresh = false"
      @dismiss="needRefresh = false"
    />
  </div>
</template>
