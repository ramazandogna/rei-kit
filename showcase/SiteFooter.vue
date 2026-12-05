<script setup lang="ts">
import {
  ArrowUpRight,
  BookOpen,
  Bug,
  Dices,
  Github,
  Languages,
  LayoutGrid,
  Package,
  Palette,
  ScrollText,
  Sparkles,
} from 'lucide-vue-next'
import type { Component } from 'vue'
import { RouterLink } from 'vue-router'

import { MATERIALS, PALETTES, PageContainer, VERSION } from '../src/index'
import { BaseMarquee } from '../src/motion/index'
import AuthorCredit from './AuthorCredit.vue'
import { COMPONENT_COUNT } from './site'

/**
 * The end of the page: where to go next, where the code lives, what is built
 * on it, and who made it.
 *
 * Every number in it is read from the package, like the ones in the hero,
 * so the footer cannot promise a component count the kit does not have. The
 * wordmark runs on the kit's own `BaseMarquee`, which pauses on hover and
 * stands still for a reader who asked for less motion.
 */
interface FooterLink {
  label: string
  to: string
  icon: Component
  /** A second, quieter line: what the place is. */
  note?: string
}

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Docs',
    links: [
      { label: 'Get started', to: '/docs/install', icon: BookOpen },
      { label: 'Theming', to: '/docs/theming', icon: Palette },
      { label: 'Motion', to: '/docs/motion', icon: Sparkles },
      { label: 'Every component', to: '/components', icon: LayoutGrid },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', to: 'https://github.com/ramazandogna/rei-kit', icon: Github },
      { label: 'npm', to: 'https://www.npmjs.com/package/rei-kit', icon: Package },
      {
        label: 'Changelog',
        to: 'https://github.com/ramazandogna/rei-kit/blob/main/CHANGELOG.md',
        icon: ScrollText,
      },
      { label: 'Report an issue', to: 'https://github.com/ramazandogna/rei-kit/issues', icon: Bug },
    ],
  },
  {
    title: 'Built with rei-kit',
    links: [
      {
        label: 'Kakehashi',
        note: 'A Japanese course',
        to: 'https://rakunmedya.com/',
        icon: Languages,
      },
      {
        label: 'Around the Table',
        note: 'A social study game',
        to: 'https://ramazandogna.github.io/around-to-table_study/',
        icon: Dices,
      },
    ],
  },
]

const external = (to: string) => to.startsWith('http')
const MAJOR = VERSION.split('.')[0]
const WORDS = 4
</script>

<template>
  <footer id="credits" class="sf">
    <PageContainer>
      <div class="sf-grid">
        <div class="sf-brand">
          <RouterLink to="/" class="sf-mark focus-ring" aria-label="rei-kit, home">
            <span class="sc-logo sf-logo" aria-hidden="true">零</span>
            <BaseMarquee class="sf-word" :duration="16" gap="1rem" aria-hidden="true">
              <template v-for="n in WORDS" :key="n">
                <span>rei-kit</span>
                <span class="sf-dot" />
              </template>
            </BaseMarquee>
          </RouterLink>
          <p class="sf-tagline">
            One kit, every look. {{ COMPONENT_COUNT }} components, {{ MATERIALS.length }} materials,
            {{ PALETTES.length }} palettes — for Vue 3 and Tailwind CSS 4.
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
        <span class="sf-ver site-mono" :title="`v${VERSION}`">v{{ MAJOR }}</span>
      </div>
    </PageContainer>
  </footer>
</template>

<style scoped>
.sf {
  border-top: 1px solid var(--surface-border-color);
  background: color-mix(in oklab, var(--color-surface) 60%, transparent);
  padding: 4rem 0 2rem;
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
  width: min(16rem, 60vw);
  height: 2.25rem;
  align-items: center;
  font-size: 1.875rem;
  line-height: 2.25rem;
  font-weight: 700;
  letter-spacing: -0.035em;
  color: var(--color-ink);
}

.sf-dot {
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 9999px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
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

.sf-ver {
  border: 1px solid var(--color-hair);
  border-radius: 9999px;
  padding: 0.125rem 0.625rem;
  font-size: 0.75rem;
  color: var(--color-ink-soft);
}

/* Room for the floating Contents button a phone gets, so it never sits on the
   last line of the page. */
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
