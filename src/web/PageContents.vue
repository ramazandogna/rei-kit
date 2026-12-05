<script setup lang="ts">
import { List, X } from 'lucide-vue-next'
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'

import { afterPaint } from '../utils/after-paint'

/** One entry in the contents: a section on the page, by the `id` of its element. */
export interface ContentsItem {
  /** The `id` of the section (or its heading) on the page. Without the `#`. */
  id: string
  /** What the entry says. Already translated. */
  label: string
  /** `2` for a sub-section, drawn shorter and indented. Default `1`. */
  level?: 1 | 2 | undefined
}

/**
 * The contents of a long page, out of the way: a column of short lines —
 * long for a section, short for a sub-section, the current one longer and
 * in the primary colour — that opens into a titled list on hover or focus.
 *
 * ## Which entry is current
 *
 * The deepest section under a reading line `offset` of the way down the
 * viewport. At the very bottom of the page the last sections are often too
 * short to ever reach that line, so there the last one whose heading is on
 * screen wins instead — otherwise the final entry could never light up.
 *
 * ## Jumping
 *
 * A click scrolls smoothly to the section (instantly for a reader who asked
 * for less motion) and moves focus there, so a keyboard continues from the
 * section it chose rather than from the contents. The chosen entry stays
 * lit while the scroll travels past the others, until the reader scrolls
 * on their own.
 *
 * ## Two shapes
 *
 * `mode="rail"` (the default) is the column of lines; the list covers the
 * lines it came from and opens toward `opens` — `end`, the reading
 * direction, for a sidebar; `start` for a rail in the left gutter, so the
 * list grows into the gutter and never over the page. Where the gutter is
 * too narrow for the list, use `mode="button"`: the same list opens from a
 * small button instead, upward, and closes on Escape, a click outside or a
 * jump.
 *
 * ## Materials
 *
 * Each material dresses it its own way: glass lets the page show through
 * the list and gives the current line a soft glow; brutal draws square,
 * heavier lines and marks the current entry with an ink border and a hard
 * shadow; soft raises the current entry like a pressed key; quiet is the
 * plain wash. The list itself is a `surface`, so it is whatever a card is.
 *
 * ## Fitting it in
 *
 * `--rk-contents-width` sets the open list's width (15.5rem by default), so
 * a narrow gutter can hold it without the list reaching over the page.
 * It does not position itself: put it in a sidebar, or fix it in the
 * page's gutter with a class. Inside a `position: sticky` parent it follows
 * the reader down the page.
 */
const {
  items,
  label,
  offset = 0.35,
  mode = 'rail',
  opens = 'end',
} = defineProps<{
  /** The sections, in page order. */
  items: readonly ContentsItem[]
  /** The list's title and the navigation's name, e.g. "On this page". Already translated. */
  label: string
  /** Where the reading line sits, as a fraction of the viewport height from the top. */
  offset?: number | undefined
  /** `rail`: lines that open on hover or focus. `button`: a button that opens the list, for narrow gutters. */
  mode?: 'rail' | 'button' | undefined
  /** Which way the rail's list opens: toward the reading direction (`end`) or against it (`start`). */
  opens?: 'start' | 'end' | undefined
}>()

const emit = defineEmits<{
  /** The current entry changed, by scrolling or by a click. */
  change: [id: string]
}>()

const active = ref(items[0]?.id ?? '')
const open = ref(false)
const root = ref<HTMLElement | null>(null)
const listId = useId()

function onOutside(event: PointerEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false
}
function onEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}
watch(open, (value) => {
  if (typeof window === 'undefined') return
  if (value) {
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('keydown', onEscape)
  } else {
    document.removeEventListener('pointerdown', onOutside)
    document.removeEventListener('keydown', onEscape)
  }
})
const parentOf = computed(() => {
  const parents = new Map<string, string>()
  let last = ''
  for (const item of items) {
    if ((item.level ?? 1) === 1) last = item.id
    else if (last) parents.set(item.id, last)
  }
  return parents
})
const activeParent = computed(() => parentOf.value.get(active.value))

let frame = 0
let cancelFirst: (() => void) | undefined
let locked = false
let arming: ReturnType<typeof setTimeout> | undefined
const USER_INPUT = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const

function pick(): string {
  const first = items[0]?.id ?? ''
  const root = document.documentElement
  if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) {
    let last = first
    for (const item of items) {
      const top = document.getElementById(item.id)?.getBoundingClientRect().top
      if ((item.level ?? 1) === 1 && top !== undefined && top < window.innerHeight * 0.85) {
        last = item.id
      }
    }
    return last
  }
  const line = window.innerHeight * offset
  let passed = first
  let containing: string | null = null
  for (const item of items) {
    const rect = document.getElementById(item.id)?.getBoundingClientRect()
    if (!rect || rect.top > line) continue
    passed = item.id
    if (rect.bottom > line) containing = item.id
  }
  return containing ?? passed
}

function measure() {
  frame = 0
  if (locked || items.length === 0) return
  const next = pick()
  if (next !== active.value) {
    active.value = next
    emit('change', next)
  }
}

function schedule() {
  if (frame) return
  frame = requestAnimationFrame(measure)
}

function release() {
  locked = false
  for (const type of USER_INPUT) window.removeEventListener(type, release)
}

function jump(event: MouseEvent, id: string) {
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  open.value = false
  if (id !== active.value) {
    active.value = id
    emit('change', id)
  }
  locked = true
  // Registered after this click has finished, so the click itself does not release it.
  clearTimeout(arming)
  arming = setTimeout(() => {
    for (const type of USER_INPUT) window.addEventListener(type, release, { passive: true })
  })
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' })
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
}

onMounted(() => {
  cancelFirst = afterPaint(measure)
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
})

onBeforeUnmount(() => {
  cancelFirst?.()
  if (frame) cancelAnimationFrame(frame)
  // Removed here, not through `open`: the watcher is already stopped by now,
  // so closing would leave both listeners on the document for good.
  open.value = false
  document.removeEventListener('pointerdown', onOutside)
  document.removeEventListener('keydown', onEscape)
  // A jump moments before the unmount would otherwise arm its listeners after it.
  clearTimeout(arming)
  release()
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
})

watch(
  () => items.map((item) => item.id).join(' '),
  () => {
    if (!items.some((item) => item.id === active.value)) active.value = items[0]?.id ?? ''
    if (typeof window !== 'undefined') schedule()
  },
)

const state = (id: string) => ({
  'is-active': id === active.value,
  'is-parent': id === activeParent.value,
})
</script>

<template>
  <nav
    ref="root"
    class="rk-contents"
    :class="[`is-${mode}`, `opens-${opens}`, { 'is-open': open }]"
    :aria-label="label"
  >
    <button
      v-if="mode === 'button'"
      type="button"
      class="rk-contents-toggle focus-ring"
      :aria-expanded="open"
      :aria-controls="listId"
      @click="open = !open"
    >
      <component :is="open ? X : List" class="rk-contents-toggle-icon" aria-hidden="true" />
      {{ label }}
    </button>
    <div v-else class="rk-contents-rail" aria-hidden="true">
      <span
        v-for="item in items"
        :key="item.id"
        class="rk-contents-tick"
        :class="[`is-l${item.level ?? 1}`, state(item.id)]"
      />
    </div>

    <div :id="listId" class="rk-contents-card surface">
      <p class="rk-contents-title">{{ label }}</p>
      <ul>
        <li v-for="item in items" :key="item.id">
          <a
            :href="`#${item.id}`"
            class="rk-contents-item focus-ring"
            :class="[`is-l${item.level ?? 1}`, state(item.id)]"
            :aria-current="item.id === active ? 'location' : undefined"
            @click="jump($event, item.id)"
          >
            {{ item.label }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style>
.rk-contents {
  position: relative;
  width: max-content;
}

.rk-contents-rail {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.625rem 0.125rem;
  transition: opacity var(--duration-fast) var(--ease-standard);
}

.rk-contents-tick {
  height: 2px;
  border-radius: min(2px, var(--radius-cell));
  /* Softer ink rather than the hairline: a hairline all but disappears on a
     glass or tinted canvas, and these lines are the whole control at rest. */
  background: color-mix(in oklab, var(--color-ink-soft) 45%, transparent);
  transition:
    width var(--duration-base) var(--ease-standard),
    background-color var(--duration-base) var(--ease-standard);
}

.rk-contents-tick.is-l1 {
  width: 1.25rem;
}

.rk-contents-tick.is-l2 {
  width: 0.75rem;
  margin-inline-start: 0.5rem;
}

.rk-contents-tick.is-parent {
  background: color-mix(in oklab, var(--color-primary) 55%, transparent);
}

.rk-contents-tick.is-active {
  width: 1.75rem;
  background: var(--color-primary);
}

.rk-contents-tick.is-l2.is-active {
  width: 1.125rem;
}

/* The list covers the lines it came from and opens in the reading direction. */
.rk-contents-card {
  position: absolute;
  z-index: 30;
  inset-block-start: -0.875rem;
  inset-inline-start: -0.625rem;
  width: var(--rk-contents-width, 15.5rem);
  max-height: min(72vh, 35rem);
  overflow-y: auto;
  padding: 0.875rem 0.5rem 0.625rem;
  border-radius: var(--radius-card);
  opacity: 0;
  visibility: hidden;
  translate: -0.375rem 0;
  transition:
    opacity var(--duration-fast) var(--ease-standard),
    translate var(--duration-fast) var(--ease-standard),
    visibility var(--duration-fast);
}

.rk-contents.opens-start .rk-contents-rail {
  align-items: flex-end;
}

.rk-contents.opens-start .rk-contents-tick.is-l2 {
  margin-inline: 0 0.5rem;
}

.rk-contents.opens-start .rk-contents-card {
  inset-inline-start: auto;
  inset-inline-end: -0.625rem;
  translate: 0.375rem 0;
}

.rk-contents.is-rail:hover .rk-contents-card,
.rk-contents.is-rail:focus-within .rk-contents-card,
.rk-contents.is-button.is-open .rk-contents-card {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}

.rk-contents:hover .rk-contents-rail,
.rk-contents:focus-within .rk-contents-rail {
  opacity: 0;
}

/* The button shape: a small pill, and the list above it. */
.rk-contents-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.875rem;
  border: var(--control-border-width, 1px) solid var(--surface-border-color);
  border-radius: var(--radius-pill);
  background: var(--color-surface);
  box-shadow: var(--shadow-control);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-ink);
}

.rk-contents-toggle-icon {
  width: 1rem;
  height: 1rem;
}

.rk-contents.is-button .rk-contents-card {
  inset-block-start: auto;
  inset-block-end: calc(100% + 0.5rem);
  inset-inline-start: 0;
  inset-inline-end: auto;
  translate: 0 0.375rem;
}

.rk-contents-title {
  margin: 0;
  padding: 0 0.625rem 0.5rem;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-ink-soft);
}

.rk-contents-card ul {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.rk-contents-item {
  display: block;
  overflow: hidden;
  padding: 0.375rem 0.625rem;
  border-radius: var(--radius-cell);
  font-size: 0.8125rem;
  line-height: 1.35;
  color: var(--color-ink-soft);
  text-decoration: none;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.rk-contents-item.is-l2 {
  padding-inline-start: 1.5rem;
  font-size: 0.75rem;
}

.rk-contents-item:hover {
  color: var(--color-ink);
  background: color-mix(in oklab, var(--color-primary) 7%, transparent);
}

.rk-contents-item.is-parent {
  color: var(--color-ink);
}

/* The current entry: a deeper wash and bold ink. Ink rather than the
   primary, because a role written on a wash of itself loses contrast in
   several palettes. */
.rk-contents-item.is-active {
  color: var(--color-ink);
  font-weight: 700;
  background: color-mix(in oklab, var(--color-primary) 18%, transparent);
}

/* Per material. */
:where([data-material='glass']) .rk-contents-tick.is-active {
  box-shadow: 0 0 8px color-mix(in oklab, var(--color-primary) 55%, transparent);
}

:where([data-material='glass']) .rk-contents-item.is-active {
  background: color-mix(
    in oklab,
    var(--color-primary) 16%,
    color-mix(in oklab, white 30%, transparent)
  );
  box-shadow: inset 0 1px 0 color-mix(in oklab, white 45%, transparent);
}

:where([data-material='brutal']) .rk-contents-tick {
  height: 3px;
}

:where([data-material='brutal']) .rk-contents-tick.is-active {
  background: var(--color-ink);
}

:where([data-material='brutal']) .rk-contents-item.is-active {
  background: color-mix(in oklab, var(--color-primary) 22%, var(--color-surface));
  outline: 2px solid var(--color-ink);
  outline-offset: -2px;
  box-shadow: 3px 3px 0 var(--color-ink);
}

:where([data-material='soft']) .rk-contents-tick {
  height: 3px;
  border-radius: 3px;
}

:where([data-material='soft']) .rk-contents-item.is-active {
  background: var(--color-surface);
  box-shadow: var(--shadow-control);
}

@media (prefers-reduced-motion: reduce) {
  .rk-contents-rail,
  .rk-contents-tick,
  .rk-contents-card,
  .rk-contents-item {
    transition: none;
  }
}

@media (forced-colors: active) {
  .rk-contents-tick {
    background: CanvasText;
  }

  .rk-contents-tick.is-active {
    background: Highlight;
  }
}
</style>
