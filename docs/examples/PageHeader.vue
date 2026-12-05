<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { BaseButton, PageHeader } from 'rei-kit'
</script>

<template>
  <div class="surface rounded-card w-80 max-w-full px-2">
    <PageHeader title="Settings" as="h2">
      <template #left>
        <BaseButton icon variant="ghost" size="sm" aria-label="Back"
          ><ArrowLeft class="size-4"
        /></BaseButton>
      </template>
      <template #right>
        <BaseButton size="sm" variant="ghost">Done</BaseButton>
      </template>
    </PageHeader>
  </div>
</template>
