<script setup lang="ts">
import { ref } from 'vue'
import { TourShell } from 'rei-kit/app'
import { BaseButton } from 'rei-kit'

const open = ref(false)
const step = ref(0)
const total = 3

function next() {
  if (step.value >= total - 1) open.value = false
  else step.value++
}
function start() {
  step.value = 0
  open.value = true
}
</script>

<template>
  <BaseButton @click="start">Start the tour</BaseButton>
  <TourShell
    v-model="open"
    :index="step"
    :total="total"
    dialog-label="Welcome tour"
    skip-label="Skip"
    back-label="Back"
    next-label="Next"
    last-label="Done"
    :step-label="(n) => `Step ${n}`"
    @next="next"
    @back="step--"
    @goTo="(i) => (step = i)"
    @dismiss="open = false"
  >
    <template #default="{ index }">
      <h2 :key="index" class="text-ink text-3xl font-semibold">Step {{ index + 1 }}</h2>
    </template>
  </TourShell>
</template>
