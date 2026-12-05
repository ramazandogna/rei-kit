<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton } from 'rei-kit'
import { CountUp } from 'rei-kit/motion'

const total = ref(12480)
const change = (by: number) => (total.value = Math.max(0, total.value + by))
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <CountUp :value="total" class="text-ink text-5xl font-semibold tabular-nums sm:text-6xl" />
    <div class="flex gap-2">
      <BaseButton variant="secondary" @click="change(-1000)">−</BaseButton>
      <BaseButton variant="secondary" @click="total = Math.round(Math.random() * 99999)">
        Random
      </BaseButton>
      <BaseButton variant="secondary" @click="change(1000)">+</BaseButton>
    </div>
  </div>
</template>
