<script setup lang="ts">
import { ref } from 'vue'
import { BaseSwitch, SkeletonList } from 'rei-kit'

const loading = ref(true)
const entries = ['Morning pages', 'Weekly review', 'Reading notes', 'Ideas']
</script>

<template>
  <div class="flex w-80 max-w-full flex-col gap-4">
    <BaseSwitch v-model="loading" label="Loading" />
    <SkeletonList v-if="loading" :rows="4" row-height="h-12" label="Loading entries" />
    <ul v-else class="flex flex-col gap-1">
      <li
        v-for="entry in entries"
        :key="entry"
        class="surface rounded-card text-ink flex h-12 items-center px-4 text-sm"
      >
        {{ entry }}
      </li>
    </ul>
  </div>
</template>
