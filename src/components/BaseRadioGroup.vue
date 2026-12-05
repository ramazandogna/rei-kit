<script setup lang="ts">
import { computed, useId } from 'vue'

import { useBoundValue } from '../composables/use-bound-value'

/**
 * A set of radios, and the reason there is no `BaseRadio`.
 *
 * One radio on its own is not a control — it is half of a choice that cannot
 * be unmade, and every real use is a group. So the group is the component.
 *
 * `fieldset` and `legend` rather than a label: a label points at one element,
 * and the thing being named here is the question, not any single answer. Left
 * as a plain label, a screen reader reads the options with no idea what they
 * are options for.
 */
const {
  modelValue = undefined,
  legend,
  options,
  error = '',
  hint = '',
  legendHidden = false,
} = defineProps<{
  /** The chosen option's value, with `v-model`. */
  modelValue?: string | undefined
  legend: string
  options: readonly { value: string; label: string; disabled?: boolean | undefined }[]
  error?: string | undefined
  hint?: string | undefined
  legendHidden?: boolean | undefined
}>()

/* Declared by hand rather than with defineModel: it accepts `undefined` and
   emits only strings, which defineModel cannot type both ways. See
   `use-bound-value.ts`. */
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const model = useBoundValue(
  () => modelValue,
  (value) => emit('update:modelValue', value),
)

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
  <fieldset class="flex flex-col gap-1.5" :aria-describedby="describedBy">
    <legend class="text-ink mb-1.5 text-sm font-medium" :class="legendHidden ? 'sr-only' : ''">
      {{ legend }}
    </legend>

    <label
      v-for="option in options"
      :key="option.value"
      class="flex items-center gap-3"
      :class="option.disabled ? 'opacity-50' : 'cursor-pointer'"
    >
      <input
        v-model="model"
        type="radio"
        :name="id"
        :value="option.value"
        :disabled="option.disabled"
        class="rk-radio focus-visible:outline-primary size-[1.125rem] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
      />
      <span class="text-ink text-sm">{{ option.label }}</span>
    </label>

    <p v-if="error" :id="errorId" class="text-negative text-xs">{{ error }}</p>
    <p v-else-if="hint" :id="hintId" class="text-ink-soft text-xs">{{ hint }}</p>
  </fieldset>
</template>

<style scoped>
/* Drawn rather than tinted, the same family as BaseCheckbox: the browser's
   radio ignores the material and differs from one platform to the next. */
.rk-radio {
  appearance: none;
  display: inline-grid;
  place-content: center;
  border: 1.5px solid var(--color-ink-soft);
  border-radius: 9999px;
  background: var(--color-surface);
  transition: border-color var(--duration-fast) var(--ease-standard);
}

.rk-radio:hover:not(:disabled) {
  border-color: var(--color-primary);
}

.rk-radio:checked {
  border-color: var(--color-primary);
  background: var(--color-primary);
}

.rk-radio::after {
  content: '';
  grid-area: 1 / 1;
  width: 0.4375rem;
  height: 0.4375rem;
  border-radius: 9999px;
  background: var(--color-on-primary);
  transform: scale(0);
  transition: transform var(--duration-fast) var(--ease-standard);
}

.rk-radio:checked::after {
  transform: scale(1);
}

/* Forced colours drop backgrounds, so a filled ring would read as empty. */
@media (forced-colors: active) {
  .rk-radio:checked {
    border-color: Highlight;
    background: Highlight;
  }

  .rk-radio::after {
    background: HighlightText;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rk-radio,
  .rk-radio::after {
    transition: none;
  }
}
</style>
