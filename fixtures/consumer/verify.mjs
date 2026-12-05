import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { checkStyling } from 'rei-kit/check'

/**
 * What a passing build cannot show: the stylesheet is wired, every CSS
 * export resolves, and the built CSS holds the kit's component classes.
 * Each of these used to fail silently in a real app.
 */
const fail = (message) => {
  console.error(`consumer: ${message}`)
  process.exitCode = 1
}

const css = readFileSync('src/main.css', 'utf8')
const tokens = readFileSync(fileURLToPath(import.meta.resolve('rei-kit/tokens.css')), 'utf8')
const problems = checkStyling({ css, tokens })
if (problems.length) fail(`checkStyling: ${JSON.stringify(problems)}`)

const pkg = JSON.parse(readFileSync(fileURLToPath(import.meta.resolve('rei-kit/package.json')), 'utf8'))
for (const path of Object.keys(pkg.exports).filter((p) => p.endsWith('.css'))) {
  try {
    readFileSync(fileURLToPath(import.meta.resolve(`rei-kit${path.slice(1)}`)))
  } catch {
    fail(`${path} does not resolve`)
  }
}

const built = readdirSync('dist/assets').filter((f) => f.endsWith('.css'))
const sheet = built.map((f) => readFileSync(`dist/assets/${f}`, 'utf8')).join('')
for (const marker of ['.surface', '.lc-line', '--color-primary', 'data-material']) {
  if (!sheet.includes(marker)) fail(`the built stylesheet has no ${marker}`)
}

if (!process.exitCode) console.log(`consumer: rei-kit ${pkg.version} installs, builds and is wired`)
