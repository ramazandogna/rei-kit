<script setup lang="ts">
import { PageContents } from 'rei-kit/web'
import type { ContentsItem } from 'rei-kit/web'

const sections: ContentsItem[] = [
  { id: 'contents-intro', label: 'Introduction' },
  { id: 'contents-install', label: 'Install' },
  { id: 'contents-styles', label: 'Import the styles', level: 2 },
  { id: 'contents-use', label: 'Use a component' },
]
</script>

<template>
  <!-- Hover or focus the lines to open the list. -->
  <div class="flex gap-8">
    <PageContents :items="sections" label="On this page" />
    <div class="text-ink-soft flex flex-col gap-3 text-sm">
      <p v-for="s in sections" :id="s.id" :key="s.id">{{ s.label }}</p>
    </div>
  </div>
</template>
