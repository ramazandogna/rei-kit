import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { afterEach, describe, expect, it } from 'vitest'

import {
  MATERIALS,
  PALETTES,
  applyMaterial,
  applyPalette,
  isMaterial,
  isPaletteName,
} from '../index'
// @ts-expect-error -- a plain .mjs build script, imported for its measurements
import { PAIRINGS, contrast, failures } from '../../scripts/build-palettes.mjs'

/**
 * The appearance layer: materials, palettes, and the rule underneath both.
 *
 * Three axes — colour, material, motion — changed independently, which only
 * works while no component carries a value that belongs to one of them. The
 * tests here are mostly about keeping that true.
 */

const read = (path: string) => readFileSync(path, 'utf8')

afterEach(() => {
  delete document.documentElement.dataset['material']
  delete document.documentElement.dataset['palette']
})

describe('no component carries a colour of its own', () => {
  /* The rule in AGENTS.md, which was only ever written down. PriceCard broke
     it with four hand-picked hex values that could not follow a palette, and
     a test asserting those very values kept them in place. */
  const EXEMPT: Record<string, string> = {
    // Google's brand guidelines require its own four colours on its mark.
    'GoogleButton.vue': 'the Google mark',
  }

  const files = ['src/components', 'src/app', 'src/web', 'src/pwa', 'src/motion'].flatMap((dir) =>
    readdirSync(dir)
      .filter((f) => f.endsWith('.vue'))
      .map((f) => `${dir}/${f}`),
  )

  it.each(files)('%s', (file) => {
    const name = file.split('/').pop()!
    if (EXEMPT[name]) return

    const code = read(file)
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')

    expect(code.match(/#[0-9a-f]{3,8}\b/gi) ?? []).toEqual([])
  })

  /*
   * The other half of the same rule, and the one that had only ever been
   * written down.
   *
   * `text-white` on a filled role is not a colour a palette can follow. It
   * is also wrong today: white on the kit's own warning measured 2.3:1,
   * which is why `on-warning` is dark. A palette with a light primary sets
   * its `on-primary` dark and every component follows — unless a component
   * spelled the colour out, in which case it follows nothing and there is
   * nothing on screen to say so.
   */
  it.each(files)('%s writes text-on-*, not the colour itself', (file) => {
    const code = read(file)
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')

    expect(code.match(/\btext-(white|black)\b/g) ?? []).toEqual([])
  })

  /*
   * The same rule, one axis over.
   *
   * A radius is a role here — `cell`, `control`, `card`, `shell` — for the
   * reason a colour is: an app redefines the token and every corner in the
   * kit follows. Four components wrote `rounded-xl` for the same shape, an
   * icon tile inside a card, which is Tailwind's 12px and not any of this
   * kit's radii. Nothing was visibly wrong until an app set
   * `--radius-card: 0` and got square cards holding rounded tiles, with no
   * way to find out why.
   *
   * `rounded-full` is allowed and is not an exception: a circle is a shape
   * rather than a size. A control drawn as a pill takes `rounded-pill`
   * (`--radius-pill`), which a material may square off, as brutal does.
   */
  /*
   * A surface is painted with a surface utility, not with its parts.
   *
   * `bg-surface` sets a colour. The `surface` and `control` utilities set the
   * colour, the border width, the depth and the backdrop — and those four are
   * what a material redefines, so an element wearing the ground alone looks
   * right in `quiet` and ignores the other three. Nothing can see it from the
   * source: both spellings render and both follow the palette.
   *
   * The rule was written in `AGENTS.md` and enforced nowhere, and it was
   * being broken in three consuming apps and in two components here —
   * `SegmentedControl`, whose selected segment never grew `brutal`'s edge
   * while every control beside it did, and `TourShell`, whose frame took the
   * page's colour and left its backdrop behind.
   *
   * Only a **ground** counts. `border-hair` on its own is a divider, which is
   * what that token is for, and `bg-muted` is a tinted fill — reading those
   * as faults would report every hairline in the kit, and a check that cries
   * wolf is one nobody reads. The first draft of this did, and passed only
   * because `BaseCard` spells its divider `border-hair/70`.
   */
  it.each(files)('%s paints a surface with the utility, not its ground', (file) => {
    const GROUNDS = ['bg-surface', 'bg-canvas']
    const SURFACES = ['surface', 'surface-raised', 'surface-overlay', 'control', 'canvas']

    const source = read(file)
    const markup = source.includes('<style') ? source.slice(0, source.indexOf('<style')) : source
    const bare: string[] = []

    for (const tag of markup.match(/<[a-zA-Z][^>]*>/g) ?? []) {
      /* Decorative elements are exempt for the same reason they are exempt
         from the contrast rule: nobody reads a surface off them. */
      if (tag.includes('aria-hidden')) continue

      /* Tokenised rather than searched as text: `rounded-control` contains
         the word `control`, and reading it as one is how the first version
         of this scan cleared the very component it was written for. */
      const classes = new Set(
        [...tag.matchAll(/:?class="([^"]*)"/g)].flatMap(
          ([, value]) => value!.match(/[a-z0-9:/[\]().-]+/g) ?? [],
        ),
      )

      const ground = GROUNDS.filter((name) => classes.has(name))
      if (ground.length && !SURFACES.some((name) => classes.has(name))) bare.push(ground.join(' '))
    }

    expect(bare).toEqual([])
  })

  it.each(files)('%s reaches for a radius role, not a raw size', (file) => {
    const code = read(file)
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')

    const ROLES = ['cell', 'control', 'card', 'shell', 'pill', 'full', 'none']
    /* An arbitrary value is read whole, brackets and all, so that one built
       from a token — `rounded-t-[calc(var(--radius-shell)-2px)]`, which is a
       sheet nesting inside the shell it sits in — passes, while the `28px`
       it replaced does not. */
    const raw = (code.match(/\brounded(?:-[trbles]{1,2})?-(?:\[[^\]]*\]|[a-z0-9]+)/g) ?? []).filter(
      (utility) =>
        !ROLES.some((role) => utility.endsWith(`-${role}`)) && !utility.includes('var(--radius-'),
    )

    expect(raw).toEqual([])
  })
})

/**
 * A role is never written on a wash of itself.
 *
 * `bg-positive/12` with `text-positive` is the obvious way to build a
 * coloured badge and it is unreadable by construction: a twelve per cent
 * wash of a colour over a surface is still nearly that surface, so the pair
 * lands between 1.5 and 4.3 to one depending on the palette. It shipped in
 * `BaseBadge`, `BaseChip` and `BaseListbox` and nothing caught it — the
 * palette numbers compare token against token and the wash is neither, and
 * the jsdom audit has contrast switched off because there is no layout.
 *
 * The answer the kit settled on is `text-ink` on the wash, with the role
 * carrying the ground and the edge. This is the check that keeps it there,
 * because the wrong version is the one that looks right in a diff.
 */
describe('no role is written on a wash of itself', () => {
  const ROLES = ['primary', 'accent', 'positive', 'negative', 'warning']

  const files = ['src/components', 'src/app', 'src/web', 'src/pwa', 'src/motion'].flatMap((dir) =>
    readdirSync(dir)
      .filter((f) => f.endsWith('.vue'))
      .map((f) => `${dir}/${f}`),
  )

  it.each(files)('%s', (file) => {
    const code = read(file)
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')

    const offences: string[] = []

    /* Whole opening tags rather than bare class attributes, so an element
       that is `aria-hidden` can be left alone: a decorative icon in a
       tinted circle is not text and WCAG does not measure it. */
    const tags = [...code.matchAll(/<[a-zA-Z][^>]*>/g)].map(([tag]) => tag)

    /* And the class lists that never appear in a tag, because the component
       keeps them in a tone map and binds it — which is how `BaseBadge`
       carried this fault while a scan of its template saw nothing.
 
       A map is read through one indirection (`const skin = computed(() =>
       TONES[tone])`, then `:class="skin"`), so the binding is followed one
       step to find the element it lands on. That is what tells a badge's
       tones from an alert's marks: the marks go on an `aria-hidden` span,
       and a decorative icon in a tinted circle is not text. */
    const script = code.slice(0, code.indexOf('</script>') + 1)

    const literals = [...script.matchAll(/const (\w+) = \{([^}]*)\}/g)].flatMap(([, map, body]) => {
      const bound = new RegExp(`const (\\w+) = computed\\(\\(\\) => ${map}\\[`).exec(script)?.[1]
      const target = bound
        ? tags.find((tag) => new RegExp(`:class="[^"]*\\b${bound}\\b`).test(tag))
        : undefined

      if (target?.includes('aria-hidden="true"')) return []

      return [...body.matchAll(/'([^']*)'|"([^"]*)"/g)].map(
        ([, single, double]) => single ?? double ?? '',
      )
    })

    for (const role of ROLES) {
      const wash = new RegExp(`\\bbg-${role}/\\d`)
      const words = new RegExp(`\\btext-${role}\\b`)

      for (const tag of tags) {
        if (tag.includes('aria-hidden="true"')) continue
        if (wash.test(tag) && words.test(tag)) {
          offences.push(`bg-${role}/… with text-${role} — write text-ink on the wash`)
        }
      }

      for (const literal of literals) {
        if (wash.test(literal) && words.test(literal)) {
          offences.push(`bg-${role}/… with text-${role} — write text-ink on the wash`)
        }
      }

      /* And the stylesheet form, rule by rule, carrying its selector so the
         same `aria-hidden` exemption applies: a class used only on a
         decorative icon is not text either.

         The `color:` has to start a declaration. Without that anchor,
         `border-color: var(--color-…)` matches on its own tail — two of the
         three this found the first time it ran were exactly that. */
      for (const [, selector, body] of code.matchAll(/([.#][\w-][^{}]*?)\{([^{}]*)\}/g)) {
        const washed = new RegExp(`background:[^;]*color-mix\\([^;]*--color-${role}\\b`).test(body)
        const written = new RegExp(`(?:^|[;{])\\s*color:\\s*var\\(--color-${role}\\)`).test(body)
        if (!washed || !written) continue

        const names = [...selector.matchAll(/\.([\w-]+)/g)].map(([, name]) => name)
        const decorative = names.some((name) =>
          tags.some((tag) => tag.includes(name) && tag.includes('aria-hidden="true"')),
        )
        if (decorative) continue

        offences.push(`a --color-${role} wash written in --color-${role} — use --color-ink`)
      }
    }

    expect([...new Set(offences)]).toEqual([])
  })
})

describe('palettes', () => {
  it('ship ten, each with both modes and a four-colour swatch', () => {
    expect(PALETTES).toHaveLength(10)
    for (const palette of PALETTES) {
      expect(palette.swatch).toHaveLength(4)
      expect(Object.keys(palette.light)).toEqual(Object.keys(palette.dark))
    }
  })

  it('clear WCAG AA on every pairing, in both modes', () => {
    /* 4.5:1 for text, 3:1 for the primary as a control. A palette that fails
       one pairing in one mode does not ship — which caught seven in Nord,
       Solarized, Gruvbox, Tokyo Night and Rosé Pine as their official values
       came in, every one fixed by the smallest nudge that clears the line. */
    expect(failures(PALETTES)).toEqual([])
  })

  it('choose the on-colour by measurement, not by habit', () => {
    // Solarized's yellow wants dark text, its blue wants white; nobody had to
    // decide that, which is the point.
    for (const palette of PALETTES) {
      for (const mode of ['light', 'dark'] as const) {
        const roles = palette[mode]
        expect(contrast(roles.onWarning, roles.warning)).toBeGreaterThanOrEqual(4.5)
      }
    }
    expect(PAIRINGS.length).toBeGreaterThan(5)
  })

  it('are generated from the source, and the generated files are current', () => {
    // A stale stylesheet would ship values the contrast test never saw.
    const before = [read('src/styles/palettes.css'), read('src/palettes/palettes.generated.json')]
    execFileSync('node', ['scripts/build-palettes.mjs'])
    const after = [read('src/styles/palettes.css'), read('src/palettes/palettes.generated.json')]

    expect(after).toEqual(before)
  })

  it('include the tokens’ own palette, value for value', () => {
    /* `rei` is what an app gets with no attribute at all. If tokens.css and the
       palette drifted, choosing "Rei" in a picker would change the colours of
       an app that was already on Rei. */
    const tokens = read('src/styles/tokens.css')
    const rei = PALETTES.find((p) => p.name === 'rei')!
    const kebab = (k: string) => k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
    const block = (open: string) => {
      const i = tokens.indexOf(open)
      return tokens.slice(i, tokens.indexOf('}', i))
    }

    // Light: the grounds live in @theme, the filled roles in the layer.
    const light = block('@theme static {') + block(':where(:root) {')
    for (const [key, value] of Object.entries(rei.light)) {
      expect(light).toContain(`--color-${kebab(key)}: ${value};`)
    }

    // Dark: grounds in .dark, filled roles in :where(.dark) — every role that
    // differs from light has to be answered in one of them.
    const dark = block('\n.dark {') + block(':where(.dark) {')
    for (const [key, value] of Object.entries(rei.dark)) {
      if (value === rei.light[key as keyof typeof rei.light]) continue
      expect(dark).toContain(`--color-${kebab(key)}: ${value};`)
    }
  })

  it('let an app’s own brand win in both modes', () => {
    /* The filled roles are declared at zero specificity inside the theme layer.
       Written as a plain `.dark` rule they beat every app's @theme in the dark,
       and an app that rebranded its primary switched to dark mode and got
       Rei's blue — two consumers' own contract tests caught it pre-release. */
    const tokens = read('src/styles/tokens.css')
    const plainDark = tokens.slice(tokens.indexOf('\n.dark {'))
    const plainDarkBlock = plainDark.slice(0, plainDark.indexOf('}'))

    for (const role of ['primary', 'accent', 'positive', 'negative', 'warning']) {
      expect(plainDarkBlock).not.toContain(`--color-${role}:`)
      expect(plainDarkBlock).not.toContain(`--color-on-${role}:`)
    }
    expect(tokens).toContain('@theme reference {')
    expect(tokens).toContain(':where(.dark) {')
  })

  it('switch by attribute, and the default removes it', () => {
    applyPalette('nord')
    expect(document.documentElement.dataset['palette']).toBe('nord')

    applyPalette('rei')
    expect(document.documentElement.dataset['palette']).toBeUndefined()

    expect(isPaletteName('dracula')).toBe(true)
    expect(isPaletteName('comic-sans')).toBe(false)
  })
})

describe('materials', () => {
  const DEPTHS = ['--shadow-card', '--shadow-raised', '--shadow-overlay', '--shadow-control']

  it.each(MATERIALS.filter((m) => m !== 'quiet'))('%s redefines every depth', (material) => {
    // A material that forgot one level would leave that level quiet inside an
    // otherwise brutalist page — the one card that looks like it came from a
    // different app.
    const css = read(`src/styles/materials/${material}.css`)

    for (const depth of DEPTHS) expect(css).toContain(depth)
  })

  it('can restore quiet inside another material, with the defaults exactly', () => {
    /* quiet.css re-declares what tokens.css already says, so a quiet region
       can sit inside a glass page. Copied values drift unless something checks
       them, and a stale copy would make "quiet" mean last year's quiet. */
    const flat = (s: string) => s.replace(/\s+/g, ' ')
    const tokens = flat(read('src/styles/tokens.css'))
    const quiet = read('src/styles/materials/quiet.css')

    const decls = [...quiet.matchAll(/(--[a-z-]+):\s*([^;]+);/g)]
    expect(decls.length).toBeGreaterThan(15)

    for (const [, name, value] of decls) {
      expect(tokens).toContain(`${name}: ${flat(value!).trim()};`)
    }
  })

  it('bundles every material in materials.css', () => {
    const bundle = read('src/styles/materials.css')

    for (const material of MATERIALS.filter((m) => m !== 'quiet')) {
      expect(bundle).toContain(`./materials/${material}.css`)
    }
  })

  it('never blurs by default', () => {
    /* Any backdrop-filter, blur(0) included, turns an element into the
       containing block for its fixed descendants. Only a material that
       actually blurs should pay for that. */
    expect(read('src/styles/tokens.css')).toContain('--surface-backdrop: none;')
  })

  it('gives glass a way out for readers who asked for less transparency', () => {
    expect(read('src/styles/materials/glass.css')).toContain('prefers-reduced-transparency')
  })

  it('switches by attribute, and quiet removes it', () => {
    applyMaterial('glass')
    expect(document.documentElement.dataset['material']).toBe('glass')

    applyMaterial('quiet')
    expect(document.documentElement.dataset['material']).toBeUndefined()

    expect(isMaterial('brutal')).toBe(true)
    expect(isMaterial('skeuomorphic')).toBe(false)
  })
})

describe('depth reaches every component', () => {
  it('is never read through a frozen shadow utility', () => {
    /* Tailwind builds a theme shadow's utility by inlining its value, so a
       `shadow-control` class stays quiet's shadow whatever the material says.
       The brutalist buttons shipped flat for exactly this reason on the first
       try, while every card beside them had its hard offset. Only the runtime
       form -- `shadow-(--shadow-control)` -- reaches the material. */
    const files = ['src/components', 'src/app', 'src/web', 'src/pwa', 'src/motion'].flatMap((dir) =>
      readdirSync(dir)
        .filter((f) => f.endsWith('.vue'))
        .map((f) => read(`${dir}/${f}`)),
    )

    const frozen = files
      .join('\n')
      .match(/(?<![-(\w])shadow-(control-pressed|control|card|raised|overlay)\b(?!\))/g)

    expect(frozen ?? []).toEqual([])
    expect(
      read('src/styles/tokens.css').slice(0, read('src/styles/tokens.css').indexOf(':root {')),
    ).not.toContain('--shadow-card')
  })
})

describe('motion', () => {
  it('lives in tokens rather than in components', () => {
    /* Ten durations and a cubic-bezier pasted into eight files is how a
       material could not have reached the motion at all. */
    const files = ['src/components', 'src/app', 'src/web', 'src/motion'].flatMap((dir) =>
      readdirSync(dir)
        .filter((f) => f.endsWith('.vue'))
        .map((f) => read(`${dir}/${f}`)),
    )

    const pasted = files.join('\n').match(/cubic-bezier\(/g) ?? []
    expect(pasted).toEqual([])
  })

  it('stops for a reader who asked it to', () => {
    expect(read('src/styles/tokens.css')).toMatch(
      /prefers-reduced-motion: reduce[\s\S]*--duration-fast: 0ms/,
    )
  })
})

describe('every radius a component reads is declared', () => {
  /* `--radius-pill` was set only by brutal. BackToTop and PageContents read
     it with no fallback, so in every other material the value was invalid
     and their pills drew square. A role nobody declares fails silently. */
  it('declares each `--radius-*` used in src in tokens.css', () => {
    const tokens = read('src/styles/tokens.css')
    const declared = new Set([...tokens.matchAll(/(--radius-[\w-]+)\s*:/g)].map((m) => m[1]))
    const source = (dir: string): string[] =>
      readdirSync(dir, { recursive: true, encoding: 'utf8' })
        .filter((f) => /\.(vue|css|ts)$/.test(f) && !f.includes('__tests__'))
        .map((f) => read(`${dir}/${f}`))
    const used = new Set(
      source('src').flatMap((code) =>
        [...code.matchAll(/var\((--radius-[\w-]+)/g)].map((m) => m[1]),
      ),
    )

    expect([...used].filter((name) => !declared.has(name))).toEqual([])
  })
})
