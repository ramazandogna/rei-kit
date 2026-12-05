/**
 * What the README's size chart shows, derived from `results.json` and
 * nothing else. The page draws it, `chart.mjs` writes it beside the image,
 * and a test derives it again: a chart whose numbers drifted from the
 * benchmark fails CI.
 */
const COUNT = { three: 3, ten: 10 }
const kb = (bytes) => Math.round((bytes / 1024) * 10) / 10

export function chartData(results) {
  const suites = [...results.suites].sort((a, b) => COUNT[a.id] - COUNT[b.id])
  const kits = suites[0].rows.map((row) => row.name)
  const total = (suite, kit) => {
    const row = suite.rows.find((r) => r.name === kit)
    return kb(row.js + row.css)
  }
  const ours = kits.find((k) => k.startsWith('rei-kit '))
  const [few, many] = [suites[0], suites.at(-1)]
  const row = (suite, kit) => suite.rows.find((r) => r.name === kit)
  const rivals = kits.filter((k) => k !== ours).map((k) => total(many, k))

  return {
    labels: suites.map((s) => `${COUNT[s.id]} components`),
    // Ours first, then the rest lightest first, so the legend reads in order.
    series: [
      ours,
      ...kits.filter((k) => k !== ours).sort((a, b) => total(many, a) - total(many, b)),
    ].map((name) => ({ name, values: suites.map((s) => total(s, name)) })),
    ours: {
      total: total(many, ours),
      js: kb(row(many, ours).js),
      css: kb(row(many, ours).css),
      added: kb(row(many, ours).js - row(few, ours).js),
      ratio: (Math.min(...rivals) / total(many, ours)).toFixed(1),
      count: COUNT[many.id],
      more: COUNT[many.id] - COUNT[few.id],
    },
  }
}
