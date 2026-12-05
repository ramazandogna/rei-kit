<script setup lang="ts">
import { computed } from 'vue'

import { BarChart, BaseCard, BaseTable, DonutChart, SectionHeading } from '../src/index'
import { BaseDisclosure } from '../src/web/index'
import type { Column } from '../src/index'
import bench from '../bench/results.json'
import I18nText from './I18nText.vue'
import { m } from './i18n'
import { SIZE, kb as kilobytes } from './sizes'
import { NEUTRAL } from './tones'

/**
 * What this kit does differently, as numbers rather than adjectives.
 *
 * The whole page is a demonstration of the components; this is the one
 * section that is a demonstration of the *claims*. It exists because the
 * two things worth knowing about this kit — that it is the smallest of the
 * six measured, and that every rule it states is a check that goes red —
 * are both invisible from a gallery.
 *
 * The table is not typed in. It is `bench/results.json`, written by
 * `bench/run.mjs`, so re-running the benchmark is what updates this page: a
 * comparison table maintained by hand is a comparison table that is wrong
 * by the next release, and this one silently went from 18.4 KB to 26.1 KB
 * while nobody edited it.
 */
/* An index signature, because `BaseTable`'s rows are `Record<string,
   unknown>` and a plain interface does not satisfy one — a friction any app
   with a typed row meets, and the same two words fix it. */
interface Row {
  [column: string]: unknown
  kit: string
  js: string
  css: string
  total: string
}

const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`

const suites = computed(() =>
  bench.suites.map((suite) => ({
    id: suite.id,
    label: suite.label,
    rows: suite.rows.map<Row>((row) => ({
      kit: row.name,
      js: kb(row.js),
      css: row.css === 0 ? '—' : kb(row.css),
      total: kb(row.js + row.css),
    })),
  })),
)

/*
 * The same numbers as bars, drawn with the kit's own `BarChart`.
 *
 * Two things at once, and the second is the reason it is here rather than
 * a picture: the table below says it, and the chart is the kit drawing its
 * own measurement of itself. The bars scale from zero and every number is
 * printed beside its bar, so the picture cannot say anything the table
 * does not — which matters more here than anywhere else on the page,
 * because this is the one chart with something to gain by exaggerating.
 */
const chart = computed(() =>
  (bench.suites.find((suite) => suite.id === 'ten')?.rows ?? []).map((row) => ({
    key: row.name,
    label: row.name.replace(/ [\d.]+$/, ''),
    value: (row.js + row.css) / 1024,
    ours: row.name.startsWith('rei-kit'),
  })),
)

/** What this kit's own stylesheet is made of, measured from `dist`. */
const STYLESHEET = computed(() => {
  const l = m.value.home.evidence.stylesheet
  return [
    { key: 'components', label: l.components, value: 20.0 },
    { key: 'tokens', label: l.tokens, value: 4.4 },
    { key: 'palettes', label: l.palettes, value: 2.1 },
    { key: 'motion', label: l.motion, value: 1.2 },
    { key: 'materials', label: l.materials, value: 0.3 },
  ]
})

const TONES = ['text-primary', 'text-accent', 'text-positive', 'text-warning', 'text-ink-soft']

/** How many times the total of the runner-up is, in the ten-component case. */
const lead = computed(() => {
  const rows = bench.suites.find((suite) => suite.id === 'ten')?.rows ?? []
  const ours = rows.find((row) => row.name.startsWith('rei-kit'))
  const next = rows.find((row) => !row.name.startsWith('rei-kit'))
  if (!ours || !next) return null

  return ((next.js + next.css) / (ours.js + ours.css)).toFixed(1)
})

const columns = computed<readonly Column<Row>[]>(() => {
  const e = m.value.home.evidence
  return [
    { key: 'kit', label: e.colKit },
    { key: 'js', label: e.colJs, align: 'end', nowrap: true },
    { key: 'css', label: e.colCss, align: 'end', nowrap: true },
    { key: 'total', label: e.colTotal, align: 'end', nowrap: true },
  ]
})

/**
 * The checks worth naming, which is not all of them.
 *
 * Each one is here because it catches something no other check in the
 * project can, and because removing the thing it guards makes it go red —
 * that is the bar for a row, not "there is a test file".
 */
/*
 * Three, chosen because each names a fault nothing else in the project can
 * see and a reader can picture in one line. The full list is a wall, and a
 * wall is read as decoration.
 */
const HEADLINE = computed(() =>
  m.value.home.evidence.headline.map((item, i) => ({
    file: ['direction-keys.spec.ts', 'examples-axe.spec.ts', 'consumer.yml'][i]!,
    ...item,
  })),
)

const GUARD_FILES = [
  'direction-styles.spec.ts',
  'direction-keys.spec.ts',
  'examples-axe.spec.ts',
  'focus.spec.ts',
  'appearance.spec.ts',
  'public-api.spec.ts',
  'docs-catalogue.spec.ts',
  'consumer.yml',
]
const GUARDS = computed(() =>
  m.value.home.evidence.guards.map((what, i) => ({ file: GUARD_FILES[i]!, what })),
)
</script>

<template>
  <section id="evidence" class="landing-section">
    <SectionHeading :tone="NEUTRAL" :label="m.home.evidence.label" />
    <h2 class="landing-title mt-4">{{ m.home.evidence.title }}</h2>
    <p class="text-ink-soft mt-3 max-w-[58ch] text-[0.9375rem] leading-relaxed">
      {{ m.home.evidence.lead }}
    </p>

    <BaseCard class="mt-8">
      <BarChart
        :series="chart"
        :label="m.home.evidence.chartLabel"
        :value-label="(value) => `${value.toFixed(1)} KB`"
        :fill="(item) => (item.ours ? 'bg-positive' : 'bg-muted')"
      />

      <p class="text-ink-soft mt-5 max-w-[58ch] text-sm leading-relaxed">
        <I18nText :text="m.home.evidence.smaller">
          <template #strong>
            <strong class="text-ink">{{ m.home.evidence.smallerStrong(String(lead)) }}</strong>
          </template>
        </I18nText>
      </p>
      <p class="text-ink-soft mt-2 max-w-[58ch] text-sm leading-relaxed">
        <I18nText :text="m.home.evidence.drawn">
          <template #chart><code class="text-ink">BarChart</code></template>
          <template #file><code class="text-ink">bench/run.mjs</code></template>
        </I18nText>
      </p>

      <div class="mt-5">
        <BaseDisclosure :title="m.home.evidence.numbersTitle" :heading-level="4">
          <div v-for="suite in suites" :key="suite.id" class="mt-4 first:mt-1">
            <h5 class="text-ink text-sm font-semibold">{{ suite.label }}</h5>
            <div class="mt-2">
              <BaseTable
                :columns="columns"
                :rows="suite.rows"
                :caption="m.home.evidence.caption(suite.label)"
                caption-hidden
              />
            </div>
          </div>

          <p class="text-ink-soft mt-4 max-w-[58ch] text-sm leading-relaxed">
            <I18nText :text="m.home.evidence.caveat">
              <template #least
                ><em>{{ m.home.evidence.least }}</em></template
              >
              <template #dataTable><code class="text-ink">DataTable</code></template>
              <template #baseTable><code class="text-ink">BaseTable</code></template>
              <template #command
                ><code class="text-ink">cd bench &amp;&amp; npm run bench</code></template
              >
              <template #date>{{ bench.measured }}</template>
            </I18nText>
          </p>
        </BaseDisclosure>
      </div>
    </BaseCard>

    <BaseCard class="mt-6">
      <h3 id="evidence-css" class="text-ink text-lg font-semibold">
        {{ m.home.evidence.cssTitle(kilobytes(SIZE.preset)) }}
      </h3>
      <p class="text-ink-soft mt-2 max-w-[58ch] text-sm leading-relaxed">
        {{ m.home.evidence.cssBody }}
      </p>

      <div class="mt-5">
        <DonutChart
          :slices="STYLESHEET"
          :label="m.home.evidence.donutLabel"
          :value-label="(value) => `${value.toFixed(1)} KB`"
          :fill="(_, index) => TONES[index % TONES.length]!"
        />
      </div>
    </BaseCard>

    <BaseCard class="mt-6">
      <h3 id="evidence-a11y" class="text-ink text-lg font-semibold">
        {{ m.home.evidence.a11yTitle }}
      </h3>
      <p class="text-ink-soft mt-2 max-w-[58ch] text-sm leading-relaxed">
        {{ m.home.evidence.a11yLead }}
      </p>

      <ul class="text-ink-soft mt-4 max-w-[58ch] space-y-2 text-sm leading-relaxed">
        <li v-for="guard in HEADLINE" :key="guard.file">
          <strong class="text-ink">{{ guard.what }}</strong> — {{ guard.why }}
        </li>
      </ul>

      <div class="mt-5">
        <BaseDisclosure :title="m.home.evidence.restTitle" :heading-level="4">
          <dl class="mt-1 grid gap-4 sm:grid-cols-2">
            <div v-for="guard in GUARDS" :key="guard.file" class="min-w-0">
              <dt class="text-ink font-mono text-xs font-semibold">{{ guard.file }}</dt>
              <dd class="text-ink-soft mt-1 text-sm leading-relaxed">{{ guard.what }}</dd>
            </div>
          </dl>

          <p class="text-ink-soft mt-5 max-w-[58ch] text-sm leading-relaxed">
            <I18nText :text="m.home.evidence.notMeasured">
              <template #strong
                ><strong class="text-ink">{{ m.home.evidence.notMeasuredTitle }}</strong></template
              >
            </I18nText>
          </p>
        </BaseDisclosure>
      </div>
    </BaseCard>
  </section>
</template>
