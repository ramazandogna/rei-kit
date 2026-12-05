import { createApp, h } from 'vue'
import { BaseCard, LineChart, StatCard } from 'rei-kit'

import results from '../results.json'
import { chartData } from './data.js'

const data = chartData(results)
const TONES = ['primary', 'accent', 'positive', 'warning', 'negative', 'ink']
const top = Math.ceil(Math.max(...data.series.flatMap((s) => s.values)) / 50) * 50
const { ours } = data

createApp({
  render: () =>
    h('main', { id: 'shot', class: 'canvas grid w-[880px] gap-3 p-4' }, [
      h(BaseCard, null, {
        head: () =>
          h('div', { class: 'flex items-baseline justify-between gap-4' }, [
            h('span', { class: 'text-ink font-semibold' }, 'What an app downloads'),
            h(
              'span',
              { class: 'text-ink-soft text-xs' },
              '↑ lighter · KB, minified + gzip, styles included',
            ),
          ]),
        default: () =>
          h(
            'div',
            { class: 'pe-12 ps-2' },
            h(LineChart, {
              label: 'Total download in KB at three and ten components, per kit',
              labels: data.labels,
              series: data.series.map((s, i) => ({ ...s, tone: TONES[i] })),
              // Less is better here, so the axis runs from the top down.
              min: top,
              max: 0,
              height: 300,
              curve: 'linear',
              animate: false,
              valueLabel: (n) => `${n}`,
            }),
          ),
      }),
      h('div', { class: 'flex gap-3' }, [
        h(StatCard, {
          value: `${ours.total.toFixed(1)} KB`,
          label: `rei-kit at ${ours.count} components, everything included`,
        }),
        h(StatCard, { value: `${ours.ratio}×`, label: 'smaller than the next kit at ten' }),
        h(StatCard, {
          value: `+${ours.added.toFixed(1)} KB`,
          label: `JavaScript for ${ours.more} more components`,
        }),
        h(StatCard, {
          value: `${ours.css.toFixed(1)} KB`,
          label: 'stylesheet, flat: the same at any count',
        }),
      ]),
    ]),
}).mount('#app')
