<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { RouterLink } from 'vue-router'

import {
  CopyButton,
  MATERIALS,
  PALETTES,
  applyPalette,
  useMaterial,
  usePalette,
} from '../src/index'
import { HeroBackdrop } from '../src/motion/index'
import { m } from './i18n'
import { COMPONENT_COUNT } from './site'
import { SIZE, kb } from './sizes'
import PrismCard, { prismAmount } from './PrismCard.vue'
import { reduceMotion, seam } from './seam'
import './prism.css'

/**
 * "Change one attribute." The Prism: one card cut into four strips, each in a
 * different material. Opens blurred behind a mosaic, clears, then tours.
 * Pure show: the seams move on their own and nothing on the stage is a control, so the
 * look is changed from the header and the dock, never by a stray tap here. Each strip carries
 * a fixed label that the curtain covers and reveals.
 */
const material = useMaterial()
const palette = usePalette()

/* Only a reader who asked for less motion gets the still frame (all four
   materials in equal parts) and starts the tour themselves. Everyone else,
   phones included, gets the intro below and then the tour: a still frame of
   four slices read as a broken layout, the moving one reads as the point. */
const still = reduceMotion()
/* The intro replaces the CSS first run, so the tour always starts from rest. */
const rest = ref(true)

/* The intro, once the loader has gone: the stage arrives blurred behind a
   mosaic of frosted tiles, the blur clears while the tiles drop away in a
   scattered order, and only then does the tour begin — so nobody opens the
   page to a large thing already moving. */
const MOSAIC_COLS = 6
const MOSAIC_ROWS = 5
const tiles = Array.from({ length: MOSAIC_COLS * MOSAIC_ROWS }, (_, i) => ({
  i,
  // A fixed scatter (not random), so server and client render the same.
  delay: 200 + ((i * 7) % (MOSAIC_COLS * MOSAIC_ROWS)) * 40,
}))
const intro = ref<'off' | 'veiled' | 'clearing'>(still ? 'off' : 'veiled')
/* A beat veiled, then about two seconds clearing, then the tour. */
const VEIL_MS = 350
const INTRO_MS = 2900
let introStart: ReturnType<typeof setTimeout> | undefined

const stage = useTemplateRef<HTMLElement>('stage')
const hero = useTemplateRef<HTMLElement>('hero')
const bands = useTemplateRef<HTMLElement>('bands')
const pos = ref([25, 50, 75])
const vertical = ref(false)

function syncOrientation() {
  vertical.value = typeof matchMedia === 'function' && matchMedia('(max-width: 39.99rem)').matches
}
syncOrientation()
/* Registered in onMounted and removed on unmount: added at setup, every
   visit to `/` left one more listener on the media query list. */
const narrow = typeof matchMedia === 'function' ? matchMedia('(max-width: 39.99rem)') : undefined

function paint() {
  const el = stage.value
  if (!el) return
  pos.value.forEach((p, i) => el.style.setProperty(`--s${i + 1}`, `${p}%`))
  layoutBands()
}

/* The four materials are also four full-height diagonal bands behind the
   card. Each band edge is the continuation of a card seam: same slant, so the
   card reads as a window onto the bands. The edge x-positions are measured,
   not guessed, which is why they are written in pixels. */
const SLANT = 0.22
function layoutBands() {
  const el = stage.value
  const b = bands.value
  const h = hero.value
  if (!el || !b || !h) return
  if (vertical.value) {
    ;['bt', 'bb'].forEach((k) => [1, 2, 3].forEach((n) => b.style.removeProperty(`--${k}${n}`)))
    el.style.removeProperty('--skc')
    return
  }
  const sr = el.getBoundingClientRect()
  const br = b.getBoundingClientRect()
  const yc = sr.top - br.top + sr.height / 2
  const H = br.height
  el.style.setProperty('--skc', `${(SLANT * sr.height) / 2}px`)
  pos.value.forEach((p, i) => {
    const cx = sr.left - br.left + (p / 100) * sr.width
    b.style.setProperty(`--bt${i + 1}`, `${cx + SLANT * yc}px`)
    b.style.setProperty(`--bb${i + 1}`, `${cx - SLANT * (H - yc)}px`)
  })
}
let layoutObserver: ResizeObserver | undefined

/* The tour: once the intro has played, the seams glide on their own so each
   material takes the stage in turn — no dragging needed, which is what a
   phone needs, since a vertical drag there is the page scrolling. It has a
   pause button (WCAG 2.2.2), stops for good the moment the reader takes a
   seam, and never starts under reduced motion. */
const TOUR = [
  [58, 72, 86],
  [14, 72, 86],
  [14, 28, 86],
  [14, 28, 42],
  [25, 50, 75],
]
const playing = ref(false)
let tourStep = 0
let tourTimer: ReturnType<typeof setInterval> | undefined
let tourStart: ReturnType<typeof setTimeout> | undefined
/* Off screen, the tour would keep repainting four clipped layers nobody sees. */
let onScreen = true
let seen: IntersectionObserver | undefined
function tourTick() {
  if (!onScreen || (typeof document !== 'undefined' && document.hidden)) return
  const el = stage.value
  if (!el) return
  el.classList.add('is-auto')
  bands.value?.classList.add('is-auto')
  pos.value = [...TOUR[tourStep % TOUR.length]!]
  tourStep++
  paint()
}
function play() {
  if (tourTimer) return
  playing.value = true
  /* The transition classes go on a frame before the first move. Added in the
     same frame, a phone browser skipped the transition and the slices
     appeared already at the first step instead of gliding from rest. */
  stage.value?.classList.add('is-auto')
  bands.value?.classList.add('is-auto')
  requestAnimationFrame(() => requestAnimationFrame(tourTick))
  tourTimer = setInterval(tourTick, 2600)
}
function pause() {
  playing.value = false
  if (tourTimer) clearInterval(tourTimer)
  tourTimer = undefined
}
function toggleTour() {
  if (playing.value) pause()
  else play()
}
onMounted(() => {
  narrow?.addEventListener('change', syncOrientation)
  narrow?.addEventListener('change', layoutBands)
  if (typeof ResizeObserver === 'function' && hero.value) {
    layoutObserver = new ResizeObserver(layoutBands)
    layoutObserver.observe(hero.value)
    if (stage.value) layoutObserver.observe(stage.value)
  }
  // The observer's first report (after layout, before paint) lays the bands
  // out; measuring here as well forced that layout during the mount.
  if (!layoutObserver) layoutBands()
  if (!still) countUp()
  if (typeof IntersectionObserver === 'function' && stage.value) {
    seen = new IntersectionObserver(([entry]) => (onScreen = entry?.isIntersecting ?? true))
    seen.observe(stage.value)
  }
  if (!still) {
    introStart = setTimeout(() => (intro.value = 'clearing'), VEIL_MS)
    tourStart = setTimeout(() => {
      intro.value = 'off'
      play()
    }, INTRO_MS)
  }
})
onBeforeUnmount(() => {
  clearTimeout(introStart)
  narrow?.removeEventListener('change', syncOrientation)
  narrow?.removeEventListener('change', layoutBands)
  layoutObserver?.disconnect()
  cancelAnimationFrame(countFrame)
  if (typeTimer) clearTimeout(typeTimer)
  seen?.disconnect()
  if (tourStart) clearTimeout(tourStart)
  pause()
})

const pie = (swatch: readonly string[]) =>
  `conic-gradient(from -45deg, ${swatch[0]} 0 25%, ${swatch[1]} 0 50%, ${swatch[2]} 0 75%, ${swatch[3]} 0)`
function setPalette(name: string) {
  seam(() => {
    palette.value = name
    applyPalette(name)
  })
}
function ringKey(event: KeyboardEvent) {
  const d =
    event.key === 'ArrowRight' || event.key === 'ArrowDown'
      ? 1
      : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
        ? -1
        : 0
  if (!d) return
  event.preventDefault()
  const i = PALETTES.findIndex((p) => p.name === palette.value)
  const next = PALETTES[(i + d + PALETTES.length) % PALETTES.length]!
  setPalette(next.name)
  requestAnimationFrame(() =>
    (event.currentTarget as HTMLElement)
      .querySelector<HTMLElement>('[aria-checked="true"]')
      ?.focus(),
  )
}

/* ¥0 → ¥48,200 as the page loads. The number is real text, so a reader under
   reduced motion, or before this runs, gets the final figure. */
let countFrame = 0
function countUp() {
  if (reduceMotion()) return
  const total = 48200
  const start = performance.now() + 250
  const run = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / 1400))
    prismAmount.value = Math.round(total * (1 - Math.pow(1 - t, 4)))
    if (t < 1) countFrame = requestAnimationFrame(run)
  }
  prismAmount.value = 0
  countFrame = requestAnimationFrame(run)
}

/* The live code pill: when the material changes the new value is typed in. */
const typed = ref(material.value as string)
let typeTimer: ReturnType<typeof setTimeout> | undefined
watch(material, (next) => {
  if (typeTimer) clearTimeout(typeTimer)
  if (reduceMotion()) {
    typed.value = next
    return
  }
  let n = 0
  typed.value = ''
  const step = () => {
    n++
    typed.value = next.slice(0, n)
    if (n < next.length) typeTimer = setTimeout(step, 55)
  }
  step()
})

const SEAMS = [
  ['quiet', 'glass'],
  ['glass', 'brutal'],
  ['brutal', 'soft'],
] as const
const count = computed(() => COMPONENT_COUNT)
</script>

<template>
  <section
    ref="hero"
    class="prism site-page"
    :class="{ 'prism--rest': rest }"
    aria-labelledby="hero-title"
  >
    <HeroBackdrop variant="aurora" fade="radial" :animate="false" class="prism-bg" />
    <div ref="bands" class="prism-bands" aria-hidden="true">
      <span
        v-for="(mat, i) in MATERIALS"
        :key="mat"
        class="prism-band"
        :data-material="mat"
        :data-i="i"
      />
    </div>

    <div class="prism-copy">
      <p class="prism-pill site-mono">
        <span class="prism-pill-dot" aria-hidden="true" />
        <code
          ><span class="prism-pill-key">data-material</span>=<span aria-hidden="true"
            >"<span class="prism-pill-val">{{ typed }}</span
            >"</span
          ><span class="sr-only">"{{ material }}"</span></code
        >
      </p>
      <h1 id="hero-title" class="prism-title">
        <span class="sr-only">{{ m.home.h1 }}. </span>Change one attribute.<span
          >Every surface follows.</span
        >
      </h1>
      <p class="prism-sub">
        {{ count }} accessible Vue 3 components for Tailwind CSS 4. Four materials, ten WCAG-checked
        palettes and dark mode, from the same markup. A button costs {{ kb(SIZE.button) }}.
      </p>
      <div class="prism-actions">
        <div class="prism-install surface">
          <span>pnpm add rei-kit</span>
          <CopyButton
            text="pnpm add rei-kit"
            copy-label="Copy install command"
            copied-label="Copied"
            error-label="Could not copy"
          />
        </div>
        <RouterLink to="/components" class="prism-link focus-ring">Browse components →</RouterLink>
      </div>
      <p class="prism-hint">⌘K to search</p>
    </div>

    <div class="prism-wrap">
      <figure ref="stage" class="prism-stage" :class="`is-intro-${intro}`">
        <figcaption class="sr-only">
          The same card shown in four materials: quiet, glass, brutal and soft.
        </figcaption>
        <div
          v-for="(mat, i) in MATERIALS"
          :key="mat"
          class="prism-layer"
          :data-material="mat"
          :data-i="i"
          inert
          aria-hidden="true"
        >
          <PrismCard />
          <span class="prism-tag site-mono">{{ mat }}</span>
        </div>
        <div v-if="intro !== 'off'" class="prism-mosaic" aria-hidden="true">
          <span v-for="t in tiles" :key="t.i" :style="{ transitionDelay: `${t.delay}ms` }" />
        </div>
        <span
          v-for="(_, i) in SEAMS"
          :key="i"
          class="prism-seam"
          :data-n="i + 1"
          aria-hidden="true"
        />
      </figure>

      <button
        type="button"
        class="prism-play focus-ring"
        :aria-label="playing ? 'Pause the tour' : 'Play the tour'"
        @click="toggleTour"
      >
        <span aria-hidden="true">{{ playing ? '❚❚' : '▶' }}</span>
        <span class="prism-play-text">{{ playing ? 'Pause' : 'Play' }}</span>
      </button>

      <div class="prism-ring" role="radiogroup" aria-label="Palette" @keydown="ringKey">
        <button
          v-for="p in PALETTES"
          :key="p.name"
          type="button"
          role="radio"
          :aria-checked="p.name === palette"
          :aria-label="p.label"
          :title="p.label"
          :tabindex="p.name === palette ? 0 : -1"
          :style="{ background: pie(p.swatch) }"
          @click="setPalette(p.name)"
        />
      </div>
    </div>
  </section>
</template>
