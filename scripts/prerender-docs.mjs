import { execSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'

/**
 * Static pages for a client-rendered gallery.
 *
 * The showcase is one Vite SPA, which means the file a crawler is served is
 * an empty `<div id="app">`: 716 bytes with no prose, no links and no
 * component names. Google renders JavaScript on a second, best-effort pass;
 * Bing, DuckDuckGo, every social unfurler and most of the crawlers that feed
 * an answer engine do not. And with `createMemoryHistory` the address bar
 * never changes, so there was no URL to rank for a single component even if
 * one of them had been read.
 *
 * So this runs after `vite build` and writes, from the two files the build
 * already generates:
 *
 * - one static page per component at `c/<Name>/`, with its summary, its real
 *   prop table as a `<table>` and its usage sample as `<pre>` — no
 *   JavaScript, so it is instant and indexable as-is,
 * - the list of every component name into the placeholder in `index.html`, so the
 *   shell a crawler gets before hydration names every part,
 * - `sitemap.xml`.
 *
 * Not a Vue SSR pass: the gallery mounts 22,800 nodes and renders four
 * materials of live demos, none of which belongs in a static document. What
 * a search needs is the words.
 */
const root = new URL('../', import.meta.url)
const out = fileURLToPath(new URL('./dist-docs/', root))
/* Two different things, and conflating them wrote a canonical URL that was
   wrong in every local build: `base` is the path assets are served from and
   changes between a local build and Pages, while the canonical origin is a
   fact about where this site lives and must not. */
const base = process.env['DOCS_BASE'] ?? '/'
const site = process.env['SHOWCASE_SITE'] ?? 'https://rei-kit.vercel.app/'

/* The route table the app itself uses for its head tags (plain TypeScript,
   which Node 22 imports natively), so the static file and the hydrated page
   carry the same title and description. */
const { STATIC_META, NOT_FOUND_META, HOME_META, routeMetas, alternates } = await import(
  new URL('./docs/head-meta.ts', root).href
)

/* Every language the site speaks, with its dictionary: the FAQ and h1 the
   app's home renders, so the static copy and the FAQPage JSON-LD say
   exactly what the hydrated page says, in the page's own language. */
const { LOCALES } = await import(new URL('./docs/i18n/locales.ts', root).href)
const dictionaries = new Map()
for (const locale of LOCALES) {
  const { default: dict } = await import(new URL(`./docs/i18n/${locale.code}/index.ts`, root).href)
  dictionaries.set(locale.code, dict)
}
const english = dictionaries.get('en')
const FAQ = english.home.faq
const { signHtml } = await import(new URL('./docs/signature.ts', root).href)
/* The rules every component follows, the same table the Conventions page shows. */
const { CONVENTIONS } = await import(new URL('./docs/conventions.ts', root).href)

const catalogue = JSON.parse(
  readFileSync(fileURLToPath(new URL('./docs/props.generated.json', root)), 'utf8'),
)
const examples = JSON.parse(
  readFileSync(fileURLToPath(new URL('./docs/examples.generated.json', root)), 'utf8'),
)

/* The summaries are written for an editor, where a backtick is code. There is
   no stylesheet in front of this one, so a backtick here is just a backtick. */
const plain = (value) => String(value).replaceAll('`', '')

const escape = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

/* The built shell's own module script and stylesheets, so a deep link to a
   stub boots the app: `createApp().mount('#app')` replaces the stub. */
const built = readFileSync(`${out}index.html`, 'utf8')
const assetTags = [
  ...built.matchAll(
    /<(?:script\b[^>]*type="module"[^>]*><\/script>|link\b[^>]*rel="(?:stylesheet|modulepreload)"[^>]*>)/g,
  ),
]
  .map((m) => m[0])
  .join('\n    ')

const themeScript = `<script>
      try {
        var t = localStorage.getItem('rei-theme')
        if (t === 'dark' || ((!t || t === 'system') && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark')
        /* Once per browser: a reader who opened the site before nord and
           glass were its defaults had the old ones stored and kept them. */
        if (localStorage.getItem('rei-site-defaults') !== '2') {
          localStorage.setItem('rei-palette', 'nord')
          localStorage.setItem('rei-material', 'glass')
          localStorage.setItem('rei-site-defaults', '2')
        }
        var p = localStorage.getItem('rei-palette')
        if (!p) localStorage.setItem('rei-palette', (p = 'nord'))
        if (p === 'rei') delete document.documentElement.dataset.palette
        else document.documentElement.dataset.palette = p
        var m = localStorage.getItem('rei-material')
        if (!m) localStorage.setItem('rei-material', (m = 'glass'))
        if (m === 'quiet') delete document.documentElement.dataset.material
        else document.documentElement.dataset.material = m
      } catch (error) {}
    </script>`

const absolute = (path) => (path ? `${site}${path}/` : site)

function breadcrumbs(crumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'rei-kit', path: '' }, ...crumbs].map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  }
}

/* `<` escaped so a summary can never close the script element. */
const ldJson = (graph) =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replaceAll(
    '<',
    '\\u003c',
  )

function propRows(props) {
  if (props.length === 0) return '<p>This component takes no props.</p>'

  const rows = props
    .map(
      (prop) =>
        `<tr><td><code>${escape(prop.name)}</code></td><td><code>${escape(prop.type)}</code></td><td>${
          prop.required ? 'yes' : escape(prop.default ?? '—')
        }</td><td>${escape(prop.description ?? '')}</td></tr>`,
    )
    .join('\n')

  return `<table><caption>Props</caption><thead><tr><th>Prop</th><th>Type</th><th>Required or default</th><th>What it is for</th></tr></thead><tbody>\n${rows}\n</tbody></table>`
}

function page(component) {
  const example = examples.find((item) => item.name === component.name)
  const url = `${site}c/${component.name}/`

  return `<!doctype html>
<html lang="en" data-palette="nord" data-material="glass">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escape(component.name)} — Vue 3 component — rei-kit</title>
    <meta name="description" content="${escape(plain(component.summary))} Accessible, typed and themed for Tailwind CSS 4. Import from ${escape(component.entry)}." />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escape(component.name)} — rei-kit" />
    <meta property="og:description" content="${escape(plain(component.summary))}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${site}og.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escape(component.name)} — rei-kit" />
    <meta name="twitter:description" content="${escape(plain(component.summary))}" />
    <script type="application/ld+json">
${ldJson([
  {
    '@type': 'SoftwareSourceCode',
    name: component.name,
    description: plain(component.summary),
    url,
    codeRepository: 'https://github.com/ramazandogna/rei-kit',
    programmingLanguage: ['TypeScript', 'Vue'],
    runtimePlatform: 'Vue 3',
    license: 'https://opensource.org/licenses/MIT',
    isPartOf: { '@type': 'SoftwareSourceCode', name: 'rei-kit', url: site },
    author: { '@type': 'Person', name: 'Ramazan Dogan' },
  },
  breadcrumbs([
    { name: 'Components', path: 'components' },
    { name: component.name, path: `c/${component.name}` },
  ]),
])}
    </script>
    ${themeScript}
    ${assetTags}
    <style>
      /* Everything is scoped to .stub: the app mounts into #app and replaces
         it, and none of this may outlive that. */
      body:has(.stub) { margin: 0; color: #0f2229; background: #f4faf8 }
      .stub { margin: 0 auto; max-width: 68rem; padding: 2rem 1.25rem 4rem; font-family: ui-sans-serif, system-ui, sans-serif; line-height: 1.6 }
      @media (prefers-color-scheme: dark) { body:has(.stub) { color: #e6f0ee; background: #07141a } .stub a { color: #5fb0c9 } .stub code, .stub pre { background: #102630 } .stub th, .stub td { border-color: #1c3945 } }
      .stub a { color: #26667f }
      .stub code, .stub pre { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background: #ffffff; border-radius: 6px }
      .stub code { padding: 0.1em 0.35em; font-size: 0.9em }
      .stub pre { padding: 1rem; overflow-x: auto; font-size: 0.8125rem }
      .stub table { width: 100%; border-collapse: collapse; font-size: 0.875rem }
      .stub caption { text-align: start; font-weight: 600; padding-block: 0.75rem }
      .stub th, .stub td { border-bottom: 1px solid #e1edea; padding: 0.5rem 0.6rem; text-align: start; vertical-align: top }
      .stub nav { font-size: 0.875rem; margin-bottom: 1.5rem }
    </style>
  </head>
  <body>
    <div id="app"><div class="stub">
    <nav aria-label="Breadcrumb"><a href="${site}">rei-kit</a> › <a href="${site}components/">Components</a> › ${escape(component.name)}</nav>
    <h1>${escape(component.name)}</h1>
    <p>${escape(plain(component.summary))}</p>
    <p>
      Import it from <code>${escape(component.entry)}</code>:
      <code>import { ${escape(component.name)} } from '${escape(component.entry)}'</code>
    </p>
    <p>
      <a href="${site}components/">Browse every component</a> in the live documentation, in four
      materials and ten palettes.
    </p>
    ${example ? `<h2>Usage</h2>\n    <pre><code>${escape(example.ts)}</code></pre>` : ''}
    <h2>Props</h2>
    ${propRows(component.props)}
    <h2>About rei-kit</h2>
    <p>
      rei-kit is an accessible Vue 3 and Tailwind CSS 4 component library: 123 components, themed by
      role rather than by colour on three independent axes — ten WCAG-checked palettes, four
      materials and light or dark, each switched with one attribute. Typed, tested, SSR-safe, no
      runtime dependencies, MIT.
    </p>
    <p>
      <code>pnpm add rei-kit</code> ·
      <a href="https://www.npmjs.com/package/rei-kit">rei-kit on npm</a> ·
      <a href="https://github.com/ramazandogna/rei-kit">Source on GitHub</a>
    </p>
    </div></div>
  </body>
</html>
`
}

for (const component of catalogue) {
  const dir = `${out}c/${component.name}/`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}index.html`, page(component))
}

/* The shell every crawler gets before hydration names every component, each
   one linking to its own static page. */
const shell = `${out}index.html`
/* Categories live in catalog.ts, which imports JSON and so cannot be loaded
   by Node directly; its GROUPS table is plain literals, read as text. */
const catalogSource = readFileSync(fileURLToPath(new URL('./docs/catalog.ts', root)), 'utf8')
const groupsBlock = catalogSource.slice(
  catalogSource.indexOf('const GROUPS'),
  catalogSource.indexOf('export const CATEGORIES'),
)
const byName = new Map(catalogue.map((c) => [c.name, c]))
const groups = [...groupsBlock.matchAll(/\[\s*'([^']+)',\s*\[([^\]]*)\]/g)].map(
  ([, name, list]) => ({
    name,
    items: [...list.matchAll(/'([^']+)'/g)].map((m) => byName.get(m[1])).filter(Boolean),
  }),
)
const filed = new Set(groups.flatMap((g) => g.items.map((c) => c.name)))
const unfiled = catalogue.filter((c) => !filed.has(c.name))
if (unfiled.length) groups.push({ name: 'More', items: unfiled })
const slug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const item = (component) =>
  `<li><a href="${base}c/${component.name}/">${escape(component.name)}</a> — ${escape(plain(component.summary))}</li>`
const list = groups
  .map(
    (g) =>
      `<h3 id="cat-${slug(g.name)}">${escape(g.name)} components</h3>\n        <ul>\n          ${g.items.map(item).join('\n          ')}\n        </ul>`,
  )
  .join('\n        ')

writeFileSync(
  shell,
  readFileSync(shell, 'utf8').replace(
    '<!-- prerender:components -->',
    `<section class="boot-index" id="components">\n        <h2>Components by category: all ${catalogue.length}</h2>\n        <p><a href="${base}components/">Browse the component catalog</a> · ${groups
      .map((g) => `<a href="#cat-${slug(g.name)}">${escape(g.name)}</a>`)
      .join(' · ')}</p>\n        ${list}\n        </section>`,
  ),
)

/* Home-only crawlable copy: the same claims the app's sections make, as
   headings a non-JS crawler can rank. Other routes drop the marker. */
function homeBlock(dict, prefix) {
  const c = dict.meta.crawl
  const at = (path) => `${base}${prefix ? `${prefix}/` : ''}${path}/`
  return `<section class="boot-index">
        <h2>${escape(c.whyTitle)}</h2>
        <p>${escape(c.why(catalogue.length))}</p>
        <h2>${escape(c.materialsTitle)}</h2>
        <p>${escape(c.materials)} <a href="${at('themes')}">${escape(c.materialsLink)}</a>.</p>
        <h2>${escape(c.palettesTitle)}</h2>
        <p>${escape(c.palettes)} <a href="${at('docs/theming')}">${escape(c.palettesLink)}</a>.</p>
        <h2>${escape(c.a11yTitle)}</h2>
        <p>${escape(c.a11y)} <a href="${at('docs/accessibility')}">${escape(c.a11yLink)}</a>.</p>
        <h2>${escape(c.installTitle)}</h2>
        <p>${escape(c.install)}</p>
        <h2>${escape(dict.home.faqTitle)}</h2>
        ${dict.home.faq.map((f) => `<h3>${escape(f.q)}</h3>\n        <p>${escape(f.a)}</p>`).join('\n        ')}
        </section>`
}

const faqLd = (dict, url, lang) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  inLanguage: lang,
  mainEntity: dict.home.faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

/* Each top-level route gets a real file, so Pages answers /components/,
   /themes/ and /docs/<slug>/ with a 200 and this route's own head, instead
   of the 404 fallback with the home page's title. The body is the same boot
   shell (the app replaces it on mount); only the crawler-facing h1 and the
   head tags change. */
const shellHtml = readFileSync(shell, 'utf8')

/* The route chunk is only requested once the entry has run and the router
   has resolved, a waterfall of two round trips on a slow link. Preloading it
   (and its static imports, CSS included) from the HTML lets it download in
   parallel with the entry. */
const manifest = JSON.parse(readFileSync(`${out}.vite/manifest.json`, 'utf8'))
function preloadsFor(page) {
  const key = `pages/${page}.vue`
  if (!manifest[key]) return ''
  const seen = new Set()
  const js = []
  const css = new Set()
  const walk = (id) => {
    if (seen.has(id) || manifest[id]?.isEntry) return
    seen.add(id)
    const chunk = manifest[id]
    js.push(chunk.file)
    for (const file of chunk.css ?? []) css.add(file)
    for (const dep of chunk.imports ?? []) walk(dep)
  }
  walk(key)
  const already = (file) => shellHtml.includes(`${base}${file}`)
  return [
    ...[...css]
      .filter((f) => !already(f))
      .map((f) => `<link rel="preload" as="style" crossorigin href="${base}${f}">`),
    ...js
      .filter((f) => !already(f))
      .map((f) => `<link rel="modulepreload" crossorigin href="${base}${f}">`),
  ].join('\n    ')
}
const PAGE_FOR = { '': 'HomePage', components: 'CatalogPage', themes: 'ThemesPage' }
const pageFor = (path) => PAGE_FOR[path] ?? (path.startsWith('docs') ? 'DocsPage' : undefined)

/* `locale` and `english` (the route's path in English, '' for home) are
   given for a page that exists in every language: it gets its lang, its
   hreflang set, and its home copy in its own words. */
function withHead(html, meta, { noindex = false, locale = LOCALES[0], english: en = null } = {}) {
  const dict = dictionaries.get(locale.code)
  const url = absolute(meta.path)
  const title = escape(meta.title)
  const description = escape(meta.description)
  const englishPath = en ?? meta.path
  const preload = pageFor(englishPath) ? preloadsFor(pageFor(englishPath)) : ''
  const hreflang =
    en === null
      ? ''
      : alternates(en)
          .map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
          .join('\n    ')
  let next = html
    .replace(/<html lang="[^"]*"/, `<html lang="${locale.code}"`)
    .replace('</head>', preload ? `  ${preload}\n  </head>` : '</head>')
    .replace('</head>', hreflang ? `  ${hreflang}\n  </head>` : '</head>')
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${description}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${description}"`)
    .replace(/(<meta name="twitter:title"\s+content=")[^"]*"/, `$1${title}"`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*"/, `$1${description}"`)
  if (noindex) {
    next = next
      .replace(/\s*<link rel="canonical"[^>]*>/, '\n    <meta name="robots" content="noindex" />')
      .replace(/\s*<meta property="og:url"[^>]*>/, '')
  } else {
    next = next
      .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
      .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
  }
  const isHome = englishPath === ''
  next = !isHome
    ? next.replace(/\s*<!-- prerender:home -->/, '')
    : next
        .replace('<!-- prerender:home -->', homeBlock(dict, locale.prefix))
        .replace(/(<main class="boot">\s*<h1>)[^<]*(<\/h1>)/, `$1${escape(dict.home.h1)}$2`)
        .replace(
          '</head>',
          `  <script type="application/ld+json">\n${ldJson([faqLd(dict, url, locale.code)])}\n    </script>\n  </head>`,
        )
  if (!isHome && !noindex) {
    next = next
      .replace(
        /(<main class="boot">\s*<h1>)[^<]*(<\/h1>)/,
        `$1${escape(meta.title.replace(/ — rei-kit.*$/, ''))}$2`,
      )
      .replace(
        '</head>',
        `  <script type="application/ld+json">\n${ldJson([breadcrumbs(meta.crumbs)])}\n    </script>\n  </head>`,
      )
  }
  return next
}

/* Every localized route, in every language. English is the root. */
const localized = []
for (const locale of LOCALES) {
  const metas = routeMetas(dictionaries.get(locale.code), locale.prefix)
  STATIC_META.forEach((englishMeta, i) => {
    localized.push({ meta: metas[i], locale, english: englishMeta.path })
  })
}

for (const { meta, locale, english: en } of localized) {
  const file = meta.path ? `${out}${meta.path}/index.html` : shell
  if (meta.path) mkdirSync(`${out}${meta.path}/`, { recursive: true })
  writeFileSync(file, withHead(shellHtml, meta, { locale, english: en }))
}
/* /docs/ itself is the install page; same words, canonical to the slug. */
for (const { meta, locale, english: en } of localized.filter((p) => p.english === 'docs/install')) {
  const dir = `${out}${locale.prefix ? `${locale.prefix}/` : ''}docs/`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}index.html`, withHead(shellHtml, meta, { locale, english: en }))
}

/* Anything else still boots the app from 404.html (served with a 404
   status), so the router can draw its not-found page. Never indexed. */
writeFileSync(`${out}404.html`, withHead(shellHtml, NOT_FOUND_META, { noindex: true }))

/* lastmod: the date of the commit being built, not the wall clock. */
let lastmod = new Date().toISOString().slice(0, 10)
try {
  lastmod = execSync('git log -1 --format=%cs', { encoding: 'utf8' }).trim() || lastmod
} catch {
  /* Not a checkout: today will do. */
}

/* Each localized page lists its siblings, which is how a search engine
   learns that /ja/themes/ is /themes/ for a Japanese reader. */
const entry = (loc, links = '') =>
  `  <url><loc>${loc}</loc>${links}<lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>${loc === site ? '1.0' : '0.7'}</priority></url>`
const urls = [
  ...localized.map((p) => ({
    loc: absolute(p.meta.path),
    links: alternates(p.english)
      .map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
      .join(''),
  })),
  ...catalogue.map((component) => ({ loc: `${site}c/${component.name}/`, links: '' })),
]
writeFileSync(
  `${out}sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => entry(u.loc, u.links)).join('\n')}
</urlset>
`,
)

/* llms.txt (https://llmstxt.org): a short map for language models, and a
   full list of every component with its one-line summary. */
const llmsHead = `# rei-kit

> ${HOME_META.description}

rei-kit is an open-source (MIT) Vue 3 component library for Tailwind CSS 4. Install with \`pnpm add rei-kit\`, then import \`tailwindcss\`, \`rei-kit/tokens.css\`, \`rei-kit/materials.css\` and \`rei-kit/palettes.css\`. Theme with \`data-material\` (quiet, glass, brutal, soft), \`data-palette\` and a \`dark\` class on the root.
`
const docsLinks = STATIC_META.filter((m) => m.path.startsWith('docs/'))
  .map(
    (m) =>
      `- [${m.title.replace(/ — rei-kit.*$/, '')}](${absolute(m.path)}): ${m.description.split('. ')[0]}.`,
  )
  .join('\n')
writeFileSync(
  `${out}llms.txt`,
  `${llmsHead}
## Docs

${docsLinks}

## Conventions

${CONVENTIONS.map((c) => `- ${c.topic}: ${c.rule} Example: \`${c.example}\``).join('\n')}

## Components

- [All ${catalogue.length} components](${site}components/): the catalog, by category
- [Full component list](${site}llms-full.txt): every component with a one-line summary
- [Themes](${site}themes/): the four materials and ten palettes

## Source

- [GitHub](https://github.com/ramazandogna/rei-kit)
- [npm](https://www.npmjs.com/package/rei-kit)
`,
)
writeFileSync(
  `${out}llms-full.txt`,
  `${llmsHead}
${groups
  .map(
    (g) =>
      `## ${g.name}\n\n${g.items.map((c) => `- [${c.name}](${site}c/${c.name}/): ${plain(c.summary).replace(/\s+/g, ' ')}`).join('\n')}`,
  )
  .join('\n\n')}

## FAQ

${FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`,
)

/* The manifest is a build input, not part of the site. */
rmSync(`${out}.vite`, { recursive: true, force: true })

/* The author's signature at the top of every page's source, last, so every
   file written above carries it and nothing after it reformats the comment. */
const pages = readdirSync(out, { recursive: true, encoding: 'utf8' }).filter((file) =>
  file.endsWith('.html'),
)
for (const file of pages) {
  const path = `${out}${file}`
  writeFileSync(path, signHtml(readFileSync(path, 'utf8')))
}

console.log(
  `prerender-docs: ${catalogue.length} component pages, a sitemap of ${urls.length} URLs, and the shell names them all`,
)
