import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { describe, expect, it } from 'vitest'

/* `scripts/api.mjs` is what stops a breaking change from shipping as a
   minor. Its rules are proven here by breaking each one on purpose; the
   comparison against the real package runs in `pnpm check`. */
const { compare, needed, bump } = (await import(
  /* @vite-ignore */ pathToFileURL(resolve('scripts/api.mjs')).href
)) as {
  compare: (a: unknown, b: unknown) => { kind: string; what: string }[]
  needed: (diff: { kind: string }[]) => string
  bump: (from: string, to: string) => string
}

const base = {
  exports: ['.', './tokens.css'],
  runtime: { '.': { BaseButton: 'object', useTheme: 'function' } },
  types: { '.': ['Material'] },
  components: {
    BaseButton: {
      props: { size: { required: false, type: "'sm' | 'md'" } },
      emits: ['click'],
      slots: ['default'],
    },
  },
  tokens: ['--color-primary'],
}
const edit = (fn: (s: typeof base) => void) => {
  const copy = structuredClone(base)
  fn(copy)
  return copy
}
const kinds = (after: typeof base) => compare(base, after).map((d) => d.kind)

describe('the API guard', () => {
  it('sees nothing when nothing moved', () => {
    expect(compare(base, structuredClone(base))).toEqual([])
  })

  it.each([
    ['an export', (s: typeof base) => delete (s.runtime['.'] as Record<string, string>).useTheme],
    ['a type', (s: typeof base) => (s.types['.'] = [])],
    ['an entry in the exports map', (s: typeof base) => s.exports.pop()],
    ['a token', (s: typeof base) => (s.tokens = [])],
    ['a prop', (s: typeof base) => (s.components.BaseButton.props = {} as never)],
    ['an emit', (s: typeof base) => (s.components.BaseButton.emits = [])],
    ['a slot', (s: typeof base) => (s.components.BaseButton.slots = [])],
    ['a component', (s: typeof base) => (s.components = {} as never)],
  ])('calls removing %s breaking', (_, fn) => {
    expect(kinds(edit(fn))).toContain('breaking')
  })

  it('calls a prop that became required, or a new required prop, breaking', () => {
    expect(kinds(edit((s) => (s.components.BaseButton.props.size.required = true)))).toEqual([
      'breaking',
    ])
    expect(
      kinds(
        edit(
          (s) =>
            ((s.components.BaseButton.props as never as Record<string, unknown>).to = {
              required: true,
              type: 'string',
            }),
        ),
      ),
    ).toEqual(['breaking'])
  })

  it('shows a changed prop type for review, and an addition as an addition', () => {
    expect(
      kinds(edit((s) => (s.components.BaseButton.props.size.type = "'sm' | 'md' | 'lg'"))),
    ).toEqual(['changed'])
    expect(kinds(edit((s) => s.tokens.push('--color-new')))).toEqual(['added'])
  })

  it('demands a major for a break, a minor for an addition', () => {
    expect(needed([{ kind: 'breaking' }, { kind: 'added' }])).toBe('major')
    expect(needed([{ kind: 'added' }])).toBe('minor')
    expect(needed([{ kind: 'changed' }])).toBe('patch')
    expect(needed([])).toBe('patch')
  })

  it('reads the bump between two versions', () => {
    expect(bump('4.7.0', '5.0.0')).toBe('major')
    expect(bump('4.7.0', '4.8.0')).toBe('minor')
    expect(bump('4.7.0', '4.7.1')).toBe('patch')
    expect(bump('4.7.0', '4.7.0')).toBe('none')
    expect(bump('4.7.0', '4.6.9')).toBe('none')
  })
})
