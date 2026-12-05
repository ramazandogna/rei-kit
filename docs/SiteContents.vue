<script setup lang="ts">
import { PageContents } from '../src/web/index'
import type { ContentsItem } from '../src/web/index'
import { m } from './i18n'

/**
 * The kit's `PageContents` as the site places it on long pages, the way the
 * author's résumé does: a column of lines 32px left of where the content
 * starts, pinned below the header, its list opening into the gutter. It
 * never reaches over the page: the list's width is the gutter's, and where
 * the gutter is too narrow for a readable list it is not shown at all
 * (main.css `.rk-contents.site-contents`).
 *
 * `shown` lets a page hold it back — the home page does until the hero has
 * scrolled away. Hidden is `visibility: hidden`, so it is out of the tab
 * order too.
 */
const { items, shown = true } = defineProps<{
  items: readonly ContentsItem[]
  shown?: boolean
}>()
</script>

<template>
  <PageContents
    class="site-contents"
    :class="{ 'is-shown': shown }"
    :items="items"
    opens="start"
    :label="m.chrome.contents.label"
  />
</template>
