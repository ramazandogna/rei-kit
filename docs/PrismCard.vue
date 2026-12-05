<script lang="ts">
import { ref } from 'vue'

/** The figure the hero counts up; shared by all four layers so they agree. */
export const prismAmount = ref(48200)
</script>

<script setup lang="ts">
import { m } from './i18n'
import { BaseAvatar, BaseBadge, BaseButton, BaseCard, BaseSwitch, ProgressBar } from '../src/index'

/**
 * One card, shown four times by the Prism. Every material-sensitive value
 * comes from kit tokens, so each layer's `data-material` re-skins it. The
 * rows run the full width on purpose: every seam crosses a control, so each
 * strip shows the same button, tile and switch in its own material.
 */
const reminder = ref(true)
</script>

<template>
  <div class="pc-wrap">
    <BaseCard class="pc">
      <div class="pc-head">
        <BaseAvatar :name="m.home.card.name" />
        <div>
          <p class="pc-hi">{{ m.home.card.greeting }}</p>
          <p class="pc-sub">{{ m.home.card.streak }}</p>
        </div>
        <BaseBadge tone="success" class="ms-auto">{{ m.home.card.days21 }}</BaseBadge>
      </div>

      <div class="pc-stat">
        <p class="pc-stat-label">{{ m.home.card.saved }}</p>
        <p class="pc-stat-value prism-num">¥{{ prismAmount.toLocaleString('en-US') }}</p>
      </div>

      <div class="pc-tiles">
        <div class="pc-tile surface">
          <b>21</b><span>{{ m.home.card.days }}</span>
        </div>
        <div class="pc-tile surface">
          <b>312</b><span>{{ m.home.card.words }}</span>
        </div>
        <div class="pc-tile surface">
          <b>94%</b><span>{{ m.home.card.recall }}</span>
        </div>
      </div>

      <div>
        <div class="pc-row">
          <span>{{ m.home.card.level }}</span
          ><span>18 / 28</span>
        </div>
        <ProgressBar :value="18" :max="28" :label="m.home.card.progress" />
      </div>

      <BaseSwitch v-model="reminder" :label="m.home.card.reminder" />

      <div class="pc-actions">
        <BaseButton class="pc-main">{{ m.home.card.save }}</BaseButton>
        <BaseButton variant="secondary">{{ m.home.card.undo }}</BaseButton>
      </div>
    </BaseCard>
  </div>
</template>
