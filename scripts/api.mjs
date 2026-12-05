import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import ts from 'typescript'

/**
 * The public surface of the published package, recorded in
 * `api/surface.json`, and the semver rule that guards it.
 *
 * The tests prove the kit works; they do not prove it still works the way an
 * app wrote against. A renamed prop passes every test rewritten for the new
 * name. So the surface an app can touch is written down from the *built*
 * package — the exports map, every runtime and type export of every entry,
 * every component's props, emits and slots, every CSS custom property in
 * `tokens.css` — and any difference has to be recorded on purpose:
 *
 *   node scripts/api.mjs            fail if dist differs from the record
 *   node scripts/api.mjs --update   record it; a breaking change needs a major
 *   node scripts/api.mjs --release <ref>
 *                                   the version bump since <ref> must be at
 *                                   least what the surface change demands
 *
 * Breaking: anything removed, a prop that became required or a new required
 * one, a runtime export that changed kind. Changed: a prop's type (widening is
 * routine, so it is shown for review rather than refused). Added: the rest.
 */

const RECORD = 'api/surface.json'
const ENTRIES = {
  '.': 'index',
  './app': 'app',
  './web': 'web',
  './pwa': 'pwa',
  './motion': 'motion',
  './check': 'check',
  './supabase': 'supabase',
}

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)))

export async function surface() {
  if (!existsSync('dist/index.js')) throw new Error('api: no dist/, run `pnpm build-only` first')

  const runtime = {}
  for (const [entry, file] of Object.entries(ENTRIES)) {
    const mod = await import(pathToFileURL(resolve(`dist/${file}.js`)).href)
    runtime[entry] = sorted(Object.fromEntries(Object.keys(mod).map((k) => [k, typeof mod[k]])))
  }

  const dts = Object.entries(ENTRIES).map(([entry, file]) => [
    entry,
    file === 'index' ? 'dist/index.d.ts' : `dist/${file}/index.d.ts`,
  ])
  const program = ts.createProgram(
    dts.map(([, f]) => f),
    { noEmit: true, skipLibCheck: true },
  )
  const checker = program.getTypeChecker()
  const types = {}
  for (const [entry, file] of dts) {
    const symbol = checker.getSymbolAtLocation(program.getSourceFile(file))
    types[entry] = symbol
      ? checker
          .getExportsOfModule(symbol)
          .map((s) => s.name)
          .sort()
      : []
  }

  const components = {}
  for (const c of JSON.parse(readFileSync('docs/props.generated.json', 'utf8'))) {
    components[c.name] = {
      props: sorted(
        Object.fromEntries(c.props.map((p) => [p.name, { required: p.required, type: p.type }])),
      ),
      emits: c.emits.map((e) => e.name).sort(),
      slots: c.slots.map((s) => s.name ?? s).sort(),
    }
  }

  const tokens = [
    ...new Set(
      [...readFileSync('dist/tokens.css', 'utf8').matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]),
    ),
  ].sort()

  return {
    exports: Object.keys(pkg.exports).sort(),
    runtime,
    types,
    components: sorted(components),
    tokens,
  }
}

/** Every difference between two surfaces, as `{ kind, what }`. */
export function compare(before, after) {
  const out = []
  const add = (kind, what) => out.push({ kind, what })
  const sets = (a = [], b = [], label) => {
    for (const x of a) if (!b.includes(x)) add('breaking', `${label} removed: ${x}`)
    for (const x of b) if (!a.includes(x)) add('added', `${label} added: ${x}`)
  }

  sets(before.exports, after.exports, 'package export')
  sets(before.tokens, after.tokens, 'token')
  for (const entry of new Set([...Object.keys(before.runtime), ...Object.keys(after.runtime)])) {
    const a = before.runtime[entry] ?? {}
    const b = after.runtime[entry] ?? {}
    sets(Object.keys(a), Object.keys(b), `export from '${entry}'`)
    for (const k of Object.keys(a))
      if (k in b && a[k] !== b[k])
        add('breaking', `export from '${entry}' ${k} changed from ${a[k]} to ${b[k]}`)
    sets(before.types[entry], after.types[entry], `type from '${entry}'`)
  }
  for (const name of new Set([
    ...Object.keys(before.components),
    ...Object.keys(after.components),
  ])) {
    const a = before.components[name]
    const b = after.components[name]
    if (!a || !b) {
      add(a ? 'breaking' : 'added', `component ${a ? 'removed' : 'added'}: ${name}`)
      continue
    }
    for (const [prop, p] of Object.entries(a.props)) {
      const q = b.props[prop]
      if (!q) add('breaking', `${name} prop removed: ${prop}`)
      else {
        if (!p.required && q.required) add('breaking', `${name} prop now required: ${prop}`)
        if (p.type !== q.type) add('changed', `${name} prop ${prop}: \`${p.type}\` → \`${q.type}\``)
      }
    }
    for (const [prop, q] of Object.entries(b.props))
      if (!a.props[prop]) add(q.required ? 'breaking' : 'added', `${name} prop added: ${prop}`)
    sets(a.emits, b.emits, `${name} emit`)
    sets(a.slots, b.slots, `${name} slot`)
  }

  return out
}

const RANK = { none: 0, patch: 1, minor: 2, major: 3 }

/** The smallest version bump a set of differences allows. */
export const needed = (diff) =>
  diff.some((d) => d.kind === 'breaking')
    ? 'major'
    : diff.some((d) => d.kind === 'added')
      ? 'minor'
      : 'patch'

/** What kind of bump `from` → `to` is. */
export function bump(from, to) {
  const [a, b] = [from, to].map((v) => v.split(/[.-]/).slice(0, 3).map(Number))
  if (b[0] !== a[0]) return b[0] > a[0] ? 'major' : 'none'
  if (b[1] !== a[1]) return b[1] > a[1] ? 'minor' : 'none'
  if (b[2] !== a[2]) return b[2] > a[2] ? 'patch' : 'none'
  return 'none'
}

function report(diff) {
  for (const kind of ['breaking', 'changed', 'added']) {
    const rows = diff.filter((d) => d.kind === kind)
    if (rows.length)
      console.log(`\n${kind} (${rows.length}):\n${rows.map((d) => `  - ${d.what}`).join('\n')}`)
  }
}

async function main() {
  const [mode, ref] = process.argv.slice(2)
  const now = await surface()

  if (mode === '--release') {
    let before
    try {
      before = JSON.parse(execFileSync('git', ['show', `${ref}:${RECORD}`], { encoding: 'utf8' }))
    } catch {
      console.log(`api: ${ref} has no ${RECORD}; nothing to compare against`)
      return
    }
    const diff = compare(before.surface, now)
    const need = needed(diff)
    const got = bump(before.version, pkg.version)
    report(diff)
    if (RANK[got] < RANK[need]) {
      console.error(
        `\napi: ${before.version} → ${pkg.version} is a ${got} release; this surface needs a ${need}.`,
      )
      process.exit(1)
    }
    console.log(
      `\napi: ${before.version} → ${pkg.version} (${got}) covers the change (needs ${need})`,
    )
    return
  }

  const record = existsSync(RECORD) ? JSON.parse(readFileSync(RECORD, 'utf8')) : null
  const diff = record ? compare(record.surface, now) : []

  if (mode === '--update') {
    const major = (v) => Number(v.split('.')[0])
    if (record && needed(diff) === 'major' && major(pkg.version) <= major(record.version)) {
      report(diff)
      console.error(
        `\napi: refusing to record a breaking change at ${pkg.version}. Keep the old surface, or make it a major: \`pnpm version major\`, then run this again.`,
      )
      process.exit(1)
    }
    mkdirSync('api', { recursive: true })
    writeFileSync(RECORD, `${JSON.stringify({ version: pkg.version, surface: now }, null, 2)}\n`)
    report(diff)
    console.log(`api: recorded ${RECORD} at ${pkg.version}`)
    return
  }

  if (!record) {
    console.error(`api: no ${RECORD}; run \`pnpm api:update\``)
    process.exit(1)
  }
  if (diff.length) {
    report(diff)
    console.error(
      `\napi: the public surface differs from ${RECORD}. If that is intended, run \`pnpm api:update\` and commit the record; a breaking change also needs a major version.`,
    )
    process.exit(1)
  }
  console.log('api: public surface matches the record')
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main()
