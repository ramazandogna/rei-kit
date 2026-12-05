<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { House, Search, User } from 'lucide-vue-next'
import { TabBar } from 'rei-kit'
import { TabShell } from 'rei-kit/app'

const route = useRoute()
const tabs = [
  { key: 'home', to: '/', label: 'Home', icon: House },
  { key: 'search', to: '/search', label: 'Search', icon: Search },
  { key: 'me', to: '/me', label: 'Me', icon: User },
]
const active = computed(
  () => tabs.find((t) => t.to !== '/' && route.path.startsWith(t.to))?.key ?? 'home',
)
const current = computed(() => tabs.find((t) => t.key === active.value)!)
</script>

<template>
  <div
    class="rounded-shell border-hair h-[32rem] w-full max-w-sm transform-gpu overflow-hidden border [&_.shell-frame]:h-full [&_.shell-frame]:rounded-none [&_.shell-frame]:border-0 [&_.shell-frame]:shadow-none"
  >
    <TabShell>
      <template #chrome>
        <TabBar :items="tabs" :active="active" label="Main" />
      </template>
      <main class="flex h-full flex-col gap-2 px-6 pt-10">
        <h2 class="text-ink text-2xl font-semibold">{{ current.label }}</h2>
        <p class="text-ink-soft text-sm">This is the {{ current.label.toLowerCase() }} tab.</p>
      </main>
    </TabShell>
  </div>
</template>
