<script setup lang="ts">
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref } from 'vue'

import type { ContentsItem } from '../../src/web/index'
import AiFriendlySection from '../AiFriendlySection.vue'
import { m } from '../i18n'
import FaqSection from '../FaqSection.vue'
import FeatureSection from '../FeatureSection.vue'
import InstallSection from '../InstallSection.vue'
import LooksSection from '../LooksSection.vue'
import PrismHero from '../PrismHero.vue'
import SiteContents from '../SiteContents.vue'

/** Curated, not exhaustive: Prism, the three axes, what is new, install, FAQ. */

/* "What is new" is two screens below the hero on a phone and mounts charts,
   a chat thread and four effects. As its own chunk it no longer sits between
   the first byte and the hero's paint (LCP); it streams in right after. */
const NewSection = defineAsyncComponent(() => import('../NewSection.vue'))

const SECTIONS = computed<ContentsItem[]>(() => {
  const n = m.value.home.nav
  return [
    { id: 'why', label: n.why },
    { id: 'looks', label: n.looks },
    { id: 'new', label: n.effects },
    { id: 'install', label: n.install },
    { id: 'install-step-1', label: n.step1, level: 2 },
    { id: 'install-step-2', label: n.step2, level: 2 },
    { id: 'install-step-3', label: n.step3, level: 2 },
    { id: 'ai', label: n.ai },
    { id: 'faq', label: n.faq },
  ]
})

/* The contents join the page once the hero is behind the reader: over the
   hero they would be a second navigation competing with the first look. */
const afterHero = ref<HTMLElement | null>(null)
const pastHero = ref(false)
let frame = 0
function measure() {
  frame = 0
  const top = afterHero.value?.getBoundingClientRect().top
  pastHero.value = top !== undefined && top < window.innerHeight * 0.5
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(measure)
}
onMounted(() => {
  // First read after the first paint: reading now forces the layout the mount dirtied.
  frame = requestAnimationFrame(() => setTimeout(measure))
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule)
})
onBeforeUnmount(() => {
  if (frame) cancelAnimationFrame(frame)
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
})
</script>

<template>
  <PrismHero />
  <div ref="afterHero" aria-hidden="true" />
  <SiteContents :items="SECTIONS" :shown="pastHero" />
  <FeatureSection class="home-defer" />
  <LooksSection class="home-defer" />
  <NewSection class="home-defer" />
  <InstallSection class="home-defer" />
  <AiFriendlySection class="home-defer" />
  <FaqSection class="home-defer" />
</template>
