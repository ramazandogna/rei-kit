/**
 * The words of the docs pages, by page slug, and the conventions table.
 * `{name}` marks where the template puts code or a link (see `T.vue`).
 * `conventions.rules` follows the order of `CONVENTIONS` in `docs/conventions.ts`;
 * a backtick pair in a rule marks code.
 */
export default {
  common: {
    docsNav: 'Docs',
    onThisPage: 'On this page',
    eyebrow: 'Docs',
    pagesNav: 'Docs pages',
    previous: 'Previous',
    next: 'Next',
  },
  install: {
    installTitle: 'Install the package',
    installIntro:
      'Already on Vue 3.5 and Tailwind CSS 4? This line and {styles} are all you need. Starting from an empty folder, follow the steps below.',
    stylesLink: 'the two style imports',
    runsOnTitle: 'Runs on',
    platform: (vue: string, tailwind: string): string[] => [
      `Vue ${vue} (Composition API)`,
      `Tailwind CSS ${tailwind} (Vite plugin)`,
      'TypeScript (types included) and JavaScript (same API)',
      'SSR and prerendering',
      'MIT licence',
    ],
  },
  conventions: {
    rulesTitle: 'The rules',
    rulesIntro:
      'Every component follows the same few rules, so the API of one you have not used yet is mostly the API of one you have.',
    rules: [
      {
        topic: 'Size',
        rule: 'A `size` prop takes `sm`, `md` or `lg`, and `md` is the default. Form controls stop at `md`; `BaseButton` adds `xs` for a compact action.',
      },
      {
        topic: 'Value',
        rule: 'Every control that holds a value takes it through `v-model`. A second value has a named model, such as `v-model:expanded` or `v-model:sort`.',
      },
      {
        topic: 'Open',
        rule: 'Every overlay opens with `v-model`, and it is closed when the model is `false` or left out. Escape and the scrim set it back to `false` for you.',
      },
      {
        topic: 'Text',
        rule: 'The kit ships no words. Every built-in text arrives as a prop ending in `Label` (`closeLabel`, `emptyLabel`, `nextLabel`), already translated. `label` is the accessible name, `title` is a visible heading.',
      },
      {
        topic: 'Status tone',
        rule: 'Components that report a status take `tone` from one set — `neutral`, `primary`, `info`, `success`, `warning`, `danger` — each accepting the ones that make sense for it.',
      },
      {
        topic: 'Data tone',
        rule: 'Charts and data marks take the colour roles of the theme instead, from `primary`, `accent`, `positive`, `warning`, `negative` and `ink`.',
      },
      {
        topic: 'State',
        rule: '`disabled` turns a control off. `loading` is a control waiting on its own action; `busy` is a whole form or stream waiting, and passes the wait on to every control inside.',
      },
      {
        topic: 'Style',
        rule: 'Colours, radii and shadows are roles, never values: `bg-primary`, `rounded-card`, `rounded-pill`. Change the role in `@theme` and every component follows.',
      },
      {
        topic: 'Behaviour without the look',
        rule: 'Components that wrap a native element take `variant="unstyled"`: the behaviour, focus and ARIA stay; the paint goes.',
      },
    ],
  },
  motion: {
    reducedTitle: 'Reduced motion',
    reducedBody:
      'Everything that moves checks {query}. Counters show their final value, marquees stop, rotating text holds one word, and effects render a static frame. No animation runs longer than five seconds unless you opt in with {loop}.',
  },
  accessibility: {
    whatTitle: 'What is covered',
    whatLead: 'WCAG AA palettes, APG keyboard patterns, tested.',
    whatBody:
      'Every palette pairing is measured in light and dark before it ships. Keyboard patterns follow the WAI-ARIA Authoring Practices. This is a kit, not a promise about your product: an app built on accessible parts can still be inaccessible, so test with a keyboard and a screen reader.',
  },
  performance: {},
  rtl: {
    tryTitle: 'Try it',
    switchLabel: 'Right to left',
    nameLabel: 'Name',
    namePlaceholder: 'Aiko',
    nextButton: 'Next',
    body: 'Components use logical properties, and keys that mean "next" are mirrored through the kit\'s helpers.',
  },
  check: {
    runTitle: 'Run the check',
    runBody:
      "A component that renders unstyled almost always means a missing import or a missing {source} line. {fn} reads your CSS and the kit's tokens and names the problem.",
  },
}
