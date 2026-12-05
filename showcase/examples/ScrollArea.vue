<script setup lang="ts">
import { ScrollArea } from 'rei-kit'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
</script>

<template>
  <div class="w-80 max-w-full">
    <p class="text-ink-soft mb-2 text-xs">Scroll sideways →</p>
    <ScrollArea
      axis="x"
      scrollbar="hidden"
      label="The year so far"
      class="[--scroll-fade-color:var(--color-canvas)]"
    >
      <p class="flex gap-2 py-1 whitespace-nowrap">
        <span
          v-for="month in MONTHS"
          :key="month"
          class="surface rounded-control text-ink px-4 py-2 text-sm"
        >
          {{ month }}
        </span>
      </p>
    </ScrollArea>
  </div>
</template>
