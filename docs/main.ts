import { createApp, nextTick } from 'vue'
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'

import App from './App.vue'
import { applyRouteHead } from './head'
import {
  PREFIX_PATTERN,
  locale,
  localizePath,
  preferredLocale,
  setLocale,
  splitLocale,
} from './i18n'
import { reduceMotion, showSeamLine } from './seam'
import { printSignature } from './signature'
import './main.css'

/**
 * One app, web history, lazy routes.
 *
 * `base` is the Pages path (`/rei-kit/`) in a deployed build and `/` locally.
 * Every route is its own chunk, so the first visit to `/` does not pay for
 * the catalogue or the component pages. The kit's own `TabBar`, `NavLinks`
 * and `BaseBreadcrumb` render `RouterLink`, which is why a router has to
 * exist at all, and now the URL is real, so a component page is linkable.
 */
const router = createRouter({
  /* A preview build (VITE_HASH_ROUTER=1) is served from a path it cannot
     know in advance, so it routes in the hash instead of the address. */
  history: import.meta.env['VITE_HASH_ROUTER']
    ? createWebHashHistory()
    : createWebHistory(import.meta.env.BASE_URL),
  routes: [
    /* Every page but a component's has a copy per language, under its
       prefix; English is the bare path. */
    {
      path: `/:lang(${PREFIX_PATTERN})?`,
      name: 'home',
      component: () => import('./pages/HomePage.vue'),
    },
    {
      path: `/:lang(${PREFIX_PATTERN})?/components`,
      name: 'catalog',
      component: () => import('./pages/CatalogPage.vue'),
    },
    { path: '/c/:name', name: 'component', component: () => import('./pages/ComponentPage.vue') },
    {
      path: `/:lang(${PREFIX_PATTERN})?/themes`,
      name: 'themes',
      component: () => import('./pages/ThemesPage.vue'),
    },
    {
      path: `/:lang(${PREFIX_PATTERN})?/docs/:page?`,
      name: 'docs',
      component: () => import('./pages/DocsPage.vue'),
    },
    { path: '/:pathMatch(.*)*', name: '404', component: () => import('./pages/NotFound.vue') },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    // Same page, new query (a filter): stay where the reader is.
    if (to.path === from.path && to.hash === from.hash) return false
    if (to.hash) return { el: to.hash, top: 72 }
    return { top: 0 }
  },
})

/* The language comes from the URL. A component page has none of its own and
   keeps the reader's. The first visit to an English address, from a reader
   who never chose, opens in their browser's language when the site has it;
   a crawler announces none, so it always gets the page the link named. */
router.beforeEach(async (to, from) => {
  if (to.name === 'component') {
    await setLocale(from.name ? locale.value : preferredLocale())
    return
  }
  const { locale: inUrl } = splitLocale(to.path)
  if (!from.name && !inUrl.prefix && to.name !== '404') {
    const wanted = preferredLocale()
    if (wanted !== 'en') return localizePath(to.fullPath, wanted)
  }
  await setLocale(inUrl.code)
})

/* View Transitions on navigation. The new page is rendered inside the
   transition callback, which resolves once the router has finished. Same-path
   hash changes, reduced motion and browsers without the API navigate plainly. */
let done: (() => void) | undefined
router.beforeResolve((to, from) => {
  const doc = document as Document & {
    startViewTransition?: (cb: () => Promise<void>) => { finished: Promise<void> }
  }
  if (!from.name || to.path === from.path || !doc.startViewTransition || reduceMotion()) return
  /* On a phone a full-viewport snapshot wipe (clip-path on a root-sized
     pseudo-element, plus a separately captured blurred header) drops frames
     exactly while the new page mounts. The page simply swaps there. */
  if (matchMedia('(max-width: 39.99rem)').matches) return

  document.documentElement.dataset['vt'] = 'seam'
  showSeamLine()
  return new Promise<void>((resolve) => {
    doc.startViewTransition!(
      () =>
        new Promise<void>((finish) => {
          done = finish
          resolve()
        }),
    )
      .finished.catch(() => undefined)
      .finally(() => delete document.documentElement.dataset['vt'])
  })
})
router.afterEach(async (to) => {
  /* The component page sets its own head from its summary. */
  if (to.name !== 'component') applyRouteHead(to.name === '404' ? '404' : to.path)
  await nextTick()
  done?.()
  done = undefined
})
router.onError(() => {
  done?.()
  done = undefined
})

/* The boot stage is lifted out of #app so Vue's mount does not erase it, shown
   for at least ~300 ms in total on the first load (a fast page otherwise never
   shows it at all), then faded out. Reduced motion: no wait, no fade. */
const MIN_BOOT_MS = 300
const bootStage = document.querySelector<HTMLElement>('.boot-stage')
if (bootStage) document.body.append(bootStage)
const wait = reduceMotion() ? 0 : Math.max(0, MIN_BOOT_MS - performance.now())
/* `use(router)` starts the first navigation, so isReady can settle before mount. */
const app = createApp(App).use(router)
void Promise.all([
  router.isReady().catch(() => undefined),
  new Promise((r) => setTimeout(r, wait)),
]).then(() => {
  app.mount('#app')
  printSignature()
  if (!bootStage) return
  if (reduceMotion()) {
    bootStage.remove()
    return
  }
  bootStage.classList.add('is-leaving')
  setTimeout(() => bootStage.remove(), 260)
})
