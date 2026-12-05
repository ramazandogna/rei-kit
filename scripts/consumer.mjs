import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

/**
 * Install the package the way a user does, and build an app with it.
 *
 * The tests import the source; this imports the tarball `npm publish` would
 * upload, so it also covers the `files` list, the exports map, the type
 * declarations and the stylesheets. `fixtures/consumer` is copied out of the
 * repository first, so nothing in it can resolve the kit's own source or
 * node_modules by accident.
 *
 *   node scripts/consumer.mjs             pack dist/ (build it first)
 *   node scripts/consumer.mjs <tarball>   use a tarball already packed
 */

const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: 'inherit' })
const work = mkdtempSync(join(tmpdir(), 'rei-kit-consumer-'))

try {
  let tarball = process.argv[2] && resolve(process.argv[2])
  if (!tarball) {
    run('pnpm', ['pack', '--pack-destination', work], process.cwd())
    tarball = join(work, readdirSync(work).find((f) => f.endsWith('.tgz')))
  }

  const app = join(work, 'app')
  cpSync('fixtures/consumer', app, {
    recursive: true,
    filter: (src) => !/node_modules|dist/.test(src),
  })
  run('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error'], app)
  run('npm', ['install', '--no-audit', '--no-fund', '--loglevel=error', tarball], app)
  run('npm', ['run', 'build'], app)
  run('npm', ['run', 'verify'], app)
} finally {
  rmSync(work, { recursive: true, force: true })
}
