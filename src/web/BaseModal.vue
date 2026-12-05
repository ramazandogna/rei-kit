<script setup lang="ts">
import { ref } from 'vue'

import { useDialogShell } from '../composables/use-dialog-shell'

/**
 * A dialog that arrives from nowhere.
 *
 * Not `BaseSheet` with different padding. A sheet slides up from the bottom
 * edge, is dismissed by dragging it back down, and belongs to a thumb; a modal
 * appears in the middle of what you were reading and is dismissed by leaving
 * it. They are two answers to two questions and merging them would give a
 * component that is wrong on a phone and wrong on a desktop.
 *
 * ## The parts that are easy to get wrong
 *
 * This is why it exists rather than being written per dialog, which is what the
 * one wide consumer was doing in two places. None of the following is visible
 * on screen when it is missing:
 *
 * - **Focus moves in and comes back.** Opening without moving focus leaves a
 *   keyboard user behind the dialog, operating a page they cannot see. Closing
 *   without restoring it drops them at the top of the document.
 * - **Tab does not leave.** A dialog you can Tab out of is a dialog that is
 *   modal only to somebody using a mouse.
 * - **Escape closes.** Every dialog in every application does this.
 * - **The page underneath does not scroll.** Otherwise dismissing the dialog
 *   returns you somewhere else.
 * - **The backdrop closes it, the panel does not.** A click that starts inside
 *   the panel and ends on the backdrop is not a click on the backdrop, which is
 *   why this listens for a press on the backdrop itself rather than any click
 *   that reaches it.
 */
const {
  title,
  closeLabel,
  tone = 'default',
  dismissible = true,
} = defineProps<{
  /** Names the dialog for assistive tech. Required; an unnamed dialog is a box. */
  title: string
  /** Accessible name for the close button. */
  closeLabel: string
  /**
   * `alert` marks it as a decision that interrupts — `role="alertdialog"`,
   * which a screen reader announces immediately rather than on arrival.
   */
  tone?: 'default' | 'alert' | undefined
  /**
   * Whether Escape and the backdrop close it.
   *
   * Off for a dialog that must be answered — but never off as a way of forcing
   * a reader to a decision they have not been given the information for.
   */
  dismissible?: boolean | undefined
}>()

const open = defineModel<boolean>({ default: false })

defineSlots<{
  /** The body. */
  default: () => unknown
  /** Buttons, at the foot. */
  actions?: () => unknown
}>()

const panel = ref<HTMLElement | null>(null)

/*
 * Trapping Tab, stopping Escape, making the page behind inert and handing
 * focus back are the same job in every modal surface, and each step has an
 * order that matters. It lives in `useDialogShell` so the drawer does not
 * carry a second copy to keep correct.
 */
const { onKeydown } = useDialogShell(open, panel, {
  dismissible: () => dismissible,
  onClose: () => (open.value = false),
})
</script>

<template>
  <Teleport to="body">
    <Transition name="rk-modal">
      <div
        v-if="open"
        class="rk-modal-scrim"
        @keydown="onKeydown"
        @mousedown.self="dismissible && (open = false)"
      >
        <div
          ref="panel"
          class="rk-modal-panel surface-overlay"
          :role="tone === 'alert' ? 'alertdialog' : 'dialog'"
          aria-modal="true"
          :aria-label="title"
          tabindex="-1"
        >
          <div class="rk-modal-head">
            <h2 class="rk-modal-title">{{ title }}</h2>

            <button
              v-if="dismissible"
              type="button"
              class="rk-modal-close"
              :aria-label="closeLabel"
              @click="open = false"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6 6 18M6 6l12 12" stroke-linecap="round" />
              </svg>
            </button>
          </div>

          <div class="rk-modal-body"><slot /></div>

          <div v-if="$slots.actions" class="rk-modal-actions"><slot name="actions" /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.rk-modal-scrim {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: color-mix(in srgb, var(--color-ink) 70%, transparent);
  backdrop-filter: blur(4px);
}

.rk-modal-panel {
  width: 100%;
  max-width: 28rem;
  max-height: 85vh;
  overflow-y: auto;
  border-radius: var(--radius-card);
  padding: 1.5rem;
}

.rk-modal-panel:focus {
  outline: none;
}

.rk-modal-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.rk-modal-title {
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--color-ink);
}

.rk-modal-close {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  border-radius: var(--radius-pill);
  color: var(--color-ink-soft);
  transition: background-color var(--duration-fast);
}

.rk-modal-close:hover {
  background: var(--color-muted);
}

.rk-modal-close:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.rk-modal-close svg {
  width: 1rem;
  height: 1rem;
}

.rk-modal-body {
  margin-top: 0.75rem;
  color: var(--color-ink-soft);
  font-size: 0.875rem;
  line-height: 1.625;
}

.rk-modal-actions {
  margin-top: 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
}

.rk-modal-enter-active,
.rk-modal-leave-active {
  transition: opacity var(--duration-base) ease;
}

.rk-modal-enter-active .rk-modal-panel,
.rk-modal-leave-active .rk-modal-panel {
  transition:
    transform var(--duration-base) var(--ease-sheet),
    opacity var(--duration-base) ease;
}

.rk-modal-enter-from,
.rk-modal-leave-to {
  opacity: 0;
}

/* From nowhere, not from an edge: a scale is what separates this from a sheet. */
.rk-modal-enter-from .rk-modal-panel,
.rk-modal-leave-to .rk-modal-panel {
  transform: scale(0.96);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .rk-modal-enter-active .rk-modal-panel,
  .rk-modal-leave-active .rk-modal-panel {
    transition: opacity var(--duration-base) ease;
    transform: none;
  }

  .rk-modal-enter-from .rk-modal-panel,
  .rk-modal-leave-to .rk-modal-panel {
    transform: none;
  }
}
</style>
