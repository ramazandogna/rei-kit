<script setup lang="ts">
import { ref } from 'vue'
import { SegmentedControl } from 'rei-kit'
import { InstallSettings } from 'rei-kit/pwa'

const state = ref<'available' | 'ios' | 'installed'>('available')
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <SegmentedControl
      v-model="state"
      :options="[
        { value: 'available', label: 'Chrome' },
        { value: 'ios', label: 'iPhone' },
        { value: 'installed', label: 'Installed' },
      ]"
    />
    <InstallSettings
      :state="state"
      title="App"
      label="Install on this device"
      installed-label="Installed"
      body="Opens from your home screen, works offline."
      ios-body="Tap Share, then Add to Home Screen."
      action="Install"
    />
  </div>
</template>
