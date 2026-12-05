<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton, BaseCard } from 'rei-kit'
import { BaseReveal } from 'rei-kit/motion'

const items = ['Fast', 'Accessible', 'Themeable']
const run = ref(0)
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <BaseButton class="self-start" size="sm" variant="secondary" @click="run++">Replay</BaseButton>
    <div :key="run" class="flex flex-col gap-3">
      <BaseReveal v-for="(item, i) in items" :key="item" :delay="i * 120">
        <BaseCard class="p-4">{{ item }}</BaseCard>
      </BaseReveal>
    </div>
  </div>
</template>
