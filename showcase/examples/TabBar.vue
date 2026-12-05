<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { House, Settings } from 'lucide-vue-next'
import { TabBar } from 'rei-kit'

const route = useRoute()
const tabs = [
  { key: 'home', to: '/', label: 'Home', icon: House },
  { key: 'settings', to: '/settings', label: 'Settings', icon: Settings },
]
const active = computed(() => (route.path.startsWith('/settings') ? 'settings' : 'home'))
</script>

<template>
  <div class="relative h-28 w-full max-w-sm">
    <TabBar :items="tabs" :active="active" label="Main" />
  </div>
</template>
