<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { NavLinks } from 'rei-kit/web'

const route = useRoute()
const links = [
  { key: 'docs', to: '/docs', label: 'Docs' },
  { key: 'blog', to: '/blog', label: 'Blog' },
]
const active = computed(() => links.find((l) => route.path.startsWith(l.to))?.key ?? 'docs')
</script>

<template>
  <NavLinks :items="links" :active="active" label="Main" />
</template>
