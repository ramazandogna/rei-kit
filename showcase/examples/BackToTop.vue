<script setup lang="ts">
import { BackToTop } from 'rei-kit/web'
</script>

<template>
  <!-- Scroll the page: the ring fills, and hovering swaps the number for an arrow. -->
  <div class="flex items-center gap-4">
    <BackToTop label="Back to top" :threshold="0" />
    <p class="text-ink-soft text-sm">Usually fixed in a corner with a class.</p>
  </div>
</template>
