<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

import { BaseBadge, BaseButton, BaseChip, BaseInput, EmptyState, ScrollArea } from '../../src/index'
import { CATEGORIES, ENTRIES, ENTRY_LABEL, plain } from '../catalog'
import { m, splitLocale } from '../i18n'
import { ART_SPRITE, HINT, NEW, artFor } from '../catalog-art'

/**
 * Every component as a lightweight card: name, one-line summary, entry. No
 * live previews: a hundred and twenty demos at once is the page this route
 * replaced, and the Stage on each component page is where they live.
 */
const route = useRoute()
const router = useRouter()
const one = (v: unknown) => (typeof v === 'string' ? v : Array.isArray(v) ? String(v[0] ?? '') : '')
const catFromUrl = () => {
  const c = one(route.query['cat'])
  return [...CATEGORIES, 'More'].includes(c) ? c : null
}
/* Filtered on every keystroke: 120 entries in memory are instant, and the URL
   follows with `replace`, which keeps the page mounted (App keys on the path). */
/* A category's display name: the id is its English name as a slug. */
const catName = (category: string) =>
  m.value.pages.catalog.categories[category.toLowerCase().replaceAll(' ', '-')] ?? category
const query = ref(one(route.query['q']))
/* A category is a filter, not an anchor: on a phone, scrolling past seven
   groups to reach the one you tapped is the problem, and a `#id` link is a
   route change under hash routing. Both filters live in the URL (?cat=&q=)
   so a filtered view can be shared and survives Back. */
const active = ref<string | null>(catFromUrl())
const top = ref<HTMLElement | null>(null)
const chips = ref<HTMLElement | null>(null)

function syncUrl() {
  const q = query.value.trim()
  const next: Record<string, string> = {}
  if (active.value) next['cat'] = active.value
  if (q) next['q'] = q
  if (
    one(route.query['cat']) === (next['cat'] ?? '') &&
    one(route.query['q']) === (next['q'] ?? '')
  )
    return
  void router.replace({ query: next })
}
watch([query, active], syncUrl)
watch(
  () => route.query,
  () => {
    if (splitLocale(route.path).rest !== '/components') return
    const c = catFromUrl()
    if (c !== active.value) active.value = c
    const q = one(route.query['q'])
    if (q.trim() !== query.value.trim()) query.value = q
  },
)

function choose(category: string | null) {
  active.value = active.value === category ? null : category
  top.value?.scrollIntoView({ block: 'start', behavior: 'smooth' })
}
function revealChip() {
  void nextTick(() =>
    chips.value
      ?.querySelector<HTMLElement>('[aria-pressed="true"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'center' }),
  )
}
/* "All" is first in the row and always in view; scrolling to it on every
   visit only forced a layout during the mount. */
onMounted(() => active.value && revealChip())
/* The header and the category row are one bar on this page: see `.cat-bar`. */
onMounted(() => document.documentElement.classList.add('has-subbar'))
onBeforeUnmount(() => document.documentElement.classList.remove('has-subbar'))
watch(active, revealChip)

const found = computed(() => {
  const needle = query.value.trim().toLowerCase()
  if (!needle) return ENTRIES
  return ENTRIES.filter(
    (e) => e.name.toLowerCase().includes(needle) || e.summary.toLowerCase().includes(needle),
  )
})

const inAll = computed(() => found.value.length)
const all = computed(() =>
  [...CATEGORIES, 'More']
    .map((category) => ({
      category,
      id: `cat-${category.toLowerCase().replaceAll(' ', '-')}`,
      items: found.value.filter((e) => e.category === category),
    }))
    .filter((g) => g.items.length > 0),
)
const groups = computed(() =>
  active.value ? all.value.filter((g) => g.category === active.value) : all.value,
)
/* Re-keying the list replays the entrance cascade: on a new category, never
   while somebody types. */
const filterKey = computed(() => active.value ?? '*')
const shown = computed(() => groups.value.reduce((n, g) => n + g.items.length, 0))

/* The clicked card's name takes the view-transition name the component page's
   heading carries, so the title morphs between the two. */
function morph(event: MouseEvent) {
  const el = (event.currentTarget as HTMLElement).querySelector<HTMLElement>('[data-name]')
  if (el) el.style.viewTransitionName = 'page-title'
}
</script>

<template>
  <div class="site-page cat">
    <header class="cat-head">
      <div class="cat-title">
        <h1 class="site-h1">{{ m.pages.catalog.title }}</h1>
        <BaseBadge tone="primary">{{ ENTRIES.length }}</BaseBadge>
      </div>
      <p class="cat-sub">
        {{ m.pages.catalog.lead(ENTRIES.length, CATEGORIES.length) }}
      </p>
      <div class="cat-filter">
        <BaseInput
          v-model="query"
          type="search"
          :label="m.pages.catalog.filterLabel"
          :placeholder="m.pages.catalog.filterPlaceholder"
        />
      </div>
    </header>

    <div ref="top" class="cat-bar">
      <!-- Kit parts, so the row follows the material and palette like the rest of
           the page; the scroll area shows the edge fade from the real position. -->
      <ScrollArea
        axis="x"
        scrollbar="hidden"
        :label="m.pages.catalog.categoriesLabel"
        class="[--scroll-fade-color:var(--color-canvas)]"
      >
        <div
          ref="chips"
          class="cat-chips"
          role="group"
          :aria-label="m.pages.catalog.filterByCategory"
        >
          <BaseChip
            variant="outline"
            :label="m.pages.catalog.all(found.length)"
            :selected="active === null"
            @select="choose(null)"
          />
          <BaseChip
            v-for="g in all"
            :key="g.id"
            variant="outline"
            :label="m.pages.catalog.chip(catName(g.category), g.items.length)"
            :selected="active === g.category"
            @select="choose(g.category)"
          />
        </div>
      </ScrollArea>
      <p class="sr-only" aria-live="polite">{{ m.pages.catalog.shown(shown) }}</p>
    </div>

    <EmptyState
      v-if="groups.length === 0 && active && inAll > 0"
      :title="m.pages.catalog.noneIn(query.trim(), catName(active))"
      :description="m.pages.catalog.matchesElsewhere(inAll)"
    >
      <template #action>
        <BaseButton variant="secondary" @click="active = null">
          {{ m.pages.catalog.searchAll }}
        </BaseButton>
      </template>
    </EmptyState>
    <EmptyState
      v-else-if="groups.length === 0"
      :title="m.pages.catalog.noMatch"
      :description="m.pages.catalog.nothingCalled(query)"
    >
      <template #action>
        <BaseButton variant="secondary" @click="((query = ''), (active = null))">
          {{ m.pages.catalog.clearFilter }}
        </BaseButton>
      </template>
    </EmptyState>

    <!-- eslint-disable-next-line vue/no-v-html -- a static, build-time sprite -->
    <svg class="cat-sprite" aria-hidden="true" v-html="ART_SPRITE" />
    <div :key="filterKey">
      <section
        v-for="g in groups"
        :id="g.id"
        :key="g.id"
        class="cat-group"
        :aria-labelledby="`${g.id}-h`"
      >
        <h2 :id="`${g.id}-h`" class="site-h3">
          {{ catName(g.category) }} <span class="cat-count site-mono">{{ g.items.length }}</span>
        </h2>
        <ul class="cat-grid">
          <li
            v-for="(e, i) in g.items"
            :key="e.name"
            class="cat-item"
            :style="{ '--i': Math.min(i, 17) }"
          >
            <RouterLink
              :to="`/c/${e.name}`"
              class="cat-card focus-ring"
              :aria-describedby="HINT[e.name] ? `tip-${e.name}` : undefined"
              @click="morph"
            >
              <svg class="cat-art" aria-hidden="true">
                <use :href="`#${artFor(e.name, e.category)}`" />
              </svg>
              <span v-if="HINT[e.name]" :id="`tip-${e.name}`" class="cat-tip" role="tooltip">{{
                HINT[e.name]
              }}</span>
              <span class="cat-name site-mono" data-name>{{ e.name }}</span>
              <span class="cat-sum">{{ plain(e.summary) }}</span>
              <span class="cat-meta">
                <span class="cat-tag site-mono">{{ ENTRY_LABEL[e.entry] ?? e.entry }}</span>
                <span v-if="NEW.has(e.name)" class="cat-tag cat-new">{{
                  m.pages.catalog.new
                }}</span>
              </span>
            </RouterLink>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.cat {
  padding-top: 32px;
}
.cat-head {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 8px;
}
.cat-title {
  display: flex;
  align-items: center;
  gap: 12px;
}
.cat-filter {
  max-width: 28rem;
}
.cat-bar {
  position: sticky;
  top: 56px;
  z-index: 5;
  /* The chips stay in the page column, so the row ends where the cards end;
     the ground behind them runs edge to edge like the header's, rather than
     a box with corners floating over the cards. */
  padding-block: 10px;
  scroll-margin-top: 56px;
}
.cat-bar::before {
  content: '';
  position: absolute;
  inset-block: 0;
  inset-inline: calc(50% - 50vw);
  z-index: -1;
  /* The header's own ground, so the two read as one bar once the row sticks
     under it; the header drops its rule here and this one draws it. */
  border-bottom: var(--surface-border-width) solid var(--color-hair);
  background: color-mix(in oklab, var(--color-canvas) 82%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
@media (max-width: 39.99rem) {
  .cat-bar::before {
    background: color-mix(in oklab, var(--color-canvas) 90%, transparent);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  }
}
/* One scrolling row on every screen: twenty-one chips wrapped over three
   lines push the cards below the fold. */
.cat-chips {
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  padding: 2px;
  white-space: nowrap;
}
.cat-group {
  margin-top: 32px;
  scroll-margin-top: 72px;
}
.cat-count {
  font-size: var(--site-text-xs);
  font-weight: 400;
  color: var(--color-ink-soft);
  margin-inline-start: 8px;
}
.cat-sub {
  max-width: 40rem;
  margin: 0;
  color: var(--color-ink-soft);
  font-size: var(--site-text-sm);
}
.cat-sprite {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}
.cat-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin-top: 16px;
}
@media (min-width: 40rem) {
  .cat-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 60rem) {
  .cat-grid {
    grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
  }
}
.cat-item {
  animation: cat-in 280ms var(--site-ease-out) both;
  animation-delay: calc(var(--i) * 25ms);
}
@keyframes cat-in {
  from {
    opacity: 0;
    transform: translateX(-12px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .cat-item {
    animation: none;
  }
}
.cat-card {
  position: relative;
  display: flex;
  height: 100%;
  flex-direction: column;
  gap: 6px;
  padding: 10px 10px 14px;
  border: var(--surface-border-width, 1px) solid var(--color-hair);
  border-radius: var(--radius-card);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
  color: inherit;
  text-decoration: none;
  transition: transform var(--site-dur-2) var(--site-ease-out);
}
/* The glow is a pre-painted layer that only fades: opacity is all hover costs. */
.cat-card::after {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  box-shadow:
    0 0 0 1px color-mix(in oklab, var(--color-primary) 55%, transparent),
    0 12px 32px -12px color-mix(in oklab, var(--color-primary) 45%, transparent);
  transition: opacity var(--site-dur-2) var(--site-ease-out);
}
.cat-card:hover {
  transform: translateY(-3px);
}
.cat-card:hover::after,
.cat-card:focus-visible::after {
  opacity: 1;
}
.cat-art {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 7;
  margin-bottom: 6px;
  border-radius: calc(var(--radius-card) * 0.7);
  background:
    radial-gradient(
      120% 90% at 0% 0%,
      color-mix(in oklab, var(--color-primary) 12%, transparent),
      transparent 60%
    ),
    radial-gradient(
      90% 90% at 100% 100%,
      color-mix(in oklab, var(--color-accent, var(--color-primary)) 10%, transparent),
      transparent 60%
    ),
    var(--color-canvas);
  transition: opacity var(--site-dur-2) var(--site-ease-out);
}
/* Inside the card, so an edge column can never push it off screen; it never
   takes pointer events, so the card stays clickable. */
.cat-tip {
  position: absolute;
  inset-inline: 12px;
  top: 12px;
  z-index: 2;
  width: fit-content;
  max-width: calc(100% - 24px);
  margin-inline: auto;
  padding: 4px 10px;
  border-radius: 9999px;
  background: var(--color-ink);
  color: var(--color-canvas);
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  opacity: 0;
  transform: translateY(-4px);
  transition:
    opacity var(--site-dur-2) var(--site-ease-out),
    transform var(--site-dur-2) var(--site-ease-out);
}
.cat-card:hover .cat-tip,
.cat-card:focus-visible .cat-tip {
  opacity: 1;
  transform: none;
}
.cat-card:hover .cat-art {
  opacity: 0.92;
}
.cat-name,
.cat-sum,
.cat-meta {
  padding-inline: 6px;
}
.cat-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-ink);
}
.cat-sum {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: var(--site-text-sm);
  line-height: 1.45;
  color: var(--color-ink-soft);
}
.cat-meta {
  display: flex;
  gap: 6px;
  margin-top: auto;
  padding-top: 6px;
}
.cat-tag {
  border: 1px solid var(--color-hair);
  border-radius: var(--radius-pill);
  padding: 1px 8px;
  font-size: 11px;
  color: var(--color-ink-soft);
}
.cat-new {
  border-color: transparent;
  background: color-mix(in oklab, var(--color-primary) 14%, transparent);
  color: var(--color-primary);
  font-weight: 600;
}
</style>

<style scoped>
/* Phones: a compact row per component — drawing on the left, words on the
   right — so a category fits on a screen instead of one card per screen. */
@media (max-width: 39.99rem) {
  .cat-card {
    display: grid;
    grid-template-columns: 88px 1fr;
    grid-template-rows: auto auto auto;
    column-gap: 14px;
    row-gap: 4px;
    align-items: start;
    padding: 10px;
  }
  .cat-art {
    grid-row: 1 / span 3;
    width: 88px;
    height: 72px;
    aspect-ratio: auto;
    margin: 0;
  }
  .cat-sum {
    font-size: 0.8125rem;
  }
}
</style>
