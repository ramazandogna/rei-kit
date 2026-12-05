<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton } from 'rei-kit'
import { NumberTicker } from 'rei-kit/motion'

const balance = ref(48200)
const change = (by: number) => (balance.value = Math.max(0, balance.value + by))
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <NumberTicker
      :value="balance"
      :format="{ style: 'currency', currency: 'TRY' }"
      class="text-ink text-5xl font-semibold tabular-nums sm:text-6xl"
    />
    <div class="flex gap-2">
      <BaseButton variant="secondary" @click="change(-1250)">−</BaseButton>
      <BaseButton variant="secondary" @click="balance = Math.round(Math.random() * 99999)">
        Random
      </BaseButton>
      <BaseButton variant="secondary" @click="change(1250)">+</BaseButton>
    </div>
  </div>
</template>
