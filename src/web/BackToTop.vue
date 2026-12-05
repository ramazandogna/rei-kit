<script setup lang="ts">
import { ArrowUp } from 'lucide-vue-next'
import { onBeforeUnmount, onMounted, ref } from 'vue'

import { afterPaint } from '../utils/after-paint'
import { focusTarget } from '../utils/focus-target'

/**
 * A round "back to top" button that also says how far down the page the
 * reader is: the percentage sits in the middle, and the ring around it
 * fills as the page scrolls. Hover or focus swaps the number for an arrow.
 *
 * ## Where focus goes
 *
 * Scrolling to the top and leaving focus on the button would strand a
 * keyboard at the bottom of the page — the next Tab goes to whatever
 * follows the button, not to the top. So with `for` it moves focus to that
 * element (usually the page's `<main>`) as `SkipLink` does; without it,
 * focus stays where it was and only the view moves.
 *
 * ## When it shows
 *
 * It stays out of the way until the page has scrolled past `threshold`
 * pixels, then fades in. Until then it is `visibility: hidden`, which also
 * takes it out of the tab order, so nobody tabs to a button that is not
 * there.
 *
 * It does not position itself: place it with a class (fixed in a corner,
 * or in a footer). The scroll is smooth unless the reader asked for less
 * motion. On a server it renders at 0%.
 */
const {
  label,
  for: targetId,
  threshold = 240,
} = defineProps<{
  /** What it does, e.g. "Back to top". Already translated. Read as the button's name. */
  label: string
  /** The `id` to move focus to once at the top, usually the page's `<main>`. Without the `#`. */
  for?: string | undefined
  /** Pixels scrolled before it appears. `0` keeps it visible. */
  threshold?: number | undefined
}>()

const percent = ref(0)
const shown = ref(threshold <= 0)

let frame = 0
let cancelFirst: (() => void) | undefined

function measure() {
  frame = 0
  const root = document.documentElement
  const room = root.scrollHeight - window.innerHeight
  const y = window.scrollY
  percent.value = room > 0 ? Math.min(100, Math.max(0, Math.round((y / room) * 100))) : 0
  shown.value = y >= threshold
}

function schedule() {
  if (frame) return
  frame = requestAnimationFrame(measure)
}

onMounted(() => {
  cancelFirst = afterPaint(measure)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
})

onBeforeUnmount(() => {
  cancelFirst?.()
  if (frame) cancelAnimationFrame(frame)
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
})

function toTop() {
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  window.scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' })
  if (!targetId) return
  const target = document.getElementById(targetId)
  if (!target) return
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  // The scroll is already under way; focusing must not jump it.
  if (still) focusTarget(target)
  else target.focus({ preventScroll: true })
}
</script>

<template>
  <button
    type="button"
    class="rk-totop focus-ring"
    :class="{ 'is-shown': shown }"
    :aria-label="label"
    :title="label"
    :style="{ '--rk-totop-progress': percent }"
    @click="toTop"
  >
    <svg class="rk-totop-ring" viewBox="0 0 48 48" aria-hidden="true">
      <!-- A rect rather than a circle, so the ring follows the material's
           corner: round where the button is round, square under brutal. -->
      <rect class="rk-totop-track" x="1.25" y="1.25" width="45.5" height="45.5" pathLength="100" />
      <rect class="rk-totop-fill" x="1.25" y="1.25" width="45.5" height="45.5" pathLength="100" />
    </svg>
    <span class="rk-totop-value tabular-nums" aria-hidden="true">{{ percent }}%</span>
    <ArrowUp class="rk-totop-arrow" aria-hidden="true" />
  </button>
</template>

<style>
.rk-totop {
  position: relative;
  display: inline-grid;
  width: 3rem;
  height: 3rem;
  place-items: center;
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  box-shadow: var(--shadow-control);
  color: var(--color-ink);
  opacity: 0;
  visibility: hidden;
  translate: 0 0.5rem;
  transition:
    opacity var(--duration-fast) var(--ease-standard),
    translate var(--duration-fast) var(--ease-standard),
    visibility var(--duration-fast);
}

.rk-totop.is-shown {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}

.rk-totop-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke-width: 2.5;
}

.rk-totop-ring rect {
  /* Clamped by SVG to half the side: a circle for a pill, square at 0. */
  rx: var(--radius-pill);
}

.rk-totop-track {
  stroke: var(--color-hair);
}

.rk-totop-fill {
  stroke: var(--color-primary);
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: calc(100 - var(--rk-totop-progress, 0));
  transition: stroke-dashoffset 120ms linear;
}

.rk-totop-value,
.rk-totop-arrow {
  grid-area: 1 / 1;
  transition:
    opacity var(--duration-fast) var(--ease-standard),
    scale var(--duration-fast) var(--ease-standard);
}

.rk-totop-value {
  font-size: 0.6875rem;
  font-weight: 600;
}

.rk-totop-arrow {
  width: 1.125rem;
  height: 1.125rem;
  opacity: 0;
  scale: 0.6;
}

.rk-totop:hover .rk-totop-value,
.rk-totop:focus-visible .rk-totop-value {
  opacity: 0;
  scale: 0.6;
}

.rk-totop:hover .rk-totop-arrow,
.rk-totop:focus-visible .rk-totop-arrow {
  opacity: 1;
  scale: 1;
}

/* Per material: glass lets the page through, brutal is square with a hard
   shadow and a heavier ring, soft is raised. */
:where([data-material='glass']) .rk-totop {
  background: color-mix(in oklab, var(--color-surface) 55%, transparent);
  -webkit-backdrop-filter: blur(14px) saturate(1.5);
  backdrop-filter: blur(14px) saturate(1.5);
}

:where([data-material='brutal']) .rk-totop {
  border: 2px solid var(--color-ink);
}

:where([data-material='brutal']) .rk-totop-ring {
  stroke-width: 4;
}

:where([data-material='brutal']) .rk-totop-track {
  stroke: transparent;
}

:where([data-material='brutal']) .rk-totop-fill {
  stroke-linecap: butt;
}

@media (prefers-reduced-motion: reduce) {
  .rk-totop,
  .rk-totop-fill,
  .rk-totop-value,
  .rk-totop-arrow {
    transition: none;
  }
}

@media (forced-colors: active) {
  .rk-totop {
    border: 1px solid ButtonText;
  }

  .rk-totop-fill {
    stroke: Highlight;
  }
}
</style>
