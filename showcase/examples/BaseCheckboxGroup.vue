<script setup lang="ts">
import { ref } from 'vue'
import { BaseCheckboxGroup } from 'rei-kit'

const days = ref(['mon', 'thu'])
const weekdays = [
  { value: 'mon', label: 'Monday', hint: 'Start the week well' },
  { value: 'tue', label: 'Tuesday', hint: 'Stand-up day' },
  { value: 'wed', label: 'Wednesday', hint: 'Midweek check-in' },
  { value: 'thu', label: 'Thursday', hint: 'Review day' },
  { value: 'fri', label: 'Friday', hint: 'Busiest day' },
]
</script>

<template>
  <div class="surface rounded-card w-96 max-w-full p-5">
    <BaseCheckboxGroup
      v-model="days"
      legend="Remind me on"
      :options="weekdays"
      select-all-label="Every weekday"
      hint="Reminders arrive at 9:00."
    />
  </div>
</template>
