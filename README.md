<h1 align="center">rei-kit</h1>

<h3 align="center">Change one attribute. Every surface follows.</h3>

<p align="center">
  123 accessible Vue 3 components for Tailwind CSS 4.<br>
  Four materials, ten WCAG-checked palettes and dark mode, from the same markup.
</p>

<p align="center">
  🌐 <a href="https://rei-kit.vercel.app/"><b>rei-kit.vercel.app</b></a> ·
  <a href="https://rei-kit.vercel.app/docs/">Docs</a> ·
  <a href="https://rei-kit.vercel.app/components/">Components</a> ·
  <a href="https://rei-kit.vercel.app/themes/">Themes</a> ·
  <a href="https://www.npmjs.com/package/rei-kit">npm</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/rei-kit"><img src="https://img.shields.io/npm/v/rei-kit?color=%2326667f&label=npm" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/rei-kit"><img src="https://img.shields.io/npm/dm/rei-kit?color=%2326667f" alt="npm downloads"></a>
  <a href="https://github.com/ramazandogna/rei-kit/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/ramazandogna/rei-kit/ci.yml?label=ci" alt="CI"></a>
  <a href="https://www.npmjs.com/package/rei-kit"><img src="https://img.shields.io/npm/types/rei-kit?color=%2326667f" alt="TypeScript types included"></a>
  <a href="https://github.com/ramazandogna/rei-kit/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/rei-kit?color=%2326667f" alt="MIT licence"></a>
  <a href="https://github.com/ramazandogna/rei-kit/stargazers"><img src="https://img.shields.io/github/stars/ramazandogna/rei-kit?style=social" alt="GitHub stars"></a>
</p>

<p align="center">
  <a href="https://rei-kit.vercel.app/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ramazandogna/rei-kit/main/.github/assets/home-dark.webp">
      <img src="https://raw.githubusercontent.com/ramazandogna/rei-kit/main/.github/assets/home-light.webp" alt="The rei-kit home page: one card cut into four materials — quiet, glass, brutal and soft — under the headline 'Change one attribute. Every surface follows.'" width="880">
    </picture>
  </a>
</p>

<table align="center">
  <tr>
    <td align="center" width="200"><h2>123</h2><b>Components</b><br><sub>six entry points, every one tree-shakeable</sub></td>
    <td align="center" width="200"><h2>4 × 10 × 2</h2><b>Looks</b><br><sub>materials × palettes × light and dark</sub></td>
    <td align="center" width="200"><h2>1.3 KB</h2><b>A button</b><br><sub>JavaScript, gzip; no runtime dependencies</sub></td>
    <td align="center" width="200"><h2>2.8×</h2><b>Smaller</b><br><sub>at ten components than the next of five Vue kits</sub></td>
  </tr>
</table>

| 🚀 [Install](#install) | ⚡ [Why rei-kit](#why-rei-kit) | 📏 [Size, measured](#small-and-measured) | 🖼️ [Screenshots](#screenshots) | 📖 [Docs](https://rei-kit.vercel.app/docs/) | 💬 [Feedback](#feedback) |
| ---------------------- | ------------------------------ | ---------------------------------------- | ------------------------------ | ------------------------------------------- | ------------------------ |

```sh
pnpm add rei-kit          # or: npm install rei-kit · yarn add rei-kit
```

```html
<html data-material="glass" data-palette="nord" class="dark"></html>
```

That line is the whole redesign. Three axes, each changed on its own:

|              |                                                                                                          |
| ------------ | -------------------------------------------------------------------------------------------------------- |
| **Material** | `quiet` · `glass` · `brutal` · `soft` — what a surface is made of: its fill, edge, depth, blur and press |
| **Palette**  | 10 built in — Nord, Dracula, Catppuccin, Solarized, Gruvbox, Tokyo Night, Rosé Pine, Rei, Sakura, Matcha |
| **Mode**     | light and dark, every palette measured against WCAG AA in both                                           |

零 — _rei_, zero: the layer everything else starts from.

## Why rei-kit

**Sharp as a razor. Light as a feather.** A component library is worth
choosing for two things: how little it costs to load, and how far it bends to
your design. Every claim below is a number or a file you can open.

|                       | rei-kit                                                       | A typical Vue kit                                   |
| --------------------- | ------------------------------------------------------------- | --------------------------------------------------- |
| **Restyling**         | Three attributes: material, palette, mode                     | One theme object, everything changes together       |
| **Size at ten parts** | **36.8 KB**, flat stylesheet                                  | 104 to 195 KB, styles inside the JavaScript         |
| **Your brand**        | Eleven role tokens; no hex value inside any component, tested | Override variables per component                    |
| **Accessibility**     | axe on every example, opened and closed; RTL keys tested      | Usually claimed, rarely tested past the first state |
| **Your language**     | No built-in strings: every visible text is a prop             | English defaults that ship silently                 |
| **AI assistants**     | JSDoc on every prop, `llms.txt`, a sample per component       | Docs site only                                      |
| **Dependencies**      | None at runtime                                               | Several                                             |

**Reach for this** when you are already on Tailwind 4 and want your own
utilities and the kit to share one token layer; when the people using your app
— not just you — should be able to change how it looks; when you want the
accessible half of a control (the live region, the arrow keys, the focus
management) without writing it; and when what you ship at ten-plus components
matters.

**Reach for something else** when you need a data grid with pivots and frozen
columns, a charting library, a Nuxt module, or a Vue 2 / Tailwind 3 target.

**Unlike shadcn-vue**, components arrive as a dependency rather than copied
into your repository, so a fix reaches you as a patch release. The escape
hatch is a token set on one element, not a fork of the component.

**In Nuxt**, it is a plain Vue dependency: import from `rei-kit` as usual and
add the stylesheet to your CSS. The components are SSR-safe — `ssr.spec.ts`
renders every one of them on a server.

|                        |                                                                                |
| ---------------------- | ------------------------------------------------------------------------------ |
| **`rei-kit`**          | Buttons, fields, sheets, modals, menus, tables, toasts — the parts any app has |
| **`rei-kit/web`**      | Wide-site parts: dialogs, tabs, tooltips, pagination, breadcrumbs              |
| **`rei-kit/app`**      | Phone-app parts: the shell, the tab transition, the sign-in form               |
| **`rei-kit/pwa`**      | Installing and updating                                                        |
| **`rei-kit/motion`**   | Numbers that count and roll, words that rotate and type, content that arrives  |
| **`rei-kit/supabase`** | An optional Supabase entry — auth errors, a remember-me client                 |

**Stable.** 4.x is a published API: no export is removed, no prop renamed and
no component's output changed for the same input outside a major version.
Every release is packed as a real tarball, installed into three applications
and run through each one's own test suite before it ships
([changelog](./CHANGELOG.md)).

### One component can leave the system without forking it

Set the token on that element. `[--radius-card:0px]` squares one card,
`[--spacing:0.35rem]` tightens one, `[--surface-shadow:var(--shadow-raised)]`
lifts one. A class cannot do this — `class="rounded-[2px]"` against the kit's
`rounded-card` silently renders at 16px, because two utilities of equal
specificity are resolved by Tailwind's output order rather than by you.

### Every claim is a test that fails

| The check                      | What it catches that nothing else does                                                                                                 |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| **`direction-styles.spec.ts`** | A property that picks a side — `padding-left` where `padding-inline-start` was meant. It found 61 on its first run.                    |
| **`direction-keys.spec.ts`**   | Presses ArrowLeft in a right-to-left document and asserts it went _forward_. Ten components were walking backwards through themselves. |
| **`examples-axe.spec.ts`**     | axe on all 123 usage examples, **and again with each one opened** — a menu, a dialog, a combobox list is where the ARIA lives.         |
| **`focus.spec.ts`**            | A control without a focus ring. It compiles, renders and passes every other check.                                                     |
| **`public-api.spec.ts`**       | Names every runtime export of all six entries, so removing one fails loudly.                                                           |
| **`appearance.spec.ts`**       | A hex value, a `text-white` on a filled role, or a radius the tokens do not declare — none of them follows a palette or a material.    |
| **`docs-catalogue.spec.ts`**   | A component with no usage sample, description or behaviour test; a size, count or chart in this README that the code did not produce.  |
| **`consumer.yml`**             | Packs the real tarball, installs it into three apps and runs each one's whole gate.                                                    |
| **`pnpm size`**                | Six budgets. The build fails when one grows past its line.                                                                             |

**2,180 tests across 81 files**, and every guard added is verified by being
broken first.

### Built to standards

WAI-ARIA Authoring Practices for menus, comboboxes, tabs, sliders, dialogs and
accordions · WCAG 2.2 AA contrast in every palette and mode · reduced motion
and reduced transparency honoured by every material · TypeScript `strict` with
`exactOptionalPropertyTypes` and vue-tsc `strictTemplates` · Semantic
Versioning with every export named in a test · nothing touches `window` on
import · published from CI with npm provenance.

## Small, and measured

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/ramazandogna/rei-kit/main/.github/assets/size-dark.svg">
    <img src="https://raw.githubusercontent.com/ramazandogna/rei-kit/main/.github/assets/size-light.svg" alt="Line chart of total bundle size at three and at ten components. rei-kit goes from 31.8 KB to 36.8 KB, nearly flat; element-plus, naive-ui, primevue, vuetify and ant-design-vue climb to between 104 and 195 KB." width="880">
  </picture>
</p>

Two cases, because one is how a size comparison lies in either direction.
Each kit is bundled the way its own docs set it up first, with styles
included and Vue left out. Minified, gzip -9:

**Three components** — a button, a text input and a modal. The smallest real
app, and the case _least_ favourable to this kit:

| Kit                  |         JS |         CSS |       Total |
| -------------------- | ---------: | ----------: | ----------: |
| **rei-kit 4.6.0**    | **3.6 KB** | **28.2 KB** | **31.8 KB** |
| element-plus 2.14.6  |    27.3 KB |      6.0 KB |     33.3 KB |
| naive-ui 2.45.3      |    51.2 KB |           — |     51.2 KB |
| primevue 5.0.1       |    53.6 KB |           — |     53.6 KB |
| ant-design-vue 4.2.6 |    70.3 KB |           — |     70.3 KB |
| vuetify 4.2.1        |    44.0 KB |     34.3 KB |     78.4 KB |

**Ten components** — the same three plus a select, a checkbox, a switch, tabs,
a data table, a tooltip and a card. A screen rather than a demo:

| Kit                  |         JS |         CSS |       Total |
| -------------------- | ---------: | ----------: | ----------: |
| **rei-kit 4.6.0**    | **8.6 KB** | **28.2 KB** | **36.8 KB** |
| element-plus 2.14.6  |    90.1 KB |     14.0 KB |    104.1 KB |
| naive-ui 2.45.3      |   132.4 KB |           — |    132.4 KB |
| primevue 5.0.1       |   135.8 KB |           — |    135.8 KB |
| vuetify 4.2.1        |    96.7 KB |     44.1 KB |    140.7 KB |
| ant-design-vue 4.2.6 |   195.4 KB |           — |    195.4 KB |

**The slope is the point, not the total.** Seven more components cost this kit
**5.0 KB**, because the stylesheet does not move and only the JavaScript grows.
The kits that put their styles in the JavaScript have no flat part at all, so
the same seven cost them **60 to 125 KB**. The smallest even at three
components; **2.8× smaller at ten**.

That is the trade, stated rather than left to be inferred: rei-kit's CSS
column is the entire `mobile.css` preset — all 123 components, four materials,
ten palettes — and it is the same 28.2 KB whether an app imports three
components or every one of them. An app using very little of the kit carries
stylesheet it does not need; an app using a screenful stops paying anything
much for the next one. Which is why the three-component table above is the one
to be sceptical of, and it is still the one this kit wins.

The JavaScript is only what those components need: each is its own
tree-shakeable module and there are no runtime dependencies. Naive UI,
PrimeVue and Ant Design put their styles in the JavaScript, which is why their
CSS column is empty and their JS column is not.

**What this does not say:** nothing has been measured past ten components, and
these are ten components _imported_ rather than an app using them. The
ten-component row uses this kit's `DataTable` rather than its plainer
`BaseTable`, because the other five bring a data grid and the comparable part
is the one with sorting and selection — the heavier of the two. Run it
yourself: `cd bench && npm install && npm run bench`; it writes the numbers
this README, its chart and the site all read. Nuxt UI is left out because it builds
through its own Nuxt or Vite module and cannot be bundled the same way.

The kit's own sizes are a budget, not a boast: `pnpm size` bundles a
one-button app, the three-part app and an app using everything, and `check`
fails when one grows past its line.

## Screenshots

<table>
  <tr>
    <td width="50%"><a href="https://rei-kit.vercel.app/components/"><img src="https://raw.githubusercontent.com/ramazandogna/rei-kit/main/.github/assets/catalogue.webp" alt="The components catalogue: 123 parts in 18 categories, filterable"></a><p align="center"><sub><b>Components</b>: every part, live, with its props</sub></p></td>
    <td width="50%"><a href="https://rei-kit.vercel.app/themes/"><img src="https://raw.githubusercontent.com/ramazandogna/rei-kit/main/.github/assets/themes.webp" alt="The themes page in the soft material and the Sakura palette"></a><p align="center"><sub><b>Themes</b>: soft material, Sakura palette</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/ramazandogna/rei-kit/main/.github/assets/brutal.webp" alt="The home page in the brutal material and the Matcha palette"><p align="center"><sub>The same page, <b>brutal</b> material, Matcha palette</sub></p></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/ramazandogna/rei-kit/main/.github/assets/home-dark.webp" alt="The home page in the glass material, Nord palette, dark mode"><p align="center"><sub>The same page, <b>glass</b>, Nord, dark</sub></p></td>
  </tr>
</table>

## Install

rei-kit is the third thing you install, after a Vue app and Tailwind CSS.
From an empty folder:

**1. A Vue app** — skip this if you have one. `vue-ts` for TypeScript, `vue`
for JavaScript.

```sh
pnpm create vite my-app --template vue-ts
```

**2. Tailwind CSS 4**, with its Vite plugin:

```sh
pnpm add -D tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
})
```

**3. rei-kit**, with the icon set a few components draw with:

```sh
pnpm add rei-kit lucide-vue-next
# npm install rei-kit lucide-vue-next
# yarn add rei-kit lucide-vue-next
```

**4. The styles** — replace your stylesheet's contents with two lines (more
under [Wiring the styles](#wiring-the-styles)):

```css
@import 'tailwindcss';
@import 'rei-kit/mobile.css'; /* or rei-kit/web.css for a site */
```

**5. A component:**

```vue
<script setup lang="ts">
import { BaseButton, useToast, ToastHost } from 'rei-kit'

const toast = useToast()
</script>

<template>
  <BaseButton @click="toast.success('Saved')">Save</BaseButton>
  <ToastHost close-label="Close" />
</template>
```

**TypeScript or JavaScript.** The package ships its own declarations, so
TypeScript gets autocomplete and checking with no `@types` package, and every
prop's type shows in the editor. In JavaScript the same code works — drop
`lang="ts"`. [Every component has a copyable sample in both](https://rei-kit.vercel.app/components/).

**Runs on** Vue 3.5+, Tailwind CSS 4, Vite 5.2+ (or any bundler Tailwind 4
supports), and the browsers Tailwind 4 targets: Safari 16.4+, Chrome 111+,
Firefox 128+. Server rendering and prerendering work — nothing touches the
browser on import.

Everything the kit expects from the app is a peer dependency, so the app's copy
is the only copy:

| peer                    | needed for                        |
| ----------------------- | --------------------------------- |
| `vue`                   | everything                        |
| `tailwindcss`           | the tokens and utilities          |
| `lucide-vue-next`       | component icons                   |
| `vue-router`            | `TabBar`, `LocaleLinks`           |
| `vue-i18n`              | the i18n runtime only             |
| `@supabase/supabase-js` | the `rei-kit/supabase` entry only |

This is not a formality. A second copy of a library that works through
provide/inject is not a spare copy — it is a different injection key, so the
app's own provider becomes invisible and the component throws on mount.

## Use

```vue
<script setup lang="ts">
import { BaseButton, BaseSheet, useTheme } from 'rei-kit'

const theme = useTheme()
</script>
```

Supabase lives behind its own entry, so an app that does not use it never
downloads it:

```ts
import { createSupabaseClient } from 'rei-kit/supabase'
```

### Wiring the styles

Two lines, after Tailwind's own:

```css
/* your app's main.css */
@import 'tailwindcss';
@import 'rei-kit/mobile.css'; /* a phone-shaped app — or rei-kit/web.css for a site */
```

That is the whole kit: the colour roles and dark variant, the shell, the four
materials, the ten palettes and the compiled component styles. The preset
also tells Tailwind where the components are, which used to be the step
people got wrong: Tailwind only builds classes it has seen and never looks in
`node_modules` on its own, and a missing or mis-counted `@source` path failed
silently — the components mounted and came out unstyled. The preset's
`@source` sits next to the files it points at, so it is right wherever your
stylesheet is.

Put your brand after it, and you are done:

```css
@theme {
  --color-primary: #6b4de6;
}
```

#### The parts, one by one

The preset is only these, and an app that wants less can import them itself:

```css
@import 'tailwindcss';
@import 'rei-kit/tokens.css'; /* colour roles, depth, motion, the dark variant */
@import 'rei-kit/shell/mobile.css'; /* or shell/web.css — see The shell, below */
@import 'rei-kit/materials.css'; /* optional: glass, brutal, soft */
@import 'rei-kit/palettes.css'; /* optional: the ten palettes */
@import 'rei-kit/styles.css'; /* compiled component styles */

/* Relative to this file: adjust the ../ depth to where it sits. */
@source '../../node_modules/rei-kit/dist';
```

**Leaving any of these out fails quietly:** the build succeeds, the
components mount, and they come out unstyled. Nothing type-checks CSS, so an
app on this path is worth a test that reads its own stylesheet and asserts
them — Hibi's `kit-styling.spec.ts` does, at unit-test speed. The kit holds
its presets to the same line: `pnpm size` builds each one with Tailwind's own
scanning switched off and fails if a component's classes are missing.

### Materials

A material is how a surface is made — its fill, its edge, its depth, how it
blurs what is behind it and what pressing it does. It is independent of
colour, so any material works in any palette.

| Material | Closest to                              | What changes                                                                      |
| -------- | --------------------------------------- | --------------------------------------------------------------------------------- |
| `quiet`  | minimalism                              | The default. Hairline edges, tinted fills, depth you barely notice.               |
| `glass`  | glassmorphism, spatial UI, liquid glass | Frosted, translucent surfaces lit along the rim, over a page with colour to blur. |
| `brutal` | neo-brutalism                           | 2px ink borders, hard offset shadows, square corners. Buttons press into them.    |
| `soft`   | claymorphism, neumorphism               | Rounded, raised, lit from above, with a little spring — and a real edge kept.     |

```html
<html data-material="brutal"></html>
```

```ts
import { useMaterial } from 'rei-kit'

const material = useMaterial() // persisted, like useTheme
material.value = 'glass'
```

The attribute works on any element, so a region can differ from the page.
`quiet` is the absence of the attribute; to restore it inside another
material, set `data-material="quiet"` on the region.

**Glass needs something to see through.** Put the page on the `canvas`
utility, which carries the material's backdrop — a frosted panel over flat
white is a grey panel. It falls back to solid where `backdrop-filter` is
unsupported and for readers who set `prefers-reduced-transparency`.

**Depth is read at runtime, so reach it at runtime.** Use the surface
utilities — `surface`, `surface-raised`, `surface-overlay`, `control` — or
`shadow-(--shadow-card)`. There is deliberately no `shadow-card` utility:
Tailwind builds a theme shadow's utility by inlining its value, which would
freeze it at the quiet material's depth.

### Palettes

Ten palettes, each with a light and a dark mode. Seven are well-known open
palettes by their official values; three are the kit's own.

| Palette      | By                | Palette       | By        |
| ------------ | ----------------- | ------------- | --------- |
| `rei`        | rei-kit (default) | `gruvbox`     | morhetz   |
| `nord`       | Arctic Ice Studio | `tokyo-night` | enkia     |
| `dracula`    | Dracula Theme     | `rose-pine`   | Rosé Pine |
| `catppuccin` | Catppuccin        | `sakura`      | rei-kit   |
| `solarized`  | Ethan Schoonover  | `matcha`      | rei-kit   |

```ts
import { PALETTES, usePalette } from 'rei-kit'

const palette = usePalette()
palette.value = 'catppuccin'

PALETTES.map((p) => p.swatch) // four colours each, for a picker
```

**Every palette is measured before it ships.** The text colour on each
filled role — `on-primary`, `on-warning` and the rest — is chosen by contrast
rather than by habit, so Solarized's yellow gets dark text and its blue gets
white. Every text pairing in both modes is checked against WCAG AA, and a
palette that fails one does not ship. Seven official values fell short on the
way in; each got the smallest nudge that clears the line.

Palettes are generated from `src/palettes/palettes.source.json` by
`pnpm palettes`; a test asserts the shipped CSS matches the source.

### Motion

`rei-kit/motion` is for the parts of a page that move on purpose:

```vue
<script setup lang="ts">
import { CountUp, NumberTicker, TextRotate } from 'rei-kit/motion'
</script>

<template>
  <NumberTicker :value="balance" :format="{ style: 'currency', currency: 'TRY' }" />
  <CountUp :value="12480" />
  <h1>Build it <TextRotate :words="['glass', 'brutal', 'soft']" /></h1>
</template>
```

| Component      | What it does                                                    |
| -------------- | --------------------------------------------------------------- |
| `NumberTicker` | Rolls each digit into place, like an odometer or a note counter |
| `CountUp`      | Counts through every value once it scrolls into view            |
| `TextRotate`   | One word in a sentence that changes on its own                  |
| `TypeWriter`   | Types a line out, and deletes it for the next                   |
| `BaseReveal`   | Fades or rises into view on scroll; staggers with `:delay`      |
| `BaseMarquee`  | An endless sideways row — logos, testimonials                   |

The presets also bring `animate-float`, `animate-pulse-soft`, `animate-glow`,
`animate-wiggle`, `animate-pop` and `text-shimmer`.

Every one of them renders its finished state on a server and for anyone who
has asked their system for less motion, reads only the final value to a
screen reader, and stops while hovered if it moves on its own. Six
components together add under 2 KB gzip.

### Colours

`tokens.css` defines all eleven roles, the five `on-*` colours that sit on a
filled role, a `.dark` block for each, and the `dark` variant. A new app
rebrands by overriding values, never by renaming — or by choosing a palette:

```css
@theme {
  --color-primary: #6b4de6; /* main action */
  --color-accent: #3b2f8f;
  --color-positive: #2fa36b;
  --color-negative: #d1453b;
  --color-warning: #d89a3e;
  --color-muted: #efeaff; /* calm surface, empty cell */
  --color-canvas: #faf9ff; /* behind the shell */
  --color-surface: #ffffff; /* card */
  --color-ink: #17132b; /* text */
  --color-ink-soft: #6a6484; /* secondary text */
  --color-hair: #e8e4f2; /* rule */

  /* the text on a filled role — set it dark when the role is light */
  --color-on-primary: #ffffff;
}
```

An app that already has its own palette does not have to rename it. Alias the
roles onto the names it already uses, and keep them as `var()` references so
the app's own dark-mode overrides carry into the kit's components:

```css
@theme {
  --color-primary: var(--color-sea);
  --color-muted: var(--color-mist);
}
```

Put your own `.dark` block _after_ the import. Both blocks match at the same
specificity, so the later one wins — which is what makes the override work.

### Measures

Widths are roles too. `PageContainer` shipped with `75rem` baked in, and the
first app that wanted it had deliberately measured its page at 1120px, so the
component written to remove that app's hand-rolled container could not replace
it — the same mistake as a hex inside a component, one axis over.

```css
@theme {
  --measure-page: 1120px; /* a page */
  --measure-reading: 68ch; /* a column of prose */
}
```

### The shell

Tokens are what every app needs. A shell is a decision about what shape the app
is, so it is a separate import and there are two of them.

|                            |                                                                                                                                                                      |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `rei-kit/shell/mobile.css` | `shell-frame` (a 430px column at viewport height), `page-slide` and `page-auth` scroll containers, and the sliding transition between screens                        |
| `rei-kit/shell/web.css`    | `.shell` — the page's column as a class, for a header or footer whose bar spans the window while its contents line up with the text — and a short fade between pages |

Both are opt-in throughout: nothing applies until a class lands on an element,
and both read `--measure-page` rather than declaring a width of their own.

They were one file until 0.9.0, and it was `tokens.css` — so a wide course site
downloaded a 430px column, a full-viewport height and an iOS sheet curve in
order to ignore them, and had no counterpart of its own.

### Prerendering

The kit imports and renders on a server, so an app can prerender with
`vite-ssg` or any other SSR build. Two things stay the app's job, because only
the app knows the answer:

- **The theme.** `applyTheme` does nothing without a document, so prerendered
  HTML carries no `.dark`. Set it before hydration with a small synchronous
  script in `index.html`, or the first paint flashes light.
- **Today's date.** `useToday()` on a server is the _server's_ today, a
  different day from the visitor's either side of midnight. Render anything
  derived from it on the client.

## Documentation

**→ [rei-kit.vercel.app](https://rei-kit.vercel.app/)** — every component live
with its props, the [install guide](https://rei-kit.vercel.app/docs/install/),
the [conventions](https://rei-kit.vercel.app/docs/conventions/) every
component follows, and [`llms.txt`](https://rei-kit.vercel.app/llms.txt) for
AI assistants. The prop tables are generated from the source, and a test
asserts the catalogue matches the package's exports in both directions.

## Working on rei-kit itself

| File                               | What it answers                                                           |
| ---------------------------------- | ------------------------------------------------------------------------- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to set it up, the one command CI runs, commits, versions and releases |
| [SECURITY.md](SECURITY.md)         | How to report a vulnerability                                             |
| [CHANGELOG.md](CHANGELOG.md)       | Why each change was made                                                  |
| [PATCHNOTES.md](PATCHNOTES.md)     | What you gain per release, and what you have to do to take it             |

The most useful issue you can open is the one that says what you tried to
build and what you ended up writing by hand: a control hand-written in a file
that already imports the kit's version of it is a bug in the kit, every time.

## Feedback

Requests, suggestions and bug reports are welcome — open an
[issue](https://github.com/ramazandogna/rei-kit/issues) or write to
**doganrmzn40 [at] gmail [dot] com**. If rei-kit saved you time, a ⭐ on
[GitHub](https://github.com/ramazandogna/rei-kit) is how other people find it.

## Author

Made by **Ramazan Doğan** —
[ramazandogna.com](http://ramazandogna.com/) ·
[LinkedIn](https://www.linkedin.com/in/ramazandogna/) ·
[GitHub](https://github.com/ramazandogna)

## Licence

[MIT](./LICENSE) © 2026 Ramazan Doğan
