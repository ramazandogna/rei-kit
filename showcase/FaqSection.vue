<script setup lang="ts">
import { BaseAccordion } from '../src/web/index'
import { FAQ } from './home-content'

/* The kit's own accordion: every answer stays in the markup, so the FAQPage
   JSON-LD matches what is shown and a crawler reads all of it. */
const items = FAQ.map((f, i) => ({ key: `q${i}`, title: f.q }))
const answers = Object.fromEntries(FAQ.map((f, i) => [`q${i}`, f.a]))
</script>

<template>
  <section id="faq" class="site-page site-section" aria-labelledby="faq-h">
    <p class="site-eyebrow">FAQ</p>
    <h2 id="faq-h" class="site-h2">Frequently asked questions</h2>
    <BaseAccordion :items="items" :heading-level="3" class="faq-list">
      <template #default="{ item }">
        <p class="faq-a">{{ answers[item.key] }}</p>
      </template>
    </BaseAccordion>
  </section>
</template>

<style scoped>
.faq-list {
  margin-top: 2rem;
  max-width: 52rem;
}
.faq-a {
  margin: 0;
  color: var(--color-ink-soft);
  line-height: 1.6;
  max-width: 70ch;
}
</style>
