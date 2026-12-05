<script setup lang="ts">
import { m } from './i18n'
import { BaseBadge, BaseCard, CodeBlock } from '../src/index'

/* Verbatim from the doc comment above `export { default as BaseCombobox }`
   in src/index.ts: the summary line and the first @example. */
const hover = `/**
 * A field you type into to narrow a list, then choose from it.
 *
 * @example
 * <BaseCombobox
 *   v-model="country"
 *   label="Country"
 *   :options="countries"
 *   placeholder="Start typing"
 *   empty-label="No country matches"
 * />
 */
(alias) const BaseCombobox: DefineComponent<…>`
</script>

<template>
  <section id="ai" class="site-page site-section" aria-labelledby="ai-h">
    <BaseBadge tone="primary">{{ m.home.ai.badge }}</BaseBadge>
    <h2 id="ai-h" class="site-h2 ai-h">{{ m.home.ai.title }}</h2>
    <p class="ai-pitch">
      {{ m.home.ai.pitch }}
    </p>
    <div class="ai-grid">
      <BaseCard class="ai-hover">
        <template #head>{{ m.home.ai.hoverTitle }}</template>
        <CodeBlock :code="hover" :label="m.home.ai.hoverLabel" language="ts" wrap />
      </BaseCard>
      <ul class="ai-points">
        <li v-for="p in m.home.ai.points" :key="p" class="surface ai-point">{{ p }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.ai-h {
  margin-top: 0.75rem;
}
.ai-pitch {
  margin: 0.75rem 0 0;
  max-width: 60ch;
  color: var(--color-ink-soft);
  line-height: 1.6;
}
.ai-grid {
  display: grid;
  gap: 1.5rem;
  margin-top: 2rem;
  align-items: start;
}
@media (min-width: 64rem) {
  .ai-grid {
    grid-template-columns: 1.3fr 1fr;
  }
}
.ai-points {
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ai-point {
  padding: 1rem 1.25rem;
  border-radius: var(--radius-card);
  line-height: 1.55;
}
</style>
