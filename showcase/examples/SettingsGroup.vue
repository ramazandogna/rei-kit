<script setup lang="ts">
import { ref } from 'vue'
import { BaseSwitch, SettingsGroup, SettingsRow } from 'rei-kit'

const reminders = ref(true)
const digest = ref(false)
</script>

<template>
  <div class="flex w-80 max-w-full flex-col gap-4">
    <SettingsGroup title="Notifications">
      <SettingsRow label="Daily reminder" description="Every day at 9:00">
        <BaseSwitch v-model="reminders" label="Daily reminder" label-hidden />
      </SettingsRow>
      <SettingsRow label="Weekly digest" description="Sundays">
        <BaseSwitch v-model="digest" label="Weekly digest" label-hidden />
      </SettingsRow>
    </SettingsGroup>
    <p class="text-ink-soft text-xs">
      Reminders {{ reminders ? 'on' : 'off' }}, digest {{ digest ? 'on' : 'off' }}.
    </p>
  </div>
</template>
