<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton } from 'rei-kit'
import { TextRotate } from 'rei-kit/motion'

const run = ref(0)
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <h1 class="text-ink text-4xl font-semibold sm:text-5xl">
      Build it <TextRotate :key="run" :words="['glass', 'brutal', 'soft']" />
    </h1>
    <BaseButton variant="secondary" @click="run++">Restart</BaseButton>
  </div>
</template>
