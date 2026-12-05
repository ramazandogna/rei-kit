import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/**
 * The README's size chart, drawn from `results.json` and nothing else.
 *
 * The README is markdown and reads no data, so a chart pasted into it would
 * drift from the benchmark the first time a kit moved. This writes the SVG
 * from the same file the tables and the site read, and a test redraws it and
 * compares, so a stale chart fails CI the way a stale table does.
 */

const THEMES = {
  light: {
    ink: '#0f2229',
    soft: '#586f7b',
    hair: '#e1edea',
    us: '#26667f',
    them: ['#c2410c', '#7c3aed', '#0f766e', '#4d7c0f', '#be185d'],
  },
  dark: {
    ink: '#e6f0ee',
    soft: '#93a8b0',
    hair: '#24414b',
    us: '#5fb0c9',
    them: ['#fb923c', '#a78bfa', '#2dd4bf', '#fbbf24', '#f472b6'],
  },
}

const kb = (bytes) => bytes / 1024
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const COUNT = { three: 3, ten: 10 }

/**
 * One SVG for one colour scheme: total size against the number of components,
 * one line per kit. The slope is the point — a flat stylesheet barely climbs,
 * styles inside the JavaScript climb with every part. Pure, so the test can
 * call it.
 */
export function render(results, theme) {
  const c = THEMES[theme]
  const width = 880
  const height = 440
  const left = 56
  const right = 250
  const top = 24
  const bottom = 76
  const plotW = width - left - right
  const plotH = height - top - bottom

  const suites = [...results.suites].sort((a, b) => COUNT[a.id] - COUNT[b.id])
  const kits = suites[0].rows.map((row) => row.name.replace(/ [\d.]+$/, ''))
  const most = Math.max(...suites.flatMap((s) => s.rows.map((r) => kb(r.js + r.css))))
  const ceiling = Math.ceil(most / 50) * 50
  const counts = suites.map((s) => COUNT[s.id])
  const inset = 70
  const x = (n) =>
    left + inset + ((n - counts[0]) / (counts.at(-1) - counts[0])) * (plotW - inset * 2)
  const y = (value) => top + plotH - (value / ceiling) * plotH

  const parts = []
  for (let v = 0; v <= ceiling; v += 50) {
    parts.push(
      `<line x1="${left}" x2="${left + plotW}" y1="${y(v)}" y2="${y(v)}" stroke="${c.hair}"/>`,
      `<text x="${left - 10}" y="${y(v) + 4}" font-size="12" text-anchor="end" fill="${c.soft}">${v}</text>`,
    )
  }
  parts.push(
    `<text x="${left - 10}" y="${top - 10}" font-size="12" text-anchor="end" fill="${c.soft}">KB</text>`,
  )
  for (const s of suites) {
    const n = COUNT[s.id]
    parts.push(
      `<text x="${x(n)}" y="${top + plotH + 22}" font-size="13" text-anchor="middle" fill="${c.ink}">${n} components</text>`,
      `<text x="${x(n)}" y="${top + plotH + 40}" font-size="11" text-anchor="middle" fill="${c.soft}">${escape(s.label)}</text>`,
    )
  }

  // One line per kit, ours drawn last so it sits on top.
  const lines = kits.map((kit, i) => {
    const points = suites.map((s) => {
      const row = s.rows.find((r) => r.name.startsWith(`${kit} `))
      return { n: COUNT[s.id], value: kb(row.js + row.css), name: row.name }
    })
    const ours = kit === 'rei-kit'
    return {
      kit,
      points,
      ours,
      colour: ours ? c.us : c.them[(i - 1 + c.them.length) % c.them.length],
    }
  })
  lines.sort((a, b) => Number(a.ours) - Number(b.ours))

  for (const line of lines) {
    const d = line.points
      .map((p, i) => `${i ? 'L' : 'M'}${x(p.n).toFixed(1)} ${y(p.value).toFixed(1)}`)
      .join(' ')
    parts.push(
      `<path d="${d}" fill="none" stroke="${line.colour}" stroke-width="${line.ours ? 4 : 2}" stroke-linecap="round"${line.ours ? '' : ' opacity="0.85"'}/>`,
      ...line.points.map(
        (p) =>
          `<circle cx="${x(p.n).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="${line.ours ? 5 : 3.5}" fill="${line.colour}"/>`,
      ),
    )
  }

  // End labels, pushed apart where lines finish close together.
  const labels = lines
    .map((line) => {
      const end = line.points.at(-1)
      return { line, end, at: y(end.value) }
    })
    .sort((a, b) => a.at - b.at)
  for (let i = 1; i < labels.length; i++) {
    labels[i].at = Math.max(labels[i].at, labels[i - 1].at + 17)
  }
  for (const { line, end, at } of labels) {
    parts.push(
      `<text x="${(x(end.n) + 16).toFixed(1)}" y="${(at + 4).toFixed(1)}" font-size="13" font-weight="${line.ours ? 700 : 400}" fill="${line.ours ? c.ink : c.soft}"><tspan fill="${line.colour}">●</tspan> ${escape(end.name)} · ${end.value.toFixed(1)} KB</text>`,
    )
  }
  // Ours at the start too: the case least favourable to it.
  const first = lines.find((l) => l.ours).points[0]
  parts.push(
    `<text x="${x(first.n) + 10}" y="${y(first.value) + 20}" font-size="12" font-weight="700" fill="${c.ink}">${first.value.toFixed(1)} KB</text>`,
    `<text x="${width}" y="${height - 4}" font-size="11" text-anchor="end" fill="${c.soft}">JS + CSS, minified, gzip -9, Vue excluded · measured ${escape(results.measured)} · bench/</text>`,
  )

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" role="img" aria-label="Line chart: total bundle size of rei-kit and five other Vue kits at three and at ten components. rei-kit's line is nearly flat; the others climb steeply.">`,
    ...parts,
    '</svg>',
    '',
  ].join('\n')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const results = JSON.parse(readFileSync(new URL('./results.json', import.meta.url), 'utf8'))
  for (const theme of Object.keys(THEMES)) {
    const out = new URL(`../.github/assets/size-${theme}.svg`, import.meta.url)
    writeFileSync(out, render(results, theme))
  }
  console.log('chart: .github/assets/size-light.svg, size-dark.svg')
}
