<script setup lang="ts">
import { BaseButton, EmptyState } from '../../src/index'
import { lp, m } from '../i18n'
</script>

<template>
  <div class="site-page site-section">
    <h1 class="sr-only">{{ m.chrome.notFound.heading }}</h1>
    <EmptyState :title="m.chrome.notFound.title" :description="m.chrome.notFound.description">
      <template #action>
        <BaseButton as="router-link" :to="lp('/components')">{{
          m.chrome.notFound.browse
        }}</BaseButton>
      </template>
    </EmptyState>
  </div>
</template>
