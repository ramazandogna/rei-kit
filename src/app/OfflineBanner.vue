<script setup lang="ts">
import { computed } from 'vue'

import { useOnline } from '../composables/use-online'

/**
 * A floating note that the connection has gone.
 *
 * Floating, not in flow: connectivity flickers in lifts and tunnels, and a
 * banner that reflows the page on every flicker is worse than the outage it is
 * reporting. It sits under the top bar and above the content, so appearing and
 * disappearing costs no layout at all.
 *
 * `role="status"`, not `alert`: losing signal is a condition to know about, not
 * something to interrupt a reader mid-sentence for.
 *
 * Both phone apps had this, identically, down to the 200ms and the half-rem
 * travel.
 */
const { label, offline = undefined } = defineProps<{
  /** The message. Required, because the kit has no language of its own. */
  label: string
  /** Overrides detection when given: `true` shows the banner, `false` hides it. For demos and tests. */
  offline?: boolean | undefined
}>()

const isOnline = useOnline()
const shown = computed(() => (offline === undefined ? !isOnline.value : offline))
</script>

<template>
  <Transition name="rk-offline">
    <p v-if="shown" role="status" class="rk-offline-banner">{{ label }}</p>
  </Transition>
</template>

<style>
.rk-offline-banner {
  position: absolute;
  top: 4.75rem;
  left: 50%;
  z-index: 30;
  width: 100%;
  max-width: 360px;
  transform: translateX(-50%);
  border-radius: var(--radius-pill);
  padding: 0.5rem 1rem;
  text-align: center;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-ink);
  background: color-mix(in srgb, var(--color-warning) 90%, transparent);
  box-shadow: var(--shadow-raised);
  backdrop-filter: blur(4px);
}

.rk-offline-enter-active,
.rk-offline-leave-active {
  transition:
    opacity var(--duration-base) ease,
    transform var(--duration-base) var(--ease-sheet);
}

.rk-offline-enter-from,
.rk-offline-leave-to {
  opacity: 0;
  transform: translate(-50%, -0.5rem);
}

/* The travel is the part that causes trouble; the fade is not. */
@media (prefers-reduced-motion: reduce) {
  .rk-offline-enter-from,
  .rk-offline-leave-to {
    transform: translate(-50%, 0);
  }
}
</style>
