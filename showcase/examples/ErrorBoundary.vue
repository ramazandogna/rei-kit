<script setup lang="ts">
import { defineComponent, h, ref } from 'vue'
import { BaseAlert, BaseButton, ErrorBoundary } from 'rei-kit'

const broken = ref(false)

const Widget = defineComponent({
  setup: () => () => {
    if (broken.value) throw new Error('The chart data was malformed')
    return h('p', { class: 'text-ink text-sm' }, 'The chart renders fine.')
  },
})

function reset(retry: () => void) {
  broken.value = false
  retry()
}
</script>

<template>
  <div class="surface rounded-card flex w-80 max-w-full flex-col gap-3 p-5">
    <ErrorBoundary>
      <Widget />
      <template #fallback="{ error, reset: retry }">
        <BaseAlert tone="danger">Something broke: {{ (error as Error).message }}</BaseAlert>
        <BaseButton size="sm" class="mt-2 w-fit" @click="reset(retry)">Try again</BaseButton>
      </template>
    </ErrorBoundary>
    <BaseButton variant="ghost" size="sm" class="self-start" @click="broken = true">
      Make it throw
    </BaseButton>
  </div>
</template>
