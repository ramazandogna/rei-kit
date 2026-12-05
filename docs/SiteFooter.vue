<script setup lang="ts">
import {
  Accessibility,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Building2,
  Bug,
  Dices,
  Gauge,
  Github,
  Languages,
  LayoutGrid,
  ListChecks,
  Package,
  Palette,
  Ruler,
  ScrollText,
  Sparkles,
} from 'lucide-vue-next'
import { computed } from 'vue'
import type { Component } from 'vue'
import { RouterLink } from 'vue-router'

import { MATERIALS, PALETTES, PageContainer, VERSION } from '../src/index'
import { TextShimmer } from '../src/motion/index'
import AuthorCredit from './AuthorCredit.vue'
import { DOC_PAGES } from './docs'
import type { DocSlug } from './docs'
import { lp, m } from './i18n'
import { COMPONENT_COUNT } from './site'

/**
 * The end of the page: where to go next, where the code lives, what is built
 * on it, and who made it.
 *
 * Every number in it is read from the package, like the ones in the hero,
 * so the footer cannot promise a component count the kit does not have. The
 * wordmark wears the kit's own `TextShimmer`: the colour sweeps, the letters
 * stay put, and it is plain ink for a reader who asked for less motion.
 */
const DOC_ICONS: Record<DocSlug, Component> = {
  install: BookOpen,
  conventions: Ruler,
  theming: Palette,
  motion: Sparkles,
  accessibility: Accessibility,
  performance: Gauge,
  rtl: Languages,
  check: ListChecks,
}

interface FooterLink {
  label: string
  to: string
  icon: Component
  /** A second, quieter line: what the place is. */
  note?: string
}

const COLUMNS = computed<{ title: string; links: FooterLink[] }[]>(() => [
  {
    title: m.value.chrome.footer.docs,
    // Every docs page, read from the one list the sidebar and ⌘K use, so a
    // new page is reachable from the footer the day it is added.
    links: [
      ...DOC_PAGES.map((page) => ({
        label: page.title,
        to: lp(`/docs/${page.slug}`),
        icon: DOC_ICONS[page.slug],
      })),
      { label: m.value.chrome.footer.components, to: lp('/components'), icon: LayoutGrid },
    ],
  },
  {
    title: m.value.chrome.footer.project,
    links: [
      { label: 'GitHub', to: 'https://github.com/ramazandogna/rei-kit', icon: Github },
      { label: 'npm', to: 'https://www.npmjs.com/package/rei-kit', icon: Package },
      {
        label: m.value.chrome.footer.changelog,
        to: 'https://github.com/ramazandogna/rei-kit/blob/main/CHANGELOG.md',
        icon: ScrollText,
      },
      {
        label: m.value.chrome.footer.reportIssue,
        to: 'https://github.com/ramazandogna/rei-kit/issues',
        icon: Bug,
      },
    ],
  },
  {
    title: m.value.chrome.footer.builtWith,
    links: [
      {
        label: 'Kakehashi',
        note: m.value.chrome.footer.kakehashiNote,
        to: 'https://github.com/ramazandogna/kakehashi-nihongo',
        icon: Languages,
      },
      {
        label: 'Rakun Medya',
        note: m.value.chrome.footer.rakunNote,
        to: 'https://rakunmedya.com/',
        icon: Building2,
      },
      {
        label: 'Around the Table',
        note: m.value.chrome.footer.tableNote,
        to: 'https://ramazandogna.github.io/around-to-table_study/',
        icon: Dices,
      },
    ],
  },
])

const external = (to: string) => to.startsWith('http')

/* The footer's own way back up: the floating `BackToTop` is hidden on small
   screens, this one is always here at the end of the page. */
function toTop() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })
  document.getElementById('top')?.focus({ preventScroll: true })
}
</script>

<template>
  <footer id="credits" class="sf">
    <PageContainer>
      <div class="sf-grid">
        <div class="sf-brand">
          <RouterLink :to="lp('/')" class="sf-mark focus-ring" :aria-label="m.chrome.footer.home">
            <span class="sc-logo sf-logo" aria-hidden="true">零</span>
            <TextShimmer class="sf-word" :duration="3.5" aria-hidden="true">rei-kit</TextShimmer>
          </RouterLink>
          <p class="sf-tagline">
            {{ m.chrome.footer.tagline(COMPONENT_COUNT, MATERIALS.length, PALETTES.length) }}
          </p>
        </div>

        <nav v-for="column in COLUMNS" :key="column.title" :aria-label="column.title">
          <h2 class="sf-title">{{ column.title }}</h2>
          <ul class="sf-list">
            <li v-for="link in column.links" :key="link.label">
              <a
                v-if="external(link.to)"
                class="sf-link focus-ring"
                :href="link.to"
                target="_blank"
                rel="noopener"
              >
                <span class="sf-icon" aria-hidden="true"><component :is="link.icon" /></span>
                <span class="sf-text">
                  {{ link.label }}
                  <small v-if="link.note">{{ link.note }}</small>
                </span>
                <ArrowUpRight class="sf-out" aria-hidden="true" />
              </a>
              <RouterLink v-else class="sf-link focus-ring" :to="link.to">
                <span class="sf-icon" aria-hidden="true"><component :is="link.icon" /></span>
                <span class="sf-text">{{ link.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>
      </div>

      <div class="sf-bottom">
        <AuthorCredit />
        <div class="sf-end">
          <button type="button" class="sf-top focus-ring" @click="toTop">
            {{ m.chrome.footer.backToTop }}
            <ArrowUp class="sf-top-icon" aria-hidden="true" />
          </button>
          <span class="sf-ver site-mono">v{{ VERSION }}</span>
        </div>
      </div>
    </PageContainer>
  </footer>
</template>

<style scoped>
.sf {
  border-top: 1px solid var(--surface-border-color);
  background: color-mix(in oklab, var(--color-surface) 60%, transparent);
  /* The bottom leaves room for the appearance dock and the floating
     back-to-top button, so neither sits on the last row. */
  padding: 4rem 0 6.5rem;
}

.sf-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.5rem 1.5rem;
}

.sf-brand,
.sf-grid > nav:last-child {
  grid-column: 1 / -1;
}

@media (min-width: 48rem) {
  .sf-grid {
    grid-template-columns: minmax(0, 1.5fr) repeat(3, minmax(0, 1fr));
  }

  .sf-brand,
  .sf-grid > nav:last-child {
    grid-column: auto;
  }
}

/* Logo and wordmark share one height: the word's line box is the logo's. */
.sf-mark {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  border-radius: var(--radius-control);
}

.sf-logo {
  width: 2.25rem;
  height: 2.25rem;
  font-size: 1.125rem;
}

.sf-word {
  font-size: 2rem;
  line-height: 2.25rem;
  font-weight: 700;
  letter-spacing: -0.04em;
}

.sf-tagline {
  margin-top: 1rem;
  max-width: 32ch;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--color-ink-soft);
}

.sf-title {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-ink);
}

.sf-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0.875rem 0 0;
  padding: 0;
  list-style: none;
}

.sf-link {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  border-radius: var(--radius-cell);
  font-size: 0.875rem;
  color: var(--color-ink-soft);
  transition: color var(--duration-fast) var(--ease-standard);
}

.sf-icon {
  display: grid;
  width: 1.75rem;
  height: 1.75rem;
  flex: none;
  place-items: center;
  border: 1px solid var(--color-hair);
  border-radius: var(--radius-cell);
  background: var(--color-surface);
  transition:
    color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard);
}

.sf-icon :deep(svg) {
  width: 0.875rem;
  height: 0.875rem;
}

.sf-text {
  display: grid;
  min-width: 0;
  line-height: 1.3;
}

.sf-text small {
  font-size: 0.75rem;
  color: var(--color-ink-soft);
}

.sf-out {
  width: 0.75rem;
  height: 0.75rem;
  flex: none;
  opacity: 0.6;
  transition: transform var(--duration-fast) var(--ease-standard);
}

.sf-link:hover {
  color: var(--color-ink);
}

.sf-link:hover .sf-icon {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.sf-link:hover .sf-out {
  transform: translate(2px, -2px);
  opacity: 1;
}

.sf-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 1.5rem;
  margin-top: 3rem;
  border-top: 1px solid var(--surface-border-color);
  padding-top: 1.5rem;
}

.sf-end {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.sf-top {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: var(--radius-control);
  padding: 0.25rem 0.25rem 0.25rem 0.5rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-ink-soft);
  transition: color var(--duration-fast) var(--ease-standard);
}

.sf-top-icon {
  width: 1.5rem;
  height: 1.5rem;
  padding: 0.3125rem;
  border: 1px solid var(--color-hair);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  transition:
    translate var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.sf-top:hover {
  color: var(--color-ink);
}

.sf-top:hover .sf-top-icon {
  translate: 0 -2px;
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.sf-ver {
  border: 1px solid var(--color-hair);
  border-radius: var(--radius-pill);
  padding: 0.125rem 0.625rem;
  font-size: 0.75rem;
  color: var(--color-ink-soft);
}

/* More room on smaller screens, where the dock and the tab bar stack up. */
@media (max-width: 63.99rem) {
  .sf {
    padding-bottom: calc(6rem + env(safe-area-inset-bottom));
  }
}
@media (max-width: 39.99rem) {
  .sf {
    padding-bottom: calc(6rem + 56px + env(safe-area-inset-bottom));
  }
}
</style>
