import chrome from './chrome.ts'
import docsPages from './docs-pages.ts'
import home from './home.ts'
import meta from './meta.ts'

/**
 * English, the source every other dictionary translates. Adding an area:
 * a file beside this one, imported here, and the same file in each language.
 */
const en = {
  chrome,
  meta,
  home,
  docsPages,
}

export type Messages = typeof en

export default en
