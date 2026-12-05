import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { chromium } from '@playwright/test'

import { chartData } from './chart/data.js'

/**
 * The README's size chart: the kit's own `LineChart` and `StatCard`, fed
 * `results.json`, photographed in light and dark.
 *
 * A picture because the README is shown on GitHub and on npm, and neither
 * runs a component. Beside each image goes `size-chart.json`, the numbers it
 * shows; a test derives them again from `results.json`, so a benchmark that
 * moved without the chart being redrawn fails CI.
 *
 * Run after `run.mjs` (`npm run bench` does both). Needs the kit built
 * (`pnpm build` at the root) and Playwright's Chromium.
 */

const here = (path) => fileURLToPath(new URL(path, import.meta.url))
const assets = (name) => here(`../.github/assets/${name}`)

const server = await createServer({
  root: here('./chart'),
  configFile: false,
  logLevel: 'error',
  plugins: [tailwindcss()],
  // rei-kit is linked from the root, which has its own Vue: one copy only.
  resolve: { dedupe: ['vue'] },
  server: { port: 0 },
})
await server.listen()
const url = server.resolvedUrls.local[0]

const browser = await chromium.launch()
try {
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ deviceScaleFactor: 2, colorScheme: theme })
    await page.goto(url)
    if (theme === 'dark') await page.evaluate(() => document.documentElement.classList.add('dark'))
    const shot = page.locator('#shot')
    await shot.locator('.lc-line').first().waitFor()
    await page.evaluate(() => document.fonts.ready)
    await shot.screenshot({ path: assets(`size-${theme}.png`), omitBackground: true })
    await page.close()
  }
} finally {
  await browser.close()
  await server.close()
}

const results = JSON.parse(readFileSync(here('./results.json'), 'utf8'))
writeFileSync(assets('size-chart.json'), `${JSON.stringify(chartData(results), null, 2)}\n`)
console.log('chart: .github/assets/size-{light,dark}.png, size-chart.json')
