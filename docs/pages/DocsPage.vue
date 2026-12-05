<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

import { BaseCard, BaseSwitch, BaseButton, BaseInput } from '../../src/index'
import { PageContents } from '../../src/web/index'
import pkg from '../../package.json'
import AxesSection from '../AxesSection.vue'
import CodeBlock from '../CodeBlock.vue'
import { CONVENTIONS } from '../conventions'
import { DOC_PAGES } from '../docs'
import { lp, m } from '../i18n'
import EvidenceSection from '../EvidenceSection.vue'
import GettingStarted from '../GettingStarted.vue'
import InstallCommand from '../InstallCommand.vue'
import MotionSection from '../MotionSection.vue'
import OverrideSection from '../OverrideSection.vue'
import { readableRange } from '../versions'
import I18nText from '../I18nText.vue'
import NotFound from './NotFound.vue'

/**
 * Docs: a sidebar of seven pages, one page at a time, an "On this page" rail
 * from 1280px up, and previous/next at the foot. The long landing sections
 * that used to be one scroll live here as pages.
 */
const route = useRoute()
const slug = computed(() => String(route.params['page'] || 'install'))
const index = computed(() => DOC_PAGES.findIndex((p) => p.slug === slug.value))
const page = computed(() => DOC_PAGES[index.value])
const prev = computed(() => DOC_PAGES[index.value - 1])
const next = computed(() => DOC_PAGES[index.value + 1])

const platform = computed(() =>
  m.value.docsBody.install.platform(
    readableRange(pkg.peerDependencies.vue),
    readableRange(pkg.peerDependencies.tailwindcss),
  ),
)
/** This page's words and the sidebar's, from the current dictionary. */
const words = (s: string) => m.value.docsPages[s]
const sections = computed(() =>
  (page.value?.sections ?? []).map((s) => ({
    ...s,
    label: words(slug.value)?.sections[s.id] ?? s.label,
  })),
)

const rtl = ref(false)
function setDir(value: boolean) {
  rtl.value = value
  document.documentElement.dir = value ? 'rtl' : 'ltr'
}

const CHECK = `import { checkStyling } from 'rei-kit/check'
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('wires rei-kit correctly', () => {
  expect(
    checkStyling({
      css: readFileSync('src/assets/main.css', 'utf8'),
      tokens: readFileSync('node_modules/rei-kit/dist/tokens.css', 'utf8'),
    }),
  ).toEqual([])
})`
const RTL_CODE = `import { horizontalStep, textDirection } from 'rei-kit'

// Arrow keys mean "next" only where the writing does.
const step = horizontalStep(event.key, event.target)
const dir = textDirection('ar') // 'rtl'`
</script>

<template>
  <NotFound v-if="!page" />

  <div v-else class="site-page docs">
    <nav class="docs-nav" :aria-label="m.docsBody.common.docsNav">
      <ul>
        <li v-for="p in DOC_PAGES" :key="p.slug">
          <RouterLink
            :to="lp(`/docs/${p.slug}`)"
            class="docs-link focus-ring"
            :aria-current="p.slug === slug ? 'page' : undefined"
            >{{ words(p.slug)?.title ?? p.title }}</RouterLink
          >
        </li>
      </ul>
      <PageContents
        :key="slug"
        class="docs-contents"
        :items="sections"
        :label="m.docsBody.common.onThisPage"
      />
    </nav>

    <article class="docs-body">
      <header>
        <p class="site-eyebrow">{{ m.docsBody.common.eyebrow }}</p>
        <h1 class="site-h1">{{ words(slug)?.title ?? page.title }}</h1>
        <p class="site-lead">{{ words(slug)?.summary ?? page.summary }}</p>
      </header>

      <template v-if="slug === 'install'">
        <!-- The command first: a reader who came for it should not have to
             scroll past the requirements and two other installs to find it. -->
        <section id="install-package" class="docs-sec">
          <h2 class="site-h2">{{ m.docsBody.install.installTitle }}</h2>
          <InstallCommand kind="add" args="rei-kit" />
          <p class="docs-p">
            <I18nText :text="m.docsBody.install.installIntro">
              <template #styles
                ><a href="#step-styles">{{ m.docsBody.install.stylesLink }}</a></template
              >
            </I18nText>
          </p>
        </section>
        <section id="runs-on" class="docs-sec">
          <h2 class="site-h2">{{ m.docsBody.install.runsOnTitle }}</h2>
          <ul class="docs-list">
            <li v-for="p in platform" :key="p">{{ p }}</li>
          </ul>
        </section>
        <GettingStarted />
      </template>

      <template v-else-if="slug === 'conventions'">
        <section id="rules" class="docs-sec">
          <h2 class="site-h2">{{ m.docsBody.conventions.rulesTitle }}</h2>
          <p class="docs-p">
            {{ m.docsBody.conventions.rulesIntro }}
          </p>
          <dl class="docs-rules">
            <div v-for="(c, ci) in CONVENTIONS" :key="c.topic" class="docs-rule surface">
              <dt class="docs-rule-topic">
                {{ m.docsBody.conventions.rules[ci]?.topic ?? c.topic }}
              </dt>
              <dd class="docs-p">
                <template
                  v-for="(part, i) in (m.docsBody.conventions.rules[ci]?.rule ?? c.rule).split('`')"
                  :key="i"
                >
                  <code v-if="i % 2">{{ part }}</code
                  ><template v-else>{{ part }}</template>
                </template>
              </dd>
              <dd>
                <code class="docs-rule-example">{{ c.example }}</code>
              </dd>
            </div>
          </dl>
        </section>
      </template>

      <template v-else-if="slug === 'theming'">
        <AxesSection />
        <OverrideSection />
      </template>

      <template v-else-if="slug === 'motion'">
        <MotionSection />
        <section id="reduced" class="docs-sec">
          <h2 class="site-h2">{{ m.docsBody.motion.reducedTitle }}</h2>
          <p class="docs-p">
            <I18nText :text="m.docsBody.motion.reducedBody">
              <template #query><code>prefers-reduced-motion</code></template>
              <template #loop><code>loop</code></template>
            </I18nText>
          </p>
        </section>
      </template>

      <template v-else-if="slug === 'accessibility'">
        <section id="what" class="docs-sec">
          <h2 class="site-h2">{{ m.docsBody.accessibility.whatTitle }}</h2>
          <p class="docs-p">{{ m.docsBody.accessibility.whatLead }}</p>
          <p class="docs-p">
            {{ m.docsBody.accessibility.whatBody }}
          </p>
        </section>
      </template>

      <template v-else-if="slug === 'performance'">
        <EvidenceSection />
      </template>

      <template v-else-if="slug === 'rtl'">
        <section id="try" class="docs-sec">
          <h2 class="site-h2">{{ m.docsBody.rtl.tryTitle }}</h2>
          <BaseCard class="docs-card">
            <BaseSwitch
              :model-value="rtl"
              :label="m.docsBody.rtl.switchLabel"
              @update:model-value="setDir($event)"
            />
            <BaseInput
              :label="m.docsBody.rtl.nameLabel"
              :placeholder="m.docsBody.rtl.namePlaceholder"
            />
            <BaseButton variant="secondary">{{ m.docsBody.rtl.nextButton }}</BaseButton>
          </BaseCard>
          <p class="docs-p">
            {{ m.docsBody.rtl.body }}
          </p>
          <CodeBlock :code="RTL_CODE" lang="ts" />
        </section>
      </template>

      <template v-else-if="slug === 'check'">
        <section id="run" class="docs-sec">
          <h2 class="site-h2">{{ m.docsBody.check.runTitle }}</h2>
          <p class="docs-p">
            <I18nText :text="m.docsBody.check.runBody">
              <template #source><code>@source</code></template>
              <template #fn><code>checkStyling</code></template>
            </I18nText>
          </p>
          <CodeBlock :code="CHECK" lang="ts" file="setup.test.ts" />
        </section>
      </template>

      <nav class="docs-pn" :aria-label="m.docsBody.common.pagesNav">
        <RouterLink v-if="prev" :to="lp(`/docs/${prev.slug}`)" class="docs-pn-link surface"
          ><small>{{ m.docsBody.common.previous }}</small
          ><b>{{ words(prev.slug)?.title ?? prev.title }}</b></RouterLink
        >
        <span v-else />
        <RouterLink v-if="next" :to="lp(`/docs/${next.slug}`)" class="docs-pn-link surface is-next"
          ><small>{{ m.docsBody.common.next }}</small
          ><b>{{ words(next.slug)?.title ?? next.title }}</b></RouterLink
        >
      </nav>
    </article>
  </div>
</template>

<style scoped>
.docs {
  display: grid;
  gap: 24px;
  padding-top: 32px;
}
.docs-nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.docs-link {
  display: block;
  border-radius: var(--radius-control);
  padding: 6px 12px;
  font-size: var(--site-text-sm);
  color: var(--color-ink-soft);
}
.docs-link:hover {
  color: var(--color-ink);
}
.docs-link[aria-current='page'] {
  background: var(--color-muted);
  color: var(--color-ink);
  font-weight: 600;
}
.docs-body header {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.docs-body {
  min-width: 0;
  max-width: var(--measure-reading, 68ch);
}
.docs-body :deep(.landing-section) {
  padding-top: 48px;
}
.docs-sec {
  padding-top: 48px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.docs-p {
  color: var(--color-ink-soft);
  max-width: 68ch;
  line-height: 1.6;
}
.docs-p a {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
.docs-rules {
  display: grid;
  gap: 12px;
}
.docs-rule {
  display: grid;
  gap: 8px;
  border-radius: var(--radius-card);
  padding: 16px;
}
.docs-rule-topic {
  font-weight: 600;
}
.docs-rule-example {
  display: block;
  overflow-x: auto;
  font-size: var(--site-text-xs, 0.75rem);
  color: var(--color-ink-soft);
}
.docs-list {
  list-style: disc;
  padding-inline-start: 20px;
  line-height: 1.8;
}
.docs-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 22rem;
}
.docs-pn {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 64px;
}
.docs-pn-link {
  display: block;
  border-radius: var(--radius-card);
  padding: 16px;
}
.docs-pn-link.is-next {
  text-align: end;
}
.docs-pn-link small {
  display: block;
  font-size: var(--site-text-xs);
  color: var(--color-ink-soft);
}
@media (min-width: 64rem) {
  .docs {
    grid-template-columns: 15rem minmax(0, 1fr);
    gap: 48px;
  }
  .docs-nav {
    position: sticky;
    top: 80px;
    align-self: start;
  }
  .docs-nav ul {
    flex-direction: column;
  }
}
.docs-contents {
  display: none;
}
@media (min-width: 64rem) {
  /* Under the page links, its lines starting where their text starts, so the
     sidebar keeps one left edge. */
  .docs-contents {
    display: block;
    margin-top: 24px;
    margin-inline-start: 10px;
  }
}
</style>
