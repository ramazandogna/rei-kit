<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaseButton, BaseStepper } from 'rei-kit'

const steps = [
  { key: 'account', label: 'Account' },
  { key: 'plan', label: 'Plan' },
  { key: 'payment', label: 'Payment' },
] as const
const step = ref<(typeof steps)[number]['key']>('plan')
const index = computed(() => steps.findIndex((s) => s.key === step.value))
const go = (by: number) => (step.value = steps[index.value + by]!.key)
</script>

<template>
  <div class="flex w-96 max-w-full flex-col gap-5">
    <BaseStepper
      v-model="step"
      :steps="steps"
      label="Sign-up"
      interactive
      :state-labels="{ complete: 'done', error: 'needs attention' }"
    />
    <div class="flex justify-between">
      <BaseButton variant="ghost" :disabled="index === 0" @click="go(-1)">Back</BaseButton>
      <BaseButton :disabled="index === steps.length - 1" @click="go(1)">Next</BaseButton>
    </div>
  </div>
</template>
