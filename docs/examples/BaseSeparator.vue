<script setup lang="ts">
import { BaseSeparator } from 'rei-kit'
</script>

<template>
  <div class="flex w-72 max-w-full flex-col items-stretch">
    <p class="text-ink text-sm">Signed in already?</p>
    <BaseSeparator label="or" />
    <p class="text-ink text-sm">Create an account.</p>
    <BaseSeparator />
    <div class="text-ink-soft flex h-6 items-center text-sm">
      <span>Docs</span>
      <BaseSeparator orientation="vertical" spacing="sm" />
      <span>Blog</span>
      <BaseSeparator orientation="vertical" spacing="sm" />
      <span>Changelog</span>
    </div>
  </div>
</template>
