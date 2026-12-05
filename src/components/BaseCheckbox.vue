<script setup lang="ts">
import { computed, useId } from 'vue'

/**
 * A single checkbox, with its label beside it.
 *
 * Deliberately not built on `FormField`. That component stacks a label above
 * its control, which is right for every field where the control is a box you
 * type into and wrong here: a checkbox is read as one sentence with a mark in
 * front of it, and putting the words above the box breaks the association a
 * sighted reader makes before they get to the accessible name.
 *
 * The whole row is the label, so the words are part of the hit target. On a
 * phone that is the difference between a control and a coin toss.
 */
const {
  label,
  error = '',
  hint = '',
  disabled = false,
  size = 'md',
  indeterminate = false,
  labelHidden = false,
} = defineProps<{
  label: string
  error?: string | undefined
  hint?: string | undefined
  disabled?: boolean | undefined
  /**
   * `md` is a setting: a line the reader came here to change, in ink.
   * `sm` is an aside — "remember me" under a sign-in form, "show the ones I
   * have learned" above a list — quieter and tighter.
   *
   * The two are not a guess. Of the five hand-written checkboxes across the
   * three consuming apps, four were the aside and one was the setting, and
   * they differed in exactly these two ways.
   */
  size?: 'sm' | 'md' | undefined
  /**
   * Neither checked nor unchecked: some of what this box stands for is.
   *
   * It is a DOM property and not an attribute, so it cannot be written in
   * markup and there is no `indeterminate=""` to set — which is why a
   * "select all" box on top of a list is the one checkbox every app ends up
   * writing by hand. The kit's own `DataTable` did, for exactly this
   * reason.
   *
   * It is presentation only: the value underneath is still `true` or
   * `false`, and pressing the box resolves it.
   */
  indeterminate?: boolean | undefined
  /**
   * Hides the words but keeps them as the accessible name. For a box in a
   * table header or a list row whose surroundings already say what it is —
   * dropping the label would leave the control named nothing at all.
   */
  labelHidden?: boolean | undefined
}>()

const model = defineModel<boolean>({ default: false })

const id = useId()
const errorId = `${id}-error`
const hintId = `${id}-hint`

const describedBy = computed(() => {
  if (error) return errorId
  if (hint) return hintId
  return undefined
})
</script>

<template>
  <div class="flex flex-col gap-0.5">
    <label
      :for="id"
      class="flex items-center"
      :class="[
        labelHidden ? '' : size === 'sm' ? 'gap-2' : 'gap-3',
        disabled ? 'opacity-50' : 'cursor-pointer',
      ]"
    >
      <input
        :id="id"
        v-model="model"
        type="checkbox"
        :disabled="disabled"
        :indeterminate="indeterminate"
        :aria-invalid="Boolean(error)"
        :aria-describedby="describedBy"
        class="rk-check focus-visible:outline-primary size-[1.125rem] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
      />
      <span
        class="text-sm"
        :class="[labelHidden ? 'sr-only' : '', size === 'sm' ? 'text-ink-soft' : 'text-ink']"
      >
        {{ label }}
      </span>
    </label>

    <p
      v-if="error"
      :id="errorId"
      class="text-negative text-xs"
      :class="labelHidden ? '' : size === 'sm' ? 'ps-[1.625rem]' : 'ps-[1.875rem]'"
    >
      {{ error }}
    </p>
    <p
      v-else-if="hint"
      :id="hintId"
      class="text-ink-soft text-xs"
      :class="labelHidden ? '' : size === 'sm' ? 'ps-[1.625rem]' : 'ps-[1.875rem]'"
    >
      {{ hint }}
    </p>
  </div>
</template>

<style scoped>
.rk-check {
  appearance: none;
  display: inline-grid;
  place-content: center;
  border: 1.5px solid var(--color-ink-soft);
  border-radius: var(--radius-cell);
  background: var(--color-surface);
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard);
}

.rk-check:hover:not(:disabled) {
  border-color: var(--color-primary);
}

.rk-check:checked,
.rk-check:indeterminate {
  border-color: var(--color-primary);
  background: var(--color-primary);
}

.rk-check::after {
  content: '';
  grid-area: 1 / 1;
  width: 0.3rem;
  height: 0.6rem;
  margin-top: -0.1rem;
  border: solid var(--color-on-primary);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) scale(0);
  transition: transform var(--duration-fast) var(--ease-standard);
}

.rk-check:checked::after {
  transform: rotate(45deg) scale(1);
}

.rk-check:indeterminate::after {
  width: 0.55rem;
  height: 0;
  margin-top: 0;
  border-width: 0 0 2px;
  transform: scale(1);
}

/* Forced colours drop backgrounds, so a filled box would read as empty. */
@media (forced-colors: active) {
  .rk-check:checked,
  .rk-check:indeterminate {
    border-color: Highlight;
    background: Highlight;
  }

  .rk-check::after {
    border-color: HighlightText;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rk-check,
  .rk-check::after {
    transition: none;
  }
}
</style>
