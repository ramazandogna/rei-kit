# Contributing to rei-kit

This file is for people changing the package. If you are using it, the
[README](./README.md) and [the documentation site](https://rei-kit.vercel.app/)
cover everything.

## Set up

You need Node `^22.18.0` or `>=24.12.0` and pnpm 10 (`corepack enable` picks the
version pinned in `package.json`).

```sh
pnpm install
pnpm docs        # the documentation site at http://localhost:5173
pnpm check       # everything CI runs; run it before every commit
```

## Commands

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `pnpm docs`       | The documentation site in dev mode                                   |
| `pnpm docs:build` | The site, built and prerendered into `dist-docs/` (what Vercel runs) |
| `pnpm dev`        | Rebuild the package on change, for a linked app                      |
| `pnpm build`      | Type-check, then build the package into `dist/`                      |
| `pnpm check`      | Format, lint, three type-checks, tests, build, public API and sizes  |
| `pnpm api:update` | Record an intended change to the public API in `api/surface.json`    |
| `pnpm consumer`   | Pack the tarball, install it into `fixtures/consumer` and build it   |
| `pnpm test:unit`  | Vitest in watch mode                                                 |
| `pnpm test:e2e`   | Build the site, then run the Playwright specs in `e2e/` against it   |
| `pnpm lint`       | oxlint, then ESLint, both with `--fix`                               |
| `pnpm format`     | Prettier over `src/` and `docs/`                                     |
| `pnpm palettes`   | Regenerate the palettes from `src/palettes/palettes.source.json`     |

## Where things are

| Path             | What it holds                                                                                                                |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `src/`           | The package. One folder per entry point: `components/` (`rei-kit`), `web/`, `app/`, `pwa/`, `motion/`, `supabase/`, `check/` |
| `src/styles/`    | All CSS: tokens, materials, palettes, shells, motion                                                                         |
| `src/__tests__/` | Vitest specs, including the guards that keep the public API, the docs and the copy honest                                    |
| `docs/`          | The documentation site (Vue + Vite), deployed to Vercel                                                                      |
| `docs/examples/` | One usage sample per component. Type-checked, shown on the site and copied into each export's JSDoc                          |
| `e2e/`           | Playwright specs against the built site: contrast, focus, direction, console, stored looks                                   |
| `scripts/`       | Node scripts that build, generate and measure: props, examples, palettes, prerender, size                                    |
| `bench/`         | The size benchmark against other Vue kits. Its `results.json` feeds the comparison on the site                               |
| `.github/`       | CI, the npm release, the consumer check, issue and PR templates                                                              |

Files ending in `.generated.json` are written by a script and committed so a fresh
clone type-checks. Do not edit them by hand.

## Adding a component

`pnpm check` names what is missing, but this is the list:

1. The component in the folder of its entry point, exported from that folder's
   `index.ts`, with a JSDoc comment on the export and on every prop.
2. Its name in `src/__tests__/public-api.spec.ts`.
3. A usage sample in `docs/examples/<Name>.vue`, then `pnpm docs:examples` to copy
   it into the JSDoc.
4. A behaviour test: what it does, not that it renders.
5. It follows [the conventions](https://rei-kit.vercel.app/docs/conventions/):
   `size`, `v-model`, `*Label` props for every built-in text, colour and radius
   roles instead of values.

## Design rules

The same rules hold in `src/` and in the docs site, because the site is the
first app built on the kit. A theme changes the look by changing a token;
a raw value in a component is a place where it cannot.

| Concern | Use                                                                                                                                                                | Not                                |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| Radius  | A role: `rounded-cell` (chips, keys), `rounded-control` (inputs, buttons), `rounded-card`, `rounded-shell` (sheets, stages), `rounded-pill` (pill-shaped controls) | `rounded-xl`, `border-radius: 8px` |
| Circle  | `rounded-full`, only for something that is a circle at every theme (a dot, an avatar)                                                                              | `rounded-full` on a pill control   |
| Colour  | A role token: `bg-surface`, `text-ink`, `text-ink-soft`, `bg-primary`, `text-on-primary`, `border-hair`                                                            | `text-white`, a hex value          |
| Spacing | The 4px grid, with the 2px half-steps Tailwind has (`1.5`, `2.5`, `3.5`). A bordered chip may take 1px off its padding so its outer box lands on the grid          | 5px, 7px, 9px of padding           |
| Type    | The site's scale (`--site-text-xs` … `--site-text-h1`); the kit's components inherit                                                                               | A new `font-size` per component    |
| Motion  | `--duration-*` and `--ease-*` in the kit, `--site-dur-*` and `--site-ease-*` in the site; all of them collapse under `prefers-reduced-motion`                      | A literal `300ms ease`             |
| Shadow  | `shadow-(--shadow-card)` and the other shadow tokens                                                                                                               | `shadow-lg`                        |

`src/__tests__/appearance.spec.ts` fails when a component reads a radius the
tokens do not declare.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/), one change per commit.

```
type(scope): what changed, in the imperative

Why it changed, when the subject cannot say it.
```

- **type**: `feat` (a new component, prop or behaviour), `fix`, `perf`,
  `refactor`, `docs` (the site or a Markdown file), `test`, `build`, `ci`,
  `chore`.
- **scope** (optional): the component or area — `feat(BaseTabs): …`,
  `fix(tokens): …`, `perf(docs): …`.
- The subject is lowercase, has no full stop and stays under about 72
  characters.
- A breaking change gets a `!` after the type and a `BREAKING CHANGE:` footer
  that says what an app has to do.
- Run `pnpm check` before committing; CI runs the same command and nothing
  else.

## Versions

rei-kit follows [Semantic Versioning](https://semver.org/). The only place a
version is written is `package.json`; the build passes it to the code as
`VERSION`, and the site's header shows its major (`v4`) while the footer shows
the full number.

| Release | When                                                                                                                                    |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| major   | An export, prop, slot, event or CSS custom property is removed or renamed, or a default changes so that a working app breaks            |
| minor   | Something is added: a component, a prop, a variant, a token. A visible change an app may want to know about also goes here, with a note |
| patch   | A fix that changes nothing an app relies on                                                                                             |

This is enforced, not remembered. `api/surface.json` records the public
surface of the built package: the exports map, every runtime and type export
of every entry, each component's props, emits and slots, and every token in
`tokens.css`. `pnpm api` (part of `check` and CI) fails on any difference
until it is recorded with `pnpm api:update`, so an API change is always a
visible diff in review. A breaking one (anything removed, a prop made
required) cannot be recorded until `package.json` is on a new major, and the
release workflow refuses a tag whose bump is smaller than the change since
the previous tag.

## Releasing

1. Write the release in `CHANGELOG.md` under `## <version> — <date>`: what
   changed and why, then `### Upgrading`: what an app has to do to take it
   ("Nothing." is an answer).
2. If a component's size could have moved, re-run the benchmark; the site and
   the README chart read it, and a test fails when it names another version:
   `pnpm build && cd bench && npm run bench && cd ..`
3. `pnpm version <major|minor|patch>`, then `git push --follow-tags`.

## CI and releases

| Workflow             | Runs on                 | Role                                                                                                                                                                                            |
| -------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci.yml`             | pull requests, `main`   | **The gate.** Job one: format, lint, three type-checks, tests, build, public API, size. Job two: `publint`, then the packed tarball installed into `fixtures/consumer`, type-checked and built. |
| `release.yml`        | a `v*` tag              | Calls `ci.yml`, checks the tag equals the version, the CHANGELOG section exists and the bump covers the API change; only then builds, packs, checks and publishes that tarball.                 |
| `consumer.yml`       | `main`, weekly, by hand | **Advisory.** The real apps built on the kit, run against the tarball. Never required; an unreachable repository or a lapsed token is a warning, not a failure.                                 |
| `pages-redirect.yml` | its own files changing  | Keeps the old GitHub Pages address redirecting to the site.                                                                                                                                     |

**Operating rules.**

- The two `ci.yml` jobs are required checks on `main`
  (`.github/rulesets/main.json`): a pull request whose checks fail cannot be
  merged. Only `v*` tags release, and only maintainers can push one
  (`.github/rulesets/release-tags.json`). Apply or update both with
  `gh api -X POST repos/ramazandogna/rei-kit/rulesets --input <file>`.
- The gate depends on nothing outside this repository: no other repository,
  no secret. Consumer-level coverage on every pull request comes from
  `fixtures/consumer`, which installs the tarball the way an app does.
- Publishing uses npm trusted publishing (OIDC, `id-token: write` on the
  publish job only) with provenance; there is no npm token to leak or
  expire. The publish job runs in the `npm` environment, where reviewers can
  be required in the repository settings.
- A failed check anywhere before `publish` means nothing is published.

## Not breaking the apps that use it

- **The public API record** (`api/surface.json`, `pnpm api`) catches a
  removed export, prop, emit, slot or token and ties it to a major version.
- **The public API test** lists every export by name, so removing one fails
  loudly.
- **The SSR test** (`src/__tests__/ssr.spec.ts`) renders every component in the
  Node environment, where there is no `document`.
- **The consumer fixture** (`fixtures/consumer`, `pnpm consumer`) installs the
  tarball npm would serve, imports every entry and stylesheet, type-checks
  its templates against the shipped declarations and builds for production.

## Taking part

Issues and pull requests are welcome at
[github.com/ramazandogna/rei-kit](https://github.com/ramazandogna/rei-kit). For
feedback, requests and suggestions, write to doganrmzn40[@]gmail[.]com.
