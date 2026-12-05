import { DOC_PAGES } from './docs.ts'
import en, { type Messages } from './i18n/en/index.ts'
import { LOCALES, splitLocale, type SiteLocale } from './i18n/locales.ts'

/**
 * Title, description and breadcrumb for every route that is not a component
 * page, in every language. One table, read twice: by the router at runtime
 * (`head.ts`) and by `scripts/prerender-docs.mjs`, which writes the same
 * words into the static `index.html` each route is served from. Plain data
 * and erasable TypeScript only, so Node can import it without a build step.
 */
export const SITE_URL = 'https://rei-kit.vercel.app/'

export interface RouteMeta {
  /** Path relative to the site root, without a leading slash: '' for home, 'tr/themes' in Turkish. */
  path: string
  title: string
  description: string
  /** Visible label for the breadcrumb; home is implied. */
  crumbs: { name: string; path: string }[]
}

const join = (prefix: string, path: string) => [prefix, path].filter(Boolean).join('/')

/** Every localized route's head, in one language. */
export function routeMetas(dict: Messages = en, prefix = ''): RouteMeta[] {
  const at = (path: string) => join(prefix, path)
  return [
    { path: prefix, ...dict.meta.home, crumbs: [] },
    {
      path: at('components'),
      title: dict.meta.components.title,
      description: dict.meta.components.description,
      crumbs: [{ name: dict.meta.components.crumb, path: at('components') }],
    },
    {
      path: at('themes'),
      title: dict.meta.themes.title,
      description: dict.meta.themes.description,
      crumbs: [{ name: dict.meta.themes.crumb, path: at('themes') }],
    },
    ...DOC_PAGES.map((doc): RouteMeta => {
      const words = dict.docsPages[doc.slug] ?? en.docsPages[doc.slug]!
      return {
        path: at(`docs/${doc.slug}`),
        title: dict.meta.docs.title(words.title),
        description: dict.meta.docs.description(words.summary),
        crumbs: [
          { name: dict.meta.docs.crumb, path: at('docs/install') },
          { name: words.title, path: at(`docs/${doc.slug}`) },
        ],
      }
    }),
  ]
}

export const STATIC_META: RouteMeta[] = routeMetas(en)
export const HOME_META: RouteMeta = STATIC_META[0]!

export const NOT_FOUND_META: RouteMeta = {
  path: '404',
  ...en.meta.notFound,
  crumbs: [],
}

/** `path` with or without slashes, e.g. '/tr/docs/motion'. */
export function metaForPath(path: string, dict: Messages = en): RouteMeta | undefined {
  const { locale, rest } = splitLocale(`/${path.replace(/^\/+|\/+$/g, '')}`)
  let clean = join(locale.prefix, rest.replace(/^\/+|\/+$/g, ''))
  if (clean === join(locale.prefix, 'docs')) clean = join(locale.prefix, 'docs/install')
  return routeMetas(dict, locale.prefix).find((m) => m.path === clean)
}

/** The same route in every language, for `hreflang`: `path` is the English one ('' for home). */
export function alternates(path: string): { hreflang: string; href: string }[] {
  const url = (l: SiteLocale) => {
    const p = join(l.prefix, path)
    return p ? `${SITE_URL}${p}/` : SITE_URL
  }
  return [
    ...LOCALES.map((l) => ({ hreflang: l.code, href: url(l) })),
    { hreflang: 'x-default', href: url(LOCALES[0]!) },
  ]
}
