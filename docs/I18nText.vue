<script setup lang="ts">
import { computed, useSlots } from 'vue'

/**
 * A translated sentence with markup inside it: `{name}` in the text is
 * replaced by the slot of that name, so a translation can move the code or
 * the link to wherever its grammar puts it. No `v-html`: the words are text,
 * and the markup comes from the template.
 *
 *   <I18nText :text="m.home.lead"><template #attr><code>data-material</code></template></I18nText>
 */
const { text } = defineProps<{ text: string }>()
const slots = useSlots()

const parts = computed(() =>
  text.split(/(\{\w+\})/).map((piece) => {
    const name = /^\{(\w+)\}$/.exec(piece)?.[1]
    return name && slots[name] ? { slot: name } : { text: piece }
  }),
)
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <slot v-if="'slot' in part" :name="part.slot!" />
    <template v-else>{{ part.text }}</template>
  </template>
</template>
