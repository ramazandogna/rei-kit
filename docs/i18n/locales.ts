/**
 * The languages the site is written in. Plain data, so the prerender script
 * imports the same list the router does.
 *
 * English is the source and lives at the root; every other language under
 * its own prefix (`/tr/`, `/zh-hans/`), so each has a URL a search engine
 * can rank and a reader can share. Component pages (`/c/<Name>`) are English
 * only: their words are the source's JSDoc, and six copies of them would be
 * six near-duplicates. They still speak the reader's language in the chrome.
 */
export interface SiteLocale {
  /** BCP 47, as `<html lang>` and `hreflang` want it. */
  code: 'en' | 'tr' | 'ja' | 'ru' | 'ko' | 'fr' | 'zh-Hans'
  /** The URL prefix, without slashes; '' for English. */
  prefix: string
  /** The language's own name for itself, for the switcher. */
  name: string
  /** What `navigator.languages` starts with for this one. */
  matches: string[]
}

export const LOCALES: readonly SiteLocale[] = [
  { code: 'en', prefix: '', name: 'English', matches: ['en'] },
  { code: 'tr', prefix: 'tr', name: 'Türkçe', matches: ['tr'] },
  { code: 'ja', prefix: 'ja', name: '日本語', matches: ['ja'] },
  { code: 'ru', prefix: 'ru', name: 'Русский', matches: ['ru'] },
  { code: 'ko', prefix: 'ko', name: '한국어', matches: ['ko'] },
  { code: 'fr', prefix: 'fr', name: 'Français', matches: ['fr'] },
  {
    code: 'zh-Hans',
    prefix: 'zh-hans',
    name: '简体中文',
    matches: ['zh-hans', 'zh-cn', 'zh-sg', 'zh'],
  },
]

export type LocaleCode = SiteLocale['code']

export const DEFAULT_LOCALE: LocaleCode = 'en'

/** The prefixes, as the router's param pattern wants them. */
export const PREFIX_PATTERN = LOCALES.filter((l) => l.prefix)
  .map((l) => l.prefix)
  .join('|')

export const localeByPrefix = (prefix: string | undefined): SiteLocale =>
  LOCALES.find((l) => l.prefix === (prefix ?? '').toLowerCase()) ?? LOCALES[0]!

export const localeByCode = (code: string | null | undefined): SiteLocale | undefined =>
  LOCALES.find((l) => l.code === code)

/** The first of the reader's languages the site speaks, if any. */
export function detectLocale(preferred: readonly string[]): SiteLocale | undefined {
  for (const tag of preferred) {
    const lower = tag.toLowerCase()
    // Traditional Chinese readers are not served by the simplified text.
    if (/^zh-(hant|tw|hk|mo)/.test(lower)) continue
    const found = LOCALES.find((l) =>
      l.matches.some((m) => lower === m || lower.startsWith(`${m}-`)),
    )
    if (found) return found
  }
  return undefined
}

/** Split `/tr/docs/install` into its locale and the path English would have. */
export function splitLocale(path: string): { locale: SiteLocale; rest: string } {
  const match = /^\/([^/]+)(\/.*)?$/.exec(path)
  const prefix = match?.[1]?.toLowerCase()
  const locale = LOCALES.find((l) => l.prefix && l.prefix === prefix)
  if (!locale) return { locale: LOCALES[0]!, rest: path || '/' }
  return { locale, rest: match?.[2] || '/' }
}

/** The same page in another language. Component pages have no prefix. */
export function localizePath(path: string, code: LocaleCode): string {
  const { rest } = splitLocale(path)
  const locale = localeByCode(code) ?? LOCALES[0]!
  if (!locale.prefix || rest.startsWith('/c/')) return rest
  return rest === '/' ? `/${locale.prefix}/` : `/${locale.prefix}${rest}`
}
