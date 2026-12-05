<script setup lang="ts">
import BaseButton from './BaseButton.vue'
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'

import { useVisualViewport } from '../composables/use-visual-viewport'
import { inertOutside } from '../utils/inert'
import { ensureSheetRoot } from '../utils/sheet-root'

const open = defineModel<boolean>({ default: false })
const {
  title,
  subtitle = '',
  closeLabel = 'Close',
} = defineProps<{
  title: string
  subtitle?: string | undefined
  /**
   * Accessible name for the close button.
   *
   * A prop rather than a translation: a component that calls t() forces every
   * consumer onto one i18n setup, and this is the package's only visible string.
   */
  closeLabel?: string | undefined
}>()

/* Resolved in setup, before the first render, so the Teleport always has a
   target to find. */
const sheetRoot = ensureSheetRoot()

const viewport = useVisualViewport()

/**
 * Pins the sheet to the area the keyboard has left visible.
 *
 * Only needed where the layout viewport does not shrink on its own — iOS. On
 * Android the numbers already agree, so this is a no-op there rather than a
 * second, competing adjustment.
 */
const viewportStyle = computed(() =>
  viewport.value
    ? { height: `${viewport.value.height}px`, top: `${viewport.value.offsetTop}px` }
    : undefined,
)

const panel = ref<HTMLElement | null>(null)
let lastFocused: HTMLElement | null = null

function close() {
  open.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

/* The whole page but the sheet root goes inert while this is open. Held per
   sheet, so the unmount below can only release what this sheet took. */
let releaseInert: (() => void) | null = null

/* `immediate`, because a sheet can be mounted already open; without it that
   one never held the page or took focus. */
let turn = 0
watch(
  open,
  async (isOpen) => {
    if (typeof document === 'undefined') return
    const mine = ++turn
    if (isOpen) {
      setBackgroundInert(true)
      lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
      window.addEventListener('keydown', onKeydown)
      await nextTick()
      if (mine === turn) panel.value?.focus()
    } else {
      window.removeEventListener('keydown', onKeydown)
      // Released before focus is handed back: an inert element cannot take
      // focus, so the other order quietly dropped it on the body.
      setBackgroundInert(false)
      lastFocused?.focus()
      lastFocused = null
    }
  },
  { immediate: true },
)

function setBackgroundInert(isInert: boolean) {
  releaseInert?.()
  releaseInert = null

  const root = isInert ? document.querySelector(sheetRoot) : null
  if (root) releaseInert = inertOutside(root)
}

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  // Unmounting while open would otherwise leave the whole app inert forever.
  setBackgroundInert(false)
})
</script>

<template>
  <Teleport :to="sheetRoot">
    <Transition name="sheet">
      <div
        v-if="open"
        class="bg-ink/45 fixed inset-x-0 top-0 bottom-0 z-50 flex items-center justify-center backdrop-blur-[2px]"
        :style="viewportStyle"
        @click.self="close"
      >
        <div
          class="shell-frame md:rounded-shell relative flex max-h-full flex-col justify-end overflow-hidden"
        >
          <div class="absolute inset-0" @click="close" />

          <!-- Header and footer stay put; only the slot scrolls. Sized in dvh so
               the on-screen keyboard shrinks the sheet instead of pushing its
               content out of reach. -->
          <section
            ref="panel"
            role="dialog"
            aria-modal="true"
            :aria-label="title"
            tabindex="-1"
            class="sheet-panel surface-overlay relative flex max-h-[94%] min-h-[56dvh] flex-col rounded-t-[calc(var(--radius-shell)-2px)] outline-none"
          >
            <div class="flex shrink-0 justify-center pt-3" aria-hidden="true">
              <span class="bg-hair rounded-pill h-1.5 w-10" />
            </div>

            <header class="flex shrink-0 items-start gap-3 px-6 pt-4 pb-5">
              <div class="min-w-0 flex-1">
                <h2 class="text-ink text-xl leading-tight font-semibold">{{ title }}</h2>
                <p v-if="subtitle" class="text-ink-soft mt-1 text-sm leading-snug">
                  {{ subtitle }}
                </p>
              </div>

              <!-- `unstyled`, so the sheet keeps the exact button it had. What it
                   gains is the focus ring it never had: this was a raw
                   `<button>` with no `focus-visible` rule, so closing a sheet
                   from the keyboard was invisible. -->
              <BaseButton
                variant="unstyled"
                class="text-ink-soft hover:bg-muted hover:text-ink rounded-pill -mt-1 flex size-10 shrink-0 items-center justify-center transition-colors active:scale-90"
                :aria-label="closeLabel"
                @click="close"
              >
                <X class="size-5" />
              </BaseButton>
            </header>

            <div
              class="min-h-0 flex-1 overflow-y-auto px-6 pb-[calc(2rem+env(safe-area-inset-bottom,0px))]"
            >
              <slot />
            </div>
          </section>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.sheet-enter-active,
.sheet-leave-active {
  transition: opacity var(--duration-base) ease;
}
.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}

/* The panel travels further than the scrim fades, which is what makes the
   sheet read as rising rather than appearing. */
.sheet-enter-active .sheet-panel,
.sheet-leave-active .sheet-panel {
  transition: transform var(--duration-slow) var(--ease-sheet);
}
.sheet-enter-from .sheet-panel,
.sheet-leave-to .sheet-panel {
  transform: translateY(6%);
}

@media (prefers-reduced-motion: reduce) {
  .sheet-enter-from .sheet-panel,
  .sheet-leave-to .sheet-panel {
    transform: none;
  }
}
</style>
