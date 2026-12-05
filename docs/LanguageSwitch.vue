<script setup lang="ts">
import { Languages } from 'lucide-vue-next'
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import { BasePopover } from '../src/index'
import { LOCALES, locale, localizePath, m, rememberChoice } from './i18n'

/**
 * The language switcher: real links, so a crawler finds every language from
 * any page and a reader can open one in a new tab. Choosing one is
 * remembered, which is what stops the next visit from guessing again.
 */
const route = useRoute()
const current = computed(() => LOCALES.find((l) => l.code === locale.value)!)
const links = computed(() =>
  LOCALES.map((l) => ({ ...l, to: localizePath(route.fullPath, l.code) })),
)
</script>

<template>
  <BasePopover :label="m.chrome.language.label" align="end">
    <template #trigger="{ props }">
      <button type="button" class="ls-trigger focus-ring" v-bind="props">
        <Languages class="size-4" aria-hidden="true" />
        <span class="ls-current" :lang="current.code">{{ current.name }}</span>
      </button>
    </template>

    <template #default="{ close }">
      <ul class="ls-list">
        <li v-for="l in links" :key="l.code">
          <RouterLink
            :to="l.to"
            :lang="l.code"
            :hreflang="l.code"
            class="ls-link focus-ring"
            :aria-current="l.code === locale ? 'true' : undefined"
            @click="(rememberChoice(l.code), close())"
          >
            {{ l.name }}
          </RouterLink>
        </li>
      </ul>
    </template>
  </BasePopover>
</template>

<style scoped>
.ls-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 10px;
  border-radius: var(--radius-pill);
  color: var(--color-ink-soft);
  font-size: var(--site-text-sm);
}
.ls-trigger:hover {
  color: var(--color-ink);
}
@media (max-width: 47.99rem) {
  .ls-current {
    display: none;
  }
}
.ls-list {
  display: grid;
  gap: 2px;
  min-width: 10rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.ls-link {
  display: block;
  padding: 8px 12px;
  border-radius: var(--radius-control);
  color: var(--color-ink-soft);
  font-size: var(--site-text-sm);
  text-decoration: none;
}
.ls-link:hover {
  background: var(--color-muted);
  color: var(--color-ink);
}
.ls-link[aria-current] {
  color: var(--color-ink);
  font-weight: 600;
}
</style>
