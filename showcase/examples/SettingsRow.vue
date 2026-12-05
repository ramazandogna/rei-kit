<script setup lang="ts">
import { Languages, Palette } from 'lucide-vue-next'
import { SettingsGroup, SettingsRow } from 'rei-kit'
import { ref } from 'vue'

const picked = ref('')
</script>

<template>
  <div class="flex w-80 max-w-full flex-col gap-3">
    <SettingsGroup title="Account">
      <SettingsRow
        label="Language"
        description="English"
        :icon="Languages"
        interactive
        @click="picked = 'Language'"
      />
      <SettingsRow
        label="Appearance"
        description="System"
        :icon="Palette"
        interactive
        @click="picked = 'Appearance'"
      />
    </SettingsGroup>
    <p class="text-ink-soft text-xs" aria-live="polite">
      {{ picked ? `Opened: ${picked}` : 'Tap a row.' }}
    </p>
  </div>
</template>
