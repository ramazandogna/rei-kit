/** Blocks shown on the home page and in the docs: axes, looks, motion, override, new, getting started. */
export default {
  axes: {
    label: 'Three axes',
    title: 'Change how it looks without touching a component.',
    lead: 'Three axes, each switched on its own: a {palette} redefines the eleven colour roles, a {material} redefines what a surface is made of, and {mode} is light or dark. Ten by four by two, from two attributes and a class. Motion lives in tokens any of them can tune. Components read the tokens and never ask which is active.',
    leadPalette: 'palette',
    leadMaterial: 'material',
    leadMode: 'mode',
    materials: 'Materials',
    active: 'active',
    primary: 'Primary',
    secondary: 'Secondary',
    accent: 'Accent',
    delete: 'Delete',
    copy: {
      quiet: {
        tag: 'minimalism',
        body: 'Hairline edges, tinted fills, depth you barely notice. The default, and the one that gets out of the way.',
      },
      glass: {
        tag: 'glassmorphism',
        body: 'Frosted surfaces lit along the rim, over a page with colour to see through — the spatial look. Falls back to solid for readers who ask for less transparency.',
      },
      brutal: {
        tag: 'neo-brutalism',
        body: 'Two-pixel ink borders, hard offset shadows, square corners. Buttons press into their own shadow.',
      },
      soft: {
        tag: 'claymorphism',
        body: 'Rounded and raised, lit from above, with a little spring — neumorphism that keeps a real edge, so depth is never the only boundary.',
      },
    },
    palettes: 'Palettes',
    palettesNote:
      "Seven well-known open palettes by their official values, and three of the kit's own. The on-colour for every filled role is chosen by measurement, and every text pairing in both modes clears WCAG AA — a palette that fails one does not ship.",
    live: 'All three, live',
    onTime: 'On time',
    overdue: 'Overdue',
    progress: 'Progress',
    notifications: 'Notifications',
    notificationsHint: 'The switch is the commit',
  },
  looks: {
    eyebrow: 'The three axes',
    title: '4 materials × 10 palettes × light and dark.',
    lead: 'Same markup. Pick a tile to preview, press Enter to keep it.',
    matrixLabel: 'Looks matrix',
    groupLabel: 'Material and palette',
  },
  motion: {
    label: 'Motion',
    title: 'Things that move, on purpose.',
    lead: '{code} — counters, changing words, arriving content and a handful of effects for the parts of a page that should catch the eye. Every one renders its finished state on a server and for anyone who asked their system for less motion, reads only the final value to a screen reader, and stops while you hover it. All of them together add under 2 KB.',
    parts: {
      'motion-ticker': {
        title: 'NumberTicker — a counter that rolls',
        pitch:
          'Each digit turns over on its own, like a note counter. For a balance, a score or anything that changes while someone is watching it.',
      },
      'motion-count': {
        title: 'CountUp — a figure that counts in',
        pitch:
          'Passes through every value on the way and waits until it is on screen. For the numbers on a landing page, decimals included.',
      },
      'motion-rotate': {
        title: 'TextRotate — one word that keeps changing',
        pitch:
          'Swaps a word in the middle of a sentence. Holds still while hovered, and does not move at all for readers who asked for less.',
      },
      'motion-text-shimmer': {
        title: 'TextShimmer — colour that moves, letters that do not',
        pitch:
          'A band of the palette’s primary and accent sweeps across a wordmark and back. The words never move, so it reads at every frame; it holds still on hover and for readers who asked for less motion.',
      },
      'motion-type': {
        title: 'TypeWriter — a line that types itself',
        pitch:
          'Types, holds, deletes and moves to the next line. A screen reader hears the whole line, never half a word.',
      },
      'motion-reveal': {
        title: 'BaseReveal — content that arrives',
        pitch:
          'Fades or rises into view as it scrolls in; give each item a growing delay for a stagger. Never hidden where JavaScript has not run.',
      },
      'motion-marquee': {
        title: 'BaseMarquee — a row without end',
        pitch:
          'Logos, testimonials, a ticker. Seamless without measuring anything, paused on hover, and a plain scrollable row for readers who asked for less motion.',
      },
      'motion-shimmer': {
        title: 'text-shimmer — a headline that catches the light',
        pitch:
          'One class on a heading. A band of light crosses it in the palette’s own colours; two variables turn it into your brand.',
      },
      'motion-attention': {
        title: 'Attention effects — float, pulse, glow, wiggle, pop',
        pitch:
          'Five small loops for the one thing on a screen that should be noticed. Use one at a time: a page where everything moves has nothing that stands out.',
      },
    },
    balance: 'Balance',
    earn: 'Earn',
    spend: 'Spend',
    downloads: 'Downloads',
    uptime: 'Uptime',
    buildIt: 'Build it',
    typeLines: ['Write it once.', 'Change the look.', 'Ship it.'],
    scrollsIn: 'Scrolls in, one after another.',
    replay: 'Replay',
    shipFriday: 'Ship on Friday',
    everyLook: 'Every look.',
    shimmerNote: "Used on this page's own headline, and on this section's title.",
    wordmarkNote: "The wordmark in this site's footer.",
    live: 'Live',
    useStatus: 'a status that is on',
    notifications: 'Notifications',
    useBell: 'something is waiting — press the bell',
    new: 'New',
    useArrived: 'it just arrived',
    upgrade: 'Upgrade',
    useAction: 'the one action that matters',
    useRest: 'an illustration at rest',
  },
  override: {
    label: 'One component',
    title: 'Change one part without changing the rest.',
    lead: "A palette or a material changes the page. To change a single component, set the token on that element. It is not a class override — a class loses to the kit's own about half the time, and silently, because Tailwind decides which of two equal utilities wins. A token set on the element is inherited, so there is nothing to race.",
    default: 'Default',
    button: 'Button',
    ignored: '{code} — ignored',
    note: "The fourth card is the thing most people try first, on the page so that it is not just a claim: its corners are still 16px. Nothing is broken and nothing warns you — the rule is there, and the kit's own simply comes later in the stylesheet.",
  },
  new: {
    eyebrow: 'New in this release',
    title: 'Effects that dress with the theme.',
    revenue: 'Revenue',
    chartLabel: 'Revenue by month',
    months: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
    spotlightTitle: 'Light that follows you',
    spotlightText: 'SpotlightCard, with a chart that draws itself once.',
    view: 'View →',
    readDocs: 'Read the docs →',
    dock: {
      label: 'Apps',
      home: 'Home',
      search: 'Search',
      mail: 'Mail',
      calendar: 'Calendar',
      settings: 'Settings',
    },
    chat: {
      label: 'Conversation',
      you: 'You',
      question: 'Ship it?',
      answer: 'Yes. Four materials, one attribute.',
      message: 'Message',
      placeholder: 'Ask…',
      title: 'Chat kit',
    },
    beam: {
      end: 'Your app',
      description: 'tokens.css feeds the material, the palette, and then your app.',
    },
    copy: {
      copy: 'Copy install command',
      copied: 'Copied',
      error: 'Could not copy',
    },
  },
  gettingStarted: {
    label: 'Get started',
    title: 'From an empty folder to your first screen.',
    lead: 'rei-kit sits on top of two things you install first: a Vue app and Tailwind CSS. Six steps, about three minutes. Every command follows the package manager you pick, and every sample switches between TypeScript and JavaScript — the kit ships its own types, so TypeScript gets autocomplete and checking, and JavaScript works the same without them.',
    runsOn: 'What it runs on',
    onlyIfUsed: 'Only if you use them',
    ssr: 'Works with server rendering and prerendering — nothing touches the browser on import.',
    requirements: {
      vue: 'Composition API and <script setup>',
      tailwind: 'Through its Vite plugin',
      vite: 'Or any bundler Tailwind 4 supports',
      icons: 'Icons inside a few components',
      browsers: 'Browsers',
      browsersNote: 'What Tailwind 4 targets',
    },
    optional: {
      router: 'Components that navigate: TabBar, NavLinks, BaseBreadcrumb',
      i18n: 'Only for the optional i18n runtime',
      supabase: 'Only for rei-kit/supabase',
    },
    create: {
      title: 'Create a Vue app',
      text: 'Skip this if you have one. The template follows your TS/JS choice below: {template}.',
    },
    tailwind: {
      title: 'Add Tailwind CSS 4',
      text: "The kit's styles are Tailwind utilities, so Tailwind builds them into your CSS.",
    },
    kit: {
      title: 'Add rei-kit',
      text: 'With the icon set a few components draw with. No other runtime dependencies.',
    },
    styles: {
      title: 'Import the styles',
      text: "Replace what is in your stylesheet with these two lines. They bring every component's styles, all four materials, all ten palettes and the motion utilities, and tell Tailwind where the components are.",
    },
    use: {
      title: 'Use a component',
      text: 'Import what you need from {pkg}; anything you do not import is not in your bundle. Every component below has a sample like this one.',
    },
    screen: {
      title: 'Build a screen, not a component',
      text: 'A form, because it is the most common screen and the one this kit saves the most work on. The laborious part is not the inputs — it is the generated id, the label pointing at it, the hint and the error sharing {attr}, and a summary that takes focus when the submission is rejected so nobody is left on a button that appeared to do nothing. All of that is already wired. Submit it empty.',
    },
    makeTitle: 'Make it yours — without touching a component.',
    makeLead:
      'Two decisions, each a line of CSS or one attribute: the colours, and what the surfaces are made of. Try them here — this page follows.',
    colour: {
      kicker: 'Colour',
      title: 'Pick a palette, or bring your brand',
      text: 'Ten palettes, each measured against WCAG AA in light and dark. Or set your own colours; the text on each filled colour is picked for you.',
      waysPalette: 'A palette',
      waysBrand: 'Your brand',
    },
    material: {
      kicker: 'Material',
      title: 'Decide it once, or let your users choose',
      text: 'What every surface is made of. Hibi and Kakei put the choice in their settings; one line of code does it.',
      waysOnce: 'Decide once',
      waysUsers: 'Let users choose',
    },
  },
}
