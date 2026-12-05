<script setup lang="ts">
/**
 * Text whose colour moves while the words stay put: a band of the palette's
 * primary and accent sweeps across the letters and back, like light along
 * a polished edge. For a wordmark or one short phrase, not a paragraph.
 *
 * The letters never move, which is the difference from `BaseMarquee`: a
 * reader can read it at any frame. The text is ordinary text in the DOM, so
 * a screen reader, a search engine and a copy all get the words.
 *
 * It holds still while the pointer rests on it, when `paused` is set, and
 * for a reader who asked for less motion — then it is plain text in the
 * ink colour. In forced colours the gradient is dropped for the system's
 * text colour, because a clipped background is invisible there.
 */
const { duration = 3, paused = false } = defineProps<{
  /** Seconds for one sweep across. It sweeps back in the same time. */
  duration?: number | undefined
  /** Holds the colour where it is. */
  paused?: boolean | undefined
}>()

defineSlots<{
  /** The text. Keep it short: a word or a phrase. */
  default: () => unknown
}>()
</script>

<template>
  <span
    class="rk-shimmer"
    :class="{ 'is-paused': paused }"
    :style="{ '--rk-shimmer-duration': `${duration}s` }"
  >
    <slot />
  </span>
</template>

<style>
.rk-shimmer {
  color: var(--color-ink);
}

@supports (background-clip: text) or (-webkit-background-clip: text) {
  .rk-shimmer {
    background-image: linear-gradient(
      100deg,
      var(--color-ink) 0%,
      var(--color-ink) 35%,
      var(--color-primary) 45%,
      var(--color-accent) 55%,
      var(--color-ink) 65%,
      var(--color-ink) 100%
    );
    background-size: 250% 100%;
    background-position: 100% 0;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: rk-shimmer var(--rk-shimmer-duration) ease-in-out infinite alternate;
  }
}

.rk-shimmer.is-paused,
.rk-shimmer:hover {
  animation-play-state: paused;
}

@keyframes rk-shimmer {
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rk-shimmer {
    animation: none;
    background: none;
    color: var(--color-ink);
  }
}

@media (forced-colors: active) {
  .rk-shimmer {
    animation: none;
    background: none;
    color: CanvasText;
  }
}
</style>
