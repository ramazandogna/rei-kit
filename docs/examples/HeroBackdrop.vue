<script setup lang="ts">
import { ref } from 'vue'
import { SegmentedControl } from 'rei-kit'
import { HeroBackdrop } from 'rei-kit/motion'

type Variant = 'auto' | 'dots' | 'grid' | 'aurora' | 'blobs' | 'noise'

const variant = ref('aurora')
const variants = [
  { value: 'auto', label: 'Auto' },
  { value: 'aurora', label: 'Aurora' },
  { value: 'blobs', label: 'Blobs' },
  { value: 'grid', label: 'Grid' },
  { value: 'dots', label: 'Dots' },
  { value: 'noise', label: 'Noise' },
]
</script>

<template>
  <div class="flex w-full max-w-2xl flex-col items-center gap-4">
    <SegmentedControl v-model="variant" :options="variants" />
    <!-- The key restarts the drift, so each pattern arrives the way it would on a page. -->
    <HeroBackdrop
      :key="variant"
      :variant="variant as Variant"
      intensity="bold"
      loop
      class="bg-canvas rounded-card border-hair w-full overflow-hidden border px-6 py-20 text-center"
    >
      <h2 class="text-ink text-4xl font-semibold tracking-tight">Change one attribute</h2>
      <p class="text-ink-soft mt-3">Auto follows the material: try Glass or Brutal above.</p>
    </HeroBackdrop>
  </div>
</template>
