import { ref, shallowRef } from 'vue'

import en, { type Messages } from './en/index.ts'
import {
  DEFAULT_LOCALE,
  detectLocale,
  localeByCode,
  localizePath,
  type LocaleCode,
} from './locales.ts'

export type { Messages }
export * from './locales.ts'

/**
 * The site's words in the reader's language.
 *
 * English is bundled; every other language is its own chunk, fetched when a
 * route asks for it, so a reader in English never downloads Japanese. Each
 * dictionary is typed as `Messages`, which makes a missing or misnamed key a
 * type error rather than an English word in the middle of a Korean page.
 *
 * Templates read `m.<area>.<key>`: plain properties, so the editor completes
 * them and a rename is a refactor rather than a search through strings.
 */
const LOADERS: Record<Exclude<LocaleCode, 'en'>, () => Promise<{ default: Messages }>> = {
  tr: () => import('./tr/index.ts'),
  ja: () => import('./ja/index.ts'),
  ru: () => import('./ru/index.ts'),
  ko: () => import('./ko/index.ts'),
  fr: () => import('./fr/index.ts'),
  'zh-Hans': () => import('./zh-Hans/index.ts'),
}

const cache = new Map<LocaleCode, Messages>([['en', en]])

export const locale = ref<LocaleCode>(DEFAULT_LOCALE)
export const m = shallowRef<Messages>(en)

export async function setLocale(code: LocaleCode): Promise<void> {
  let dictionary = cache.get(code)
  if (!dictionary) {
    dictionary = (await LOADERS[code as Exclude<LocaleCode, 'en'>]()).default
    cache.set(code, dictionary)
  }
  locale.value = code
  m.value = dictionary
  if (typeof document !== 'undefined') document.documentElement.lang = code
}

/** A site path in the current language: `lp('/docs')` is `/tr/docs` in Turkish. */
export const lp = (path: string): string => localizePath(path, locale.value)

/* The reader's own choice, kept per browser. Only the switcher writes it: a
   language arrived at by a link is that link's, not a preference. */
const CHOICE_KEY = 'rei-kit-docs-locale'

export function storedChoice(): LocaleCode | undefined {
  try {
    return localeByCode(localStorage.getItem(CHOICE_KEY))?.code
  } catch {
    return undefined
  }
}

export function rememberChoice(code: LocaleCode): void {
  try {
    localStorage.setItem(CHOICE_KEY, code)
  } catch {
    // Storage refused: the choice holds for this visit.
  }
}

/** The language to open in when the URL does not name one. */
export function preferredLocale(): LocaleCode {
  const chosen = storedChoice()
  if (chosen) return chosen
  if (typeof navigator === 'undefined') return DEFAULT_LOCALE
  return detectLocale(navigator.languages ?? [navigator.language])?.code ?? DEFAULT_LOCALE
}
