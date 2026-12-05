/**
 * The docs pages, in sidebar order. The command palette and the docs route
 * both read this, so a page cannot be searchable and missing, or the reverse.
 * `sections` are the page's H2s (level 1) and the steps or parts under them
 * (level 2): the contents beside the docs links and ⌘K link to them.
 */
export const DOC_PAGES = [
  {
    slug: 'install',
    title: 'Install',
    summary: 'From an empty folder to your first themed screen.',
    sections: [
      { id: 'install-package', label: 'Install the package' },
      { id: 'runs-on', label: 'Runs on' },
      { id: 'start', label: 'Get started' },
      { id: 'requirements', label: 'What it runs on', level: 2 },
      { id: 'step-create', label: '1. Create a Vue app', level: 2 },
      { id: 'step-tailwind', label: '2. Add Tailwind CSS 4', level: 2 },
      { id: 'step-kit', label: '3. Add rei-kit', level: 2 },
      { id: 'step-styles', label: '4. Import the styles', level: 2 },
      { id: 'step-use', label: '5. Use a component', level: 2 },
      { id: 'step-screen', label: '6. Build a screen', level: 2 },
      { id: 'make-it-yours', label: 'Make it yours', level: 2 },
    ],
  },
  {
    slug: 'conventions',
    title: 'Conventions',
    summary: 'Learn three components and predict the rest.',
    sections: [{ id: 'rules', label: 'The rules' }],
  },
  {
    slug: 'theming',
    title: 'Theming',
    summary: 'Materials, palettes and mode, and how to override one part.',
    sections: [
      { id: 'axes', label: 'Three axes' },
      { id: 'axes-materials', label: 'Materials', level: 2 },
      { id: 'axes-palettes', label: 'Palettes', level: 2 },
      { id: 'axes-live-h', label: 'All three, live', level: 2 },
      { id: 'override', label: 'Override one component' },
    ],
  },
  {
    slug: 'motion',
    title: 'Motion',
    summary: 'Things that move, on purpose, and what reduced motion does.',
    sections: [
      { id: 'motion', label: 'Parts' },
      { id: 'motion-ticker', label: 'NumberTicker', level: 2 },
      { id: 'motion-count', label: 'CountUp', level: 2 },
      { id: 'motion-rotate', label: 'TextRotate', level: 2 },
      { id: 'motion-type', label: 'TypeWriter', level: 2 },
      { id: 'motion-reveal', label: 'BaseReveal', level: 2 },
      { id: 'motion-marquee', label: 'BaseMarquee', level: 2 },
      { id: 'motion-shimmer', label: 'Shimmer', level: 2 },
      { id: 'motion-text-shimmer', label: 'TextShimmer', level: 2 },
      { id: 'motion-attention', label: 'Attention', level: 2 },
      { id: 'reduced', label: 'Reduced motion' },
    ],
  },
  {
    slug: 'accessibility',
    title: 'Accessibility',
    summary: 'WCAG AA palettes, APG keyboard patterns, tested.',
    sections: [{ id: 'what', label: 'What is covered' }],
  },
  {
    slug: 'performance',
    title: 'Size and speed',
    summary: 'Smaller as you use more of it.',
    sections: [
      { id: 'evidence', label: 'Evidence' },
      { id: 'evidence-css', label: 'Where the CSS goes', level: 2 },
      { id: 'evidence-a11y', label: 'What it does not claim', level: 2 },
    ],
  },
  {
    slug: 'rtl',
    title: 'Right to left',
    summary: 'Every component mirrors, arrow keys included.',
    sections: [{ id: 'try', label: 'Try it' }],
  },
  {
    slug: 'check',
    title: 'Check your setup',
    summary: 'Find out why a component renders unstyled.',
    sections: [{ id: 'run', label: 'Run the check' }],
  },
] as const

export type DocSlug = (typeof DOC_PAGES)[number]['slug']
