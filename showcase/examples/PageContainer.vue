<script setup lang="ts">
import { PageContainer } from 'rei-kit'
</script>

<template>
  <div class="bg-muted rounded-card w-full max-w-2xl py-4">
    <p class="text-ink-soft mb-2 text-center text-xs">Window edge, full width</p>
    <PageContainer width="reading" as="article">
      <div class="border-primary bg-canvas rounded-cell border border-dashed py-4 text-center">
        <h3 class="text-ink text-base font-semibold">Capped at the reading measure</h3>
        <p class="text-ink-soft px-4 text-sm">
          Centred, with gutters, and never wider than about 68 characters a line.
        </p>
      </div>
    </PageContainer>
  </div>
</template>
