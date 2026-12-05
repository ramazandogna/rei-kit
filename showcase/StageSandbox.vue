<script setup lang="ts">
import { computed, defineComponent, h, provide, reactive } from 'vue'
import type { Component } from 'vue'
import {
  createMemoryHistory,
  createRouter,
  routeLocationKey,
  routerKey,
  routerViewLocationKey,
} from 'vue-router'

/**
 * Gives one preview its own in-memory router, so a RouterLink inside it
 * navigates (and shows its active state) without touching the site's URL.
 */
defineProps<{ example: Component }>()

const Blank = defineComponent({ render: () => h('span') })
const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: '/:pathMatch(.*)*', component: Blank }],
})
void router.push('/')

const keys = ['path', 'fullPath', 'name', 'params', 'query', 'hash', 'meta', 'matched'] as const
const route = reactive(
  Object.fromEntries(keys.map((k) => [k, computed(() => router.currentRoute.value[k])])),
)

provide(routerKey, router)
provide(routeLocationKey, route as never)
provide(routerViewLocationKey, router.currentRoute)
</script>

<template>
  <component :is="example" />
</template>
