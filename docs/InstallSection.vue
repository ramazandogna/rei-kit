<script setup lang="ts">
import { RouterLink } from 'vue-router'

import { lp, m } from './i18n'
import CodeBlock from './CodeBlock.vue'
import InstallCommand from './InstallCommand.vue'

const CSS = `@import 'tailwindcss';
@import 'rei-kit/tokens.css';
@import 'rei-kit/materials.css';
@import 'rei-kit/palettes.css';`

const TS = `<script setup lang="ts">
import { BaseButton, BaseCard } from 'rei-kit'
${'<'}/script>

<template>
  <BaseCard>
    <BaseButton>It works</BaseButton>
  </BaseCard>
</template>`
const JS = TS.replace(' lang="ts"', '')
</script>

<template>
  <section id="install" class="site-page site-section" aria-labelledby="install-h">
    <p class="site-eyebrow">{{ m.home.install.eyebrow }}</p>
    <h2 id="install-h" class="site-h2">{{ m.home.install.title }}</h2>

    <ol class="is-steps">
      <li id="install-step-1">
        <h3 class="site-h3">{{ m.home.install.step1 }}</h3>
        <InstallCommand kind="add" args="rei-kit" />
      </li>
      <li id="install-step-2">
        <h3 class="site-h3">{{ m.home.install.step2 }}</h3>
        <CodeBlock :code="CSS" lang="css" file="main.css" />
      </li>
      <li id="install-step-3">
        <h3 class="site-h3">{{ m.home.install.step3 }}</h3>
        <CodeBlock :code="TS" :js="JS" file="App.vue" />
      </li>
    </ol>

    <RouterLink :to="lp('/docs/install')" class="is-link">{{ m.home.install.guide }}</RouterLink>
  </section>
</template>

<style scoped>
.is-steps {
  display: grid;
  gap: 32px;
  margin-top: 32px;
  list-style: none;
  padding: 0;
}
@media (min-width: 64rem) {
  .is-steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.is-steps li {
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 16px;
}
.is-steps h3 {
  font-size: var(--site-text-lg);
}
.is-link {
  display: block;
  width: fit-content;
  margin-top: 32px;
  color: var(--color-primary);
  font-weight: 600;
}
</style>
