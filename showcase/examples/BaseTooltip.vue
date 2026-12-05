<script setup lang="ts">
import { Copy, Pencil, Share2, Trash2 } from 'lucide-vue-next'
import { BaseButton } from 'rei-kit'
import { BaseTooltip } from 'rei-kit/web'

const actions = [
  { label: 'Copy link', icon: Copy },
  { label: 'Edit', icon: Pencil },
  { label: 'Share', icon: Share2 },
  { label: 'Delete', icon: Trash2 },
]
</script>

<template>
  <div class="flex flex-col items-center gap-3 pt-8">
    <div class="surface rounded-card flex gap-1 p-1.5" role="toolbar" aria-label="Actions">
      <BaseTooltip v-for="action in actions" :key="action.label" :label="action.label">
        <BaseButton icon variant="ghost" :aria-label="action.label">
          <component :is="action.icon" class="size-4" />
        </BaseButton>
      </BaseTooltip>
    </div>
    <p class="text-ink-soft text-xs">Hover or Tab to a button.</p>
  </div>
</template>
