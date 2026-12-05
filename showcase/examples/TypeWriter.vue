<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton } from 'rei-kit'
import { TypeWriter } from 'rei-kit/motion'

const run = ref(0)
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <TypeWriter
      :key="run"
      :text="['Write it once.', 'Change the look.', 'Ship it.']"
      class="text-ink text-4xl font-semibold sm:text-5xl"
    />
    <BaseButton variant="secondary" @click="run++">Replay</BaseButton>
  </div>
</template>
