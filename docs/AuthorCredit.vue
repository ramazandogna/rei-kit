<script setup lang="ts">
import { Github, Globe, Mail } from 'lucide-vue-next'

import I18nText from './I18nText.vue'
import { m } from './i18n'

/**
 * Who made this, in the footer's bottom row: a name and three ways to reach
 * him, small and out of the way of the thing being read.
 *
 * The address is written with "[ at ]" instead of a mailto link, the same way
 * Hibi and Kakei write it, so a scraper reading the page gets nothing it can
 * send to.
 */
</script>

<template>
  <div class="ac">
    <p class="ac-name">
      <I18nText :text="m.chrome.credit.made"
        ><template #name><b>Ramazan Doğan</b></template></I18nText
      >
    </p>
    <ul class="ac-links">
      <li>
        <a
          class="ac-link focus-ring"
          href="https://ramazandogna.com"
          target="_blank"
          rel="noopener"
        >
          <Globe class="size-3.5" aria-hidden="true" />
          ramazandogna.com
        </a>
      </li>
      <li>
        <a
          class="ac-link focus-ring"
          href="https://github.com/ramazandogna"
          target="_blank"
          rel="noopener"
        >
          <Github class="size-3.5" aria-hidden="true" />
          ramazandogna
        </a>
      </li>
      <li>
        <span class="ac-link">
          <Mail class="size-3.5" aria-hidden="true" />
          doganrmzn40 [ at ] gmail.com
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.ac {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1.25rem;
}

.ac-name {
  font-size: 0.8125rem;
  color: var(--color-ink-soft);
}

.ac-name b {
  font-weight: 600;
  color: var(--color-ink);
}

.ac-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.ac-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  border-radius: var(--radius-cell);
  font-size: 0.75rem;
  color: var(--color-ink-soft);
  transition: color var(--duration-fast) var(--ease-standard);
}

a.ac-link:hover {
  color: var(--color-primary);
}
</style>
