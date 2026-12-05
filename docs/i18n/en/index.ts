import chrome from './chrome.ts'
import docsBody from './docs-body.ts'
import docsPages from './docs-pages.ts'
import home from './home.ts'
import meta from './meta.ts'
import pages from './pages.ts'
import sections from './sections.ts'

/**
 * English, the source every other dictionary translates. Adding an area:
 * a file beside this one, imported here, and the same file in each language.
 *
 * - `chrome`: header, footer, tab bar, appearance dock, search, 404, code blocks
 * - `meta`: titles, descriptions, breadcrumbs, the crawler copy
 * - `home`: the home page's own sections and FAQ
 * - `sections`: blocks shown on the home page and in the docs (axes, looks, motion, override, new, getting started)
 * - `pages`: catalogue, themes and component page chrome, prop table, stage
 * - `docsPages`: each docs page's title, summary and section labels
 * - `docsBody`: the words of the docs pages and the conventions table
 */
const en = {
  chrome,
  meta,
  home,
  sections,
  pages,
  docsPages,
  docsBody,
}

export type Messages = typeof en

export default en
