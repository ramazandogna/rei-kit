import type { Messages } from '../en/index.ts'
import chrome from './chrome.ts'
import docsBody from './docs-body.ts'
import docsPages from './docs-pages.ts'
import home from './home.ts'
import meta from './meta.ts'
import pages from './pages.ts'
import sections from './sections.ts'

const dict: Messages = { chrome, meta, home, sections, pages, docsPages, docsBody }

export default dict
