import { describe, expect, it } from 'vitest'

import en from '../../docs/i18n/en/index'
import fr from '../../docs/i18n/fr/index'
import ja from '../../docs/i18n/ja/index'
import ko from '../../docs/i18n/ko/index'
import ru from '../../docs/i18n/ru/index'
import tr from '../../docs/i18n/tr/index'
import zh from '../../docs/i18n/zh-Hans/index'
import { LOCALES, detectLocale, localizePath, splitLocale } from '../../docs/i18n/locales'

/**
 * The docs site in seven languages. The types catch a missing key in a
 * dictionary written as an object; these catch the ones built from data
 * (the docs pages, the FAQ), and the routing rules a typo would break
 * silently: a Japanese reader sent to a Chinese page, a component page given
 * a prefix it has no copy under.
 */
const TRANSLATIONS = { tr, ja, ru, ko, fr, 'zh-Hans': zh }

/** Every leaf path, with what kind of value sits there. */
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value))
    return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))]
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => shape(v, path ? `${path}.${k}` : k))
  if (typeof value === 'function') return [`${path}:fn${value.length}`]
  return [`${path}:${typeof value}`]
}

describe('every language says everything English says', () => {
  it.each(Object.entries(TRANSLATIONS))('%s has the same keys, lists and arguments', (_, dict) => {
    expect(shape(dict)).toEqual(shape(en))
  })

  it('has a dictionary for every language the router knows', () => {
    expect(LOCALES.map((l) => l.code).sort()).toEqual(['en', ...Object.keys(TRANSLATIONS)].sort())
  })
})

describe('language in the URL', () => {
  it('reads the prefix, and English has none', () => {
    expect(splitLocale('/tr/docs/install').locale.code).toBe('tr')
    expect(splitLocale('/tr/docs/install').rest).toBe('/docs/install')
    expect(splitLocale('/zh-hans/').locale.code).toBe('zh-Hans')
    expect(splitLocale('/docs/install').locale.code).toBe('en')
    expect(splitLocale('/components').rest).toBe('/components')
  })

  it('moves a page between languages, but never gives a component page a prefix', () => {
    expect(localizePath('/docs/motion', 'ja')).toBe('/ja/docs/motion')
    expect(localizePath('/ja/docs/motion', 'en')).toBe('/docs/motion')
    expect(localizePath('/', 'ko')).toBe('/ko/')
    expect(localizePath('/c/BaseButton', 'fr')).toBe('/c/BaseButton')
  })

  it('opens in the first of the browser languages it speaks, and not in the wrong Chinese', () => {
    expect(detectLocale(['de-DE', 'ja-JP'])?.code).toBe('ja')
    expect(detectLocale(['zh-CN'])?.code).toBe('zh-Hans')
    expect(detectLocale(['zh-TW'])).toBeUndefined()
    expect(detectLocale(['de'])).toBeUndefined()
  })
})
