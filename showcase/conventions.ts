/**
 * The rules every component follows, so a reader who has used three of them
 * can guess the fourth. One table, read twice: by the Conventions docs page
 * and by `scripts/prerender-showcase.mjs`, which writes it into `llms.txt`
 * for a model that reads the site instead of rendering it. Plain data and
 * erasable TypeScript only, so Node can import it without a build step.
 */
export interface Convention {
  /** What the rule is about, e.g. "Size". */
  topic: string
  /** The rule itself, one sentence. */
  rule: string
  /** A short example in template syntax. */
  example: string
}

export const CONVENTIONS: Convention[] = [
  {
    topic: 'Size',
    rule: 'A `size` prop takes `sm`, `md` or `lg`, and `md` is the default. Form controls stop at `md`; `BaseButton` adds `xs` for a compact action.',
    example: '<BaseButton size="sm" /> <BaseInput size="sm" /> <BaseAvatar size="lg" />',
  },
  {
    topic: 'Value',
    rule: 'Every control that holds a value takes it through `v-model`. A second value has a named model, such as `v-model:expanded` or `v-model:sort`.',
    example: '<BaseSelect v-model="city" /> <BaseTree v-model="file" v-model:expanded="open" />',
  },
  {
    topic: 'Open',
    rule: 'Every overlay opens with `v-model`, and it is closed when the model is `false` or left out. Escape and the scrim set it back to `false` for you.',
    example: '<BaseModal v-model="open" title="Delete?" close-label="Close" />',
  },
  {
    topic: 'Text',
    rule: 'The kit ships no words. Every built-in text arrives as a prop ending in `Label` (`closeLabel`, `emptyLabel`, `nextLabel`), already translated. `label` is the accessible name, `title` is a visible heading.',
    example: '<CommandMenu label="Commands" empty-label="Nothing found" />',
  },
  {
    topic: 'Status tone',
    rule: 'Components that report a status take `tone` from one set — `neutral`, `primary`, `info`, `success`, `warning`, `danger` — each accepting the ones that make sense for it.',
    example: '<BaseAlert tone="danger" /> <BaseBadge tone="success" />',
  },
  {
    topic: 'Data tone',
    rule: 'Charts and data marks take the colour roles of the theme instead, from `primary`, `accent`, `positive`, `warning`, `negative` and `ink`.',
    example: '<Sparkline tone="positive" /> <CircularProgress tone="accent" />',
  },
  {
    topic: 'State',
    rule: '`disabled` turns a control off. `loading` is a control waiting on its own action; `busy` is a whole form or stream waiting, and passes the wait on to every control inside.',
    example: '<BaseButton loading /> <AuthForm busy />',
  },
  {
    topic: 'Style',
    rule: 'Colours, radii and shadows are roles, never values: `bg-primary`, `rounded-card`, `rounded-pill`. Change the role in `@theme` and every component follows.',
    example: '@theme { --color-primary: #6b4de6; --radius-card: 8px; }',
  },
  {
    topic: 'Behaviour without the look',
    rule: 'Components that wrap a native element take `variant="unstyled"`: the behaviour, focus and ARIA stay; the paint goes.',
    example: '<BaseButton variant="unstyled" class="my-button" />',
  },
]
