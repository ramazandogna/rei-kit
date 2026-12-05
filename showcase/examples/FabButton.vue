<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { FabButton } from 'rei-kit/app'

const entries = ref(['Morning walk', 'Read a chapter'])

function create() {
  entries.value.unshift(`Entry ${entries.value.length + 1}`)
}
</script>

<template>
  <div
    class="rounded-shell border-hair surface relative h-96 w-full max-w-xs overflow-hidden border"
  >
    <ul class="divide-hair flex h-full flex-col divide-y overflow-y-auto p-4 pb-24">
      <li v-for="e in entries" :key="e" class="text-ink py-3 text-sm">{{ e }}</li>
    </ul>
    <div class="absolute inset-x-0 bottom-0 flex justify-end p-4">
      <FabButton label="New entry" @click="create"><Plus class="size-5" /></FabButton>
    </div>
  </div>
</template>
