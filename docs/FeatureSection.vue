<script setup lang="ts">
import { computed } from 'vue'
import { Accessibility, Bot, Code2, Feather, SlidersHorizontal } from 'lucide-vue-next'

import bench from '../bench/results.json'
import { m } from './i18n'
import { COMPONENT_COUNT } from './site'
import { SIZE, kb } from './sizes'

/**
 * The feature blocks under the hero. Every number is measured: `pnpm size`
 * (minified, gzip -9, Vue excluded) and bench/results.json.
 */
const ICONS = [Bot, Code2, Accessibility, SlidersHorizontal] as const
const BLOCKS = computed(() =>
  m.value.home.features.blocks.map((block, i) => ({ ...block, icon: ICONS[i]! })),
)

/** JavaScript of the same three components in another kit, from the bench. */
const threeIn = (kit: string) =>
  (bench.suites.find((suite) => suite.id === 'three')?.rows.find((row) => row.name.startsWith(kit))
    ?.js ?? 0) / 1024
const ELEMENT = threeIn('element-plus')
const PRIME = threeIn('primevue')

const WEIGHTS = computed(() => {
  const f = m.value.home.features
  return [
    { value: kb(SIZE.button), label: f.weightButton },
    { value: kb(SIZE.trio), label: f.weightTrio },
    { value: kb(ELEMENT), label: f.weightElement },
    { value: kb(PRIME), label: f.weightPrime },
  ]
})
</script>

<template>
  <section id="why" class="fs site-page" aria-labelledby="fs-title">
    <h2 id="fs-title" class="fs-title">
      {{ m.home.features.title }}<span>{{ m.home.features.titleEnd }}</span>
    </h2>
    <p class="fs-lead">
      {{
        m.home.features.lead(
          COMPONENT_COUNT,
          kb(SIZE.button),
          kb(SIZE.trio),
          kb(SIZE.all),
          kb(SIZE.css),
        )
      }}
    </p>

    <ul class="fs-weights surface" :aria-label="m.home.features.weightsLabel">
      <li v-for="w in WEIGHTS" :key="w.label">
        <b>{{ w.value }}</b>
        <span>{{ w.label }}</span>
      </li>
    </ul>

    <div class="fs-grid">
      <article v-for="b in BLOCKS" :key="b.title" class="fs-card surface">
        <span class="fs-icon" aria-hidden="true"><component :is="b.icon" class="size-5" /></span>
        <h3>{{ b.title }}</h3>
        <p>{{ b.body }}</p>
      </article>
      <article class="fs-card surface fs-wide">
        <span class="fs-icon" aria-hidden="true"><Feather class="size-5" /></span>
        <h3>{{ m.home.features.lightTitle }}</h3>
        <p>{{ m.home.features.lightBody(kb(ELEMENT), kb(PRIME), kb(SIZE.trio)) }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.fs {
  padding-block: calc(var(--site-section-y) * 1.5) var(--site-section-y);
}
.fs-title {
  font-size: clamp(2.25rem, 6vw, 4.5rem);
  line-height: 1;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: var(--color-ink);
  text-wrap: balance;
}
.fs-title span {
  background: linear-gradient(100deg, var(--color-primary), var(--color-accent));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.fs-lead {
  margin-top: 1.25rem;
  max-width: 52ch;
  font-size: var(--site-text-lg);
  line-height: 1.55;
  color: var(--color-ink-soft);
}
.fs-weights {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1px;
  margin-top: 2rem;
  padding: 0;
  list-style: none;
  border-radius: var(--radius-card);
  overflow: hidden;
}
@media (min-width: 48rem) {
  .fs-weights {
    grid-template-columns: repeat(4, 1fr);
  }
}
.fs-weights li {
  display: grid;
  gap: 4px;
  padding: 1.25rem 1.5rem;
}
.fs-weights b {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  line-height: 1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  color: var(--color-primary);
}
.fs-weights span {
  font-size: var(--site-text-sm);
  color: var(--color-ink-soft);
}
.fs-grid {
  display: grid;
  gap: 16px;
  margin-top: 1.5rem;
}
@media (min-width: 48rem) {
  .fs-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .fs-wide {
    grid-column: 1 / -1;
  }
}
.fs-card {
  display: grid;
  gap: 8px;
  align-content: start;
  padding: 1.5rem;
  border-radius: var(--radius-card);
}
.fs-card h3 {
  font-size: var(--site-text-lg);
  font-weight: 600;
  letter-spacing: -0.01em;
}
.fs-card p {
  font-size: var(--site-text-sm);
  line-height: 1.6;
  color: var(--color-ink-soft);
}
.fs-icon {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border-radius: var(--radius-control);
  background: color-mix(in oklab, var(--color-primary) 14%, transparent);
  color: var(--color-primary);
}
</style>
