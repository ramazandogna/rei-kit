import { SIZE, kb } from '../../sizes.ts'

/**
 * The home page's words that are said twice: by the app, and in the static
 * HTML a crawler reads before hydration (`scripts/prerender-docs.mjs`, which
 * also turns the FAQ into FAQPage JSON-LD). Every claim is backed by the
 * README, the tests or bench/results.json.
 */
export default {
  h1: 'Accessible Vue 3 component library for Tailwind CSS 4',
  faqTitle: 'Frequently asked questions',
  faq: [
    {
      q: 'What is rei-kit?',
      a: 'rei-kit is an open-source Vue 3 component library and design system for Tailwind CSS 4. Every component is themed by role, not by colour, so four materials (quiet, glassmorphism, neobrutalism and soft), ten palettes and light or dark mode all work from the same markup.',
    },
    {
      q: 'Does it support Tailwind CSS 4?',
      a: 'Yes, Tailwind CSS 4 is the only target. You import tailwindcss and then the kit’s tokens.css, materials.css and palettes.css; the tokens are plain CSS custom properties, so there is no Tailwind config to extend. Tailwind 3 and Vue 2 are not supported.',
    },
    {
      q: 'Does it work with Nuxt and server-side rendering?',
      a: 'Yes. In Nuxt it is a plain Vue dependency: import components from rei-kit as usual. Every component is SSR-safe, and a test renders each one on a server. There is no Nuxt module, and none is needed.',
    },
    {
      q: 'How accessible are the components?',
      a: 'Components follow WAI-ARIA patterns for keyboard use, focus and labelling, and every palette is checked against WCAG AA contrast in light and dark. Overlays trap and return focus, and motion turns off under prefers-reduced-motion.',
    },
    {
      q: 'How do I switch themes?',
      a: 'Set one attribute on the root element: data-material picks the material, data-palette the palette, and a dark class picks the mode. No component changes; every surface follows.',
    },
    {
      q: 'How big is it, and is it tree-shakeable?',
      a: `Each component is its own tree-shakeable module with no runtime dependencies. Measured minified and gzipped, with Vue excluded, a button costs ${kb(SIZE.button)} of JavaScript, a button, an input and a modal together ${kb(SIZE.trio)}, and every component ${kb(SIZE.all)}. The shared core CSS is ${kb(SIZE.css)}, paid once whatever you import.`,
    },
    {
      q: 'Is rei-kit AI-ready?',
      a: 'Yes. Every component page has an AI prompt tab with a ready-to-paste prompt, and the site publishes llms.txt and llms-full.txt listing every component and its usage. Fully typed props give AI coding tools such as Copilot, Cursor and Claude an exact contract, so the code they write matches the real API.',
    },
    {
      q: 'What licence is it under?',
      a: 'MIT. It is free for personal and commercial use, and the source is on GitHub.',
    },
    {
      q: 'How is it different from shadcn-vue, Nuxt UI, PrimeVue or Vuetify?',
      a: 'rei-kit is an npm package you update, not code you copy in, and it ships one role-based token system that changes material and palette at runtime. PrimeVue and Vuetify are larger and older, with more components and enterprise features; shadcn-vue gives you the source to own; Nuxt UI is built around Nuxt. Pick rei-kit if you want Tailwind 4, runtime theming and a small dependency-free footprint.',
    },
  ],
  hero: {
    changeOne: 'Change one attribute.',
    everySurface: 'Every surface follows.',
    sub: (count: number, button: string) =>
      `${count} accessible Vue 3 components for Tailwind CSS 4. Four materials, ten WCAG-checked palettes and dark mode, from the same markup. A button costs ${button}.`,
    copyInstall: 'Copy install command',
    copied: 'Copied',
    copyError: 'Could not copy',
    browse: 'Browse components →',
    searchHint: '⌘K to search',
    stageCaption: 'The same card shown in four materials: quiet, glass, brutal and soft.',
    tourPause: 'Pause the tour',
    tourPlay: 'Play the tour',
    pause: 'Pause',
    play: 'Play',
    palette: 'Palette',
  },
  card: {
    name: 'Aiko Tanaka',
    greeting: 'Good evening, Aiko',
    streak: 'Day 21 of your streak',
    days21: '21 days',
    saved: 'Saved this month',
    days: 'Days',
    words: 'Words',
    recall: 'Recall',
    level: 'JLPT N4',
    progress: 'JLPT progress',
    reminder: 'Daily reminder',
    save: 'Save progress',
    undo: 'Undo',
  },
  nav: {
    why: 'Why rei-kit',
    looks: 'Materials and palettes',
    effects: 'Effects',
    install: 'Install',
    step1: '1. Install',
    step2: '2. Import the styles',
    step3: '3. Use a component',
    ai: 'AI-friendly',
    faq: 'FAQ',
  },
  install: {
    eyebrow: 'Install',
    title: 'Install rei-kit in three steps.',
    step1: 'Add the package',
    step2: 'Import the styles',
    step3: 'Use a component',
    guide: 'Read the full install guide →',
  },
  features: {
    title: 'Sharp as a razor.',
    titleEnd: ' Light as a feather.',
    lead: (count: number, button: string, trio: string, all: string, css: string) =>
      `${count} components. A BaseButton costs ${button} of JavaScript; a button, input and modal together cost ${trio}, and every component ${all} (minified, gzipped, Vue excluded). The core CSS is ${css}, paid once.`,
    weightsLabel: 'Measured JavaScript cost, minified and gzipped',
    weightButton: 'a BaseButton',
    weightTrio: 'button + input + modal',
    weightElement: 'same three in Element Plus',
    weightPrime: 'same three in PrimeVue',
    blocks: [
      {
        title: 'AI-ready from the first prompt',
        body: 'Every component page has an AI prompt tab you can paste straight into your assistant, and the site ships llms.txt and llms-full.txt. Typed props give Copilot, Cursor and Claude a precise contract, so generated code compiles instead of guessing.',
      },
      {
        title: 'TypeScript and JavaScript, both first-class',
        body: 'Every example is shown in TypeScript and JavaScript. Props, emits and slots are fully typed with no any, so autocomplete and type checks work out of the box.',
      },
      {
        title: 'Accessible by default',
        body: 'Components follow WAI-ARIA patterns for keyboard, focus and labelling; overlays trap and return focus. Every palette is checked for WCAG AA contrast in light and dark, and motion respects prefers-reduced-motion.',
      },
      {
        title: 'One attribute switches the look',
        body: 'Set data-material and data-palette on the root and every surface follows: quiet, glassmorphism, neobrutalism or soft, across ten palettes, light or dark. No component changes, no Tailwind config to extend.',
      },
    ],
    lightTitle: 'Light, measured',
    lightBody: (element: string, prime: string, trio: string) =>
      `In our bench, the same three components take ${element} in Element Plus and ${prime} in PrimeVue, against ${trio} here.`,
  },
  ai: {
    badge: 'AI / LLM',
    title: '100% AI/LLM-friendly modern UI kit',
    pitch:
      'Every component carries a JSDoc written for the next reader, human or model, so generated code uses the real props instead of guessing.',
    hoverTitle: 'Hover BaseCombobox in your editor',
    hoverLabel: 'JSDoc shown on hover for BaseCombobox',
    points: [
      'Every example is a real file, type-checked against the component’s props, then copied into the JSDoc your editor shows on hover.',
      'Every component page has an AI prompt tab: a goal, the prompt it makes, ready to paste into your assistant.',
      'The site ships llms.txt and llms-full.txt, a map and a one-line summary of every component.',
    ],
    goalLabel: 'What are you building?',
    promptLabel: 'Prompt',
    copyPrompt: 'Copy prompt',
    copied: 'Copied',
    openInClaude: 'Open in Claude',
    newTab: ' (opens in a new tab)',
    note: 'Built in your browser. Nothing is sent anywhere until you click.',
  },
  evidence: {
    label: 'Evidence',
    title: 'Smaller as you use more of it.',
    lead: "Every kit is small in a demo. This one is a flat stylesheet and per-component JavaScript, so the tenth component costs almost nothing — the opposite shape from a kit that ships its styles inside its JavaScript. Here is what that looks like on a real screen: ten components, bundled the way each kit's own documentation sets it up.",
    chartLabel: 'Total bundle size at ten components, by kit',
    smaller:
      'A quarter smaller at three components; {strong}. Seven more components cost this kit about 5 KB and cost the others 60 to 125, because only the JavaScript grows here.',
    smallerStrong: (times: string) => `${times}× smaller at ten`,
    drawn:
      "Drawn with the kit's own {chart}, from the file {file} writes. It is a table underneath, the scale starts at zero, and a test fails if the numbers are not the published version's.",
    numbersTitle: 'The numbers, both cases',
    colKit: 'Kit',
    colJs: 'JavaScript',
    colCss: 'CSS',
    colTotal: 'Total',
    caption: (suite: string) => `Bundle size by kit — ${suite}`,
    caveat:
      'Three components is the case {least} favourable to a flat stylesheet, and it is still the one this kit wins. Nothing has been measured past ten, and these are ten components imported rather than an app using them. The ten-component row uses {dataTable} and not the plainer {baseTable}, because the others bring a data grid and the comparable part is the heavier one. Run it yourself: {command}. Measured {date}.',
    least: 'least',
    cssTitle: (size: string) => `Where the flat ${size} goes`,
    cssBody:
      "Nearly all of it is one file: every component's styles, shipped whole. That is what an app using three components carries — and what an app using ninety never pays again.",
    donutLabel: 'What the mobile.css preset is made of',
    stylesheet: {
      components: 'Component styles',
      tokens: 'Tokens and utilities',
      palettes: 'Ten palettes, both modes',
      motion: 'Motion',
      materials: 'Four materials',
    },
    a11yTitle: 'It does not claim to be accessible',
    a11yLead:
      'It has checks that go red instead, and each was verified by breaking the thing it guards. Three of the 1,333, to show what kind of thing they are:',
    headline: [
      {
        what: 'ArrowLeft, in Arabic, must move forward',
        why: 'ten components were walking backwards through themselves, and it type-checked, rendered and passed axe',
      },
      {
        what: 'every example audited open, not just closed',
        why: 'a menu, a dialog and a combobox list are exactly where the ARIA lives',
      },
      {
        what: 'the real tarball, installed into three apps',
        why: 'every one of their own test suites runs against it before a release goes out',
      },
    ],
    restTitle: 'The rest, and what is still not measured',
    guards: [
      'One case per file, reading every stylesheet for a property that picks a side — a `padding-left` where `padding-inline-start` was meant — and for a one-sided gradient with no right-to-left counterpart. It found 61 on its first run.',
      'One case per control, pressing ArrowLeft in a right-to-left document and asserting it went forward. Ten components were walking backwards through themselves. It type-checks, it renders, it passes axe, and only somebody reading Arabic sees it.',
      'axe on every usage example, and again with each one opened. A menu, a dialog and a combobox list are exactly where the ARIA lives, and a closed-state audit says nothing about any of them.',
      'Reads every component for a focus ring. A missing one compiles, renders, and passes every other check in the project.',
      'One case per component for a hex value, and one for a `text-white` on a filled role. Neither is a colour a palette can follow — and white on this kit’s own warning measures 2.3:1.',
      'Names every runtime export of all six entries. A kit compiles perfectly well without an export nothing inside it happens to call.',
      'Fails if a component has no usage sample, no description, or no behaviour test. The documentation cannot fall behind the package.',
      'Packs the real tarball, installs it into three separate apps and runs each one’s whole gate. The only check that imports the package the way an app does.',
    ],
    notMeasuredTitle: 'What is still not measured.',
    notMeasured:
      '{strong} These run in jsdom, which has no layout, so contrast and focus order are out of reach — the axe rules for both are switched off rather than quietly passing, and the palettes are checked by measuring their pairings instead. That needs a real browser, and until it exists this page says so.',
  },
}
