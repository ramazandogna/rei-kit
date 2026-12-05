import { SIZE, kb } from '../../sizes.ts'

/**
 * What a search result and a link preview show: title and description per
 * route, the breadcrumb names, and the crawler-only summary on the home page.
 */
export default {
  home: {
    title: 'rei-kit — AI-friendly modern Vue UI kit for Vue 3 + Tailwind 4',
    description: `An AI-friendly, modern Vue UI kit: 123 accessible Vue 3 components for Tailwind CSS 4. JSDoc on every prop, llms.txt, TypeScript-first, ${kb(SIZE.button)} per button. Glass, brutal, soft and quiet materials, ten WCAG palettes, dark mode.`,
  },
  components: {
    title: 'All 123 Vue 3 components — rei-kit, the AI-friendly Vue UI kit',
    description:
      'Browse every rei-kit component by category: forms, overlays, navigation, data tables and charts, motion and app shells. Each one is accessible, typed and themed by role for Tailwind CSS 4.',
    crumb: 'Components',
  },
  themes: {
    title: 'Themes: materials and palettes — rei-kit',
    description:
      'Four materials — quiet, glass, brutal and soft — and ten WCAG AA palettes in light and dark. Preview them live and switch the whole Vue component library with one attribute.',
    crumb: 'Themes',
  },
  docs: {
    crumb: 'Docs',
    title: (page: string) => `${page} — rei-kit docs`,
    description: (summary: string) =>
      `${summary} Documentation for rei-kit, the accessible Vue 3 and Tailwind CSS 4 component library.`,
  },
  notFound: {
    title: 'Page not found — rei-kit',
    description: 'This page does not exist. Browse the rei-kit Vue 3 components instead.',
  },
  /** The home page's static summary, for crawlers that run no JavaScript. Plain text; links are added around it. */
  crawl: {
    whyTitle: 'Why rei-kit',
    why: (count: number) =>
      `A Vue 3 UI kit for Tailwind CSS 4 that themes by role, not by colour: one set of ${count} typed components and three independent axes. It is an npm package you update, with no runtime dependencies, SSR-safe for Nuxt and Vite.`,
    materialsTitle: 'Four materials: quiet, glassmorphism, neobrutalism and soft',
    materials:
      'Set data-material on the root and every surface changes together: flat quiet cards, frosted glassmorphism, hard-edged neobrutalism or soft shadows. No component props change.',
    materialsLink: 'Preview the materials',
    palettesTitle: 'Ten WCAG-checked palettes, light and dark',
    palettes:
      'Set data-palette to pick one of ten palettes; each is checked for WCAG AA contrast in light and dark mode.',
    palettesLink: 'Theming docs',
    a11yTitle: 'Accessible Vue components by default',
    a11y: 'Keyboard support, focus management and ARIA labelling follow WAI-ARIA patterns; motion respects prefers-reduced-motion.',
    a11yLink: 'Accessibility docs',
    installTitle: 'Install rei-kit in three steps',
    install:
      'pnpm add rei-kit, import tailwindcss and the kit’s tokens.css, materials.css and palettes.css, then use a component.',
  },
}
