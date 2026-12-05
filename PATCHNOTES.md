# Patch notes

What each release means for an app that installs this. `CHANGELOG.md` is the
other half: it records _why_ a change was made and reads like an argument.
This file answers two questions only — **what you gain**, and **what you have
to do to take it**.

Versions follow [semver](https://semver.org). Since 1.0.0 a minor adds and a
patch fixes; neither removes an export, renames a prop, or changes what a
component renders for the same input. A breaking change waits for the next
major and arrives with its reason written down.

> **A note on the `0.x` releases below.** A caret range at `0.x` does not cross
> a minor: `^0.2.1` resolves to `<0.3.0`, so publishing 0.3.0 upgraded nobody,
> and two of this kit's three consumers sat two minors behind for exactly that
> reason. From `^1.0.0` a caret behaves the way you expect.

---

## Coming

What is planned, why, and the measurement behind it. Each line is a file two or
more apps have written separately — the number is how much of it is identical
today, so it is a promise about duplication rather than a wish list.

Dates are not given. A part ships when a consumer can adopt it in the same
session, which is the rule that produced 0.5.2, 0.5.3, 0.6.1, 0.9.1, 0.12.1, 0.14.1,
0.15.0, 0.16.0, 0.17.0 and 0.18.0 — every one of those was a gap found by adopting rather than by reading.

### Considering

- **`authSchema`.** Planned for 0.15.0 and held back. The two identical copies
  are identical because both apps picked an eight-character minimum and the
  third picked ten — a product decision, which the rule keeps in the app. With
  `fieldErrors` shipped, what is left in each app is fourteen lines stating its
  own password policy. It ships if a fourth app writes the same fourteen.
- **`formatCurrency`.** One consumer has 186 lines of money handling — minor
  units, `bigint` arithmetic, `Intl` — and only its currency list is
  product-specific. `formatNumber` shipped in 2.3.0; money did not, because
  minor units and rounding are where a ledger's own decisions live.
- ~~**A sentinel in `styles.css`**~~ that warns when a CSS line is missing.
  Dropped in 2.2.0: the one-line preset removed the four lines it was
  guarding, and `pnpm size` compiles each preset and looks for component
  classes, so the silent failure it was for cannot happen without a red
  check. A runtime warning is not worth its cost once nothing can reach it.
- **`BaseRadioGroup` and `size="lg"`** had no users when this was written,
  and the note said that if a second release passed without either being
  reached for, the shape was probably wrong rather than unneeded. Twenty
  have. They stay anyway, and the reason has changed rather than survived:
  a kit is built for the ecosystem, not for the three apps that happen to
  exist here, and `AGENTS.md` now says so as a rule. Call-site counting was
  the wrong test.

### Not planned

Anything that carries a product decision. `FuriganaText`, `KanjiStrokes`,
`WordQuiz`, `ExamShell`, `DayTimeline` and their relatives stay in the app that
owns the subject. The rule is not how general a component looks — it is whether
the kit would have to learn what the app is about.

### Shipped in 1.0.0

Everything that was on this list. The showcase is published, the prop tables are
generated from the source, and every one of the 53 components has a behaviour
test that mounts it — enforced by a test, so the next one cannot arrive
without.

---

## Unreleased

**Fixes for dialogs, focus and lists, and pills that follow the theme.**

What you gain:

- A dialog, drawer or sheet that mounts already open now behaves like one:
  page locked, focus inside. Nested dialogs keep the page locked until the
  last one closes, and your own `body` overflow is restored.
- Focus goes back to the trigger after `CommandMenu` and `TourShell` close.
- Fixes in `CommandMenu`, `BaseTree`, `Dock`, `PageContents`,
  `BaseSplitter`, `DataTable` (dates and booleans sort correctly),
  `TransferList`, `useSnooze` and `AuthForm` (`busy` locks the fields).
- `v-model` on `BaseDrawer`, `BaseSheet` and `TourShell` is optional.
- `--radius-pill` / `rounded-pill` for pill-shaped controls of your own.

What you have to do: nothing. One visible change: under `brutal`, pill
controls (chips, the floating button, tab pills, close buttons) are now
square like everything else in that material. To keep them round there, set
`--radius-pill: 9999px` on `[data-material='brutal']`.

## 4.6.0

**Three new components for long pages.**

What you gain:

- `PageContents` from `rei-kit/web`: a "On this page" rail that lights the
  current section and opens into a list; `mode="button"` for narrow
  screens, `opens="start"` for a left gutter.
- `BackToTop` from `rei-kit/web`: a round button showing how far down the
  page the reader is, with a ring that fills; `for` returns focus to your
  `<main>`.
- `TextShimmer` from `rei-kit/motion`: a colour sweep across a wordmark;
  still for reduced motion.

What you have to do: nothing. Additive only.

## 4.5.0

**Fourteen new components, and the fixes a review of every preview found.**

What you gain:

- `ChatMessage`, `ChatThread`, `PromptInput`, `LineChart`, `Sparkline` and
  `PricingCard` from `rei-kit`; `BentoGrid`, `BentoCell` and `Dock` from
  `rei-kit/web`; `AnimatedBeam`, `BorderBeam`, `HeroBackdrop`,
  `SpotlightCard` and `TiltCard` from `rei-kit/motion`.
- `BaseCheckbox` and `BaseRadioGroup` draw their own controls, so they follow
  the material and match each other — in `DataTable`, `AuthForm` and every
  form of yours.
- `ErrorSummary` no longer throws the page on submit: it scrolls only as far
  as it must.
- `BaseChip variant="outline"` for a row of filters, and a chosen chip now
  fills whatever its tone.
- `BaseSheet` and `TourShell` close on a click outside the column.
  `TransferList` keeps its width as items move.
- For demos and tests: `OfflineBanner offline`, `InstallPrompt open`,
  `InstallSettings state`.

What you have to do: nothing. No prop was renamed or removed. Expect the
checkbox and radio to look drawn rather than native, and a sheet's dim to
cover the whole window on a wide screen.

## 4.1.1

**Take this one if 4.1.0 told you to move `motion.css`.** It was wrong:
that file shares no property with `tokens.css`, so where you import it
cannot matter. Only `materials.css` and `palettes.css` are asked about, and
only when you import the parts yourself rather than a preset.

## 4.1.0

**Take this one if you import the kit's parts yourself rather than the
preset.**

**What you gain.** `checkStyling` now reports a part imported too early.
`tokens.css` sets `--surface-opacity` under `:root` and a material resets it
under `[data-material='glass']`; both selectors carry the same specificity,
so whichever comes last wins. With the material first it computes to 100%
instead of 56% — the material is simply inert, with a green build, the
attribute on the element and nothing happening.

```css
@import 'tailwindcss';
@import 'rei-kit/tokens.css'; /* first */
@import 'rei-kit/materials.css'; /* then these */
@import 'rei-kit/palettes.css';
```

**What you have to do.** Nothing if you import `rei-kit/mobile.css` or
`rei-kit/web.css` — a preset orders its own parts and is not asked.

## 4.0.0

**Take this one. Two components will look slightly different, and both of
them were wrong.**

**What you gain.** A surface painted with `bg-surface` takes a colour and
nothing else — no border width, no depth, no backdrop. Those are what a
material redefines, so an element spelled that way looks right in `quiet`
and quietly ignores `glass`, `brutal` and `soft`.

- **`SegmentedControl`'s selected segment** now wears `control`. Under
  `brutal` it grows the same hard edge every other control has; before, it
  measured 0px against the field's 2px and simply floated.
- **`TourShell`'s frame** now wears `canvas`, so it carries
  `--canvas-backdrop` — the texture a material paints the page with — rather
  than only the colour.

**What you have to do.** Look at a segmented control in whichever material
you use, and at the tour shell if you have one. If you want either without
the material's edge, set its own hook: `[--control-border-width:0px]`.

And if you have ever written `bg-surface` or `bg-canvas` in your own
components without `surface`, `control` or `canvas` beside it, this is worth
a search: three apps in this family were doing it, and every one of those
elements is a surface that stopped following the page. A bare `border-hair`
is fine — that is the divider token doing its job.

## 3.7.0

**Take this one if you rebrand a colour role.**

**What you gain.** `checkStyling` now reports the trap that costs you your
palette after dark. `@theme` compiles to `:root`, which Tailwind emits
early, and the kit's own `.dark` block comes after it — so a role you restate
for the day and not for the night keeps *the kit's* colour at night. The
build is green, every other check passes, and the app simply comes up in
somebody else's palette.

It asks only about the roles the kit sets in a plain `.dark`: `canvas`,
`surface`, `muted`, `ink`, `ink-soft`, `hair`. The filled roles — `primary`,
`accent`, `negative`, `warning` and the `on-*` pair for each — live in a
`:where(.dark)` block that carries no specificity on purpose, so your brand
already survives the night and you do not have to restate them.

**What you have to do.** Run the check. If it names a role, add it to your
own `.dark` block with the value you meant:

```css
.dark {
  --color-muted: #12303a;
}
```

## 3.6.0

**Take this one if you have ever given up on a field and written your own.**

**What you gain.** `controlClass` on `BaseInput`, `BaseTextarea`,
`BaseSelect` and `PasswordInput` — classes for the control itself rather
than for the field around it:

```vue
<BaseInput
  v-model="amount"
  :label="t('transaction.amount')"
  variant="unstyled"
  control-class="control rounded-card focus-ring h-16 px-4 text-3xl font-semibold"
/>
```

`class` lands on the field, which is right — it is where Vue puts a
component's class, and a layout class means "space this field". But that
left `variant="unstyled"` with no way to paint the control it had just
stripped, which is the one thing somebody choosing it wants. An app in this
family had written a 64px amount field by hand for exactly that, and lost
the label wiring, `aria-describedby` and the material with it. It uses the
kit's field now.

Under `unstyled`, `controlClass` also takes over the 16px floor that stops
iOS zooming on focus — `text-base` cannot be beaten by a larger utility, so
the kit stops asserting it rather than overrule you. Keep the control at
16px or more.

**What you have to do.** Nothing. A field you pass no `controlClass` to
renders exactly what it did.

## 3.5.0

**Take this one and add four lines to your test suite.**

**What you gain.** A new entry, `rei-kit/check`, that asserts the install
actually happened:

```ts
import { checkStyling } from 'rei-kit/check'

it('is wired to the kit', () => {
  expect(
    checkStyling({
      css: readFileSync('src/assets/main.css', 'utf8'),
      tokens: readFileSync('node_modules/rei-kit/dist/tokens.css', 'utf8'),
    }),
  ).toEqual([])
})
```

Every line of the install can be left out and leave a green build: without
the `@source` Tailwind emits no utility the components ask for, without the
component styles they keep their markup and lose their layout, and a colour
role you never defined makes `bg-primary` emit nothing at all. Nothing else
reports any of it — not the type-check, not a component test, not the diff.
An app in this family shipped with its tab bar invisible that way.

It takes two strings and touches nothing else, so it runs at unit-test speed
with no build. Importing it from a test means your app never bundles it.

**What you have to do.** Nothing, unless you want the check.

## 3.4.0

**Take this one if you have ever wanted to put the keyboard in a field.**

**What you gain.** `BaseInput`, `BaseTextarea`, `BaseSelect` and
`PasswordInput` expose `focus()`, so a `ref` on one is finally good for
something:

```vue
<BaseInput ref="amount" v-model="value" label="Amount" />
<!-- amount.value?.focus() -->
```

Until now a `ref` gave you the component and no way through to the control,
which meant a screen that focuses its first field when a sheet opens — or
the rejected one after a submission — had to write the whole field by hand
and lose the label wiring with it. An app in this family had done exactly
that, with the reason in a comment.

Reach for `ErrorSummary` instead when the question is "did that submission
work": that is answered by moving focus to the summary, not into a field.

**What you have to do.** Nothing.

## 3.3.0

**Take this one if you have ever written your own copy button.**

**What you gain.** `CopyButton` now takes `variant="unstyled"` and a default
slot, so a shape the icon-and-label pair does not cover can still be the
kit's part:

```vue
<CopyButton :text="command" copy-label="Copy" copied-label="Copied" with-text
            variant="unstyled" class="my-pill focus-ring" v-slot="{ copied }">
  {{ copied ? 'Copied ✓' : 'Copy' }}
</CopyButton>
```

The reason this matters is the part that gets dropped when the button is
written by hand: the live region that says it copied. A button that changes
nothing but a tick leaves somebody who cannot see the tick pressing it
twice. Three copy buttons on this kit's own site had lost exactly that, which
is how the gap was found. Unstyled keeps the copying, the labels and the
announcement, and drops only the surface and the icon — so give it a focus
ring of its own.

Pair a slot with `withText`, or the button is named twice: the `aria-label`
is there to name one whose only content is an icon.

**What you have to do.** Nothing. Without the prop, `CopyButton` renders
exactly what it did.

## 3.2.1

**Take this one. A pulsing label was unreadable in three palettes.**

**What you gain.** `animate-pulse-soft` dropped to 0.72 opacity, and opacity
fades an element toward what is behind it — so at the trough, `ink` over
`canvas` measured 3.28 in Tokyo Night, 3.50 in Rosé Pine and 3.63 in
Catppuccin, all below AA. The trough is 0.88 now, which holds every shipped
palette above 4.5 in both modes.

**What you have to do.** Look at anywhere you put `animate-pulse-soft` on
text and move it onto the indicator instead — a dot, a badge, something with
its own ground. 0.88 keeps `ink` safe, but `ink-soft` sits near the contrast
floor by design and any fade at all takes it under, so this is a rule rather
than a number. The pulse itself is slightly shallower than it was; nothing
else moves.

## 3.2.0

**Take this one, especially if you build forms.** Everything here adds; a
component you do not pass the new prop to renders exactly what it did.

**What you gain.**

- **Every field can be linked to from an `ErrorSummary`.** `fieldId` is now
  a prop on `BaseInput`, `BaseTextarea`, `BaseSelect`, `BaseDatePicker`,
  `TimePicker`, `NumberInput`, `TagsInput` and `ColorPicker`. Until now only
  `FormField` and `PasswordInput` took one, which meant a form built the
  ordinary way could not be summarised — the summary's links pointed at
  nothing, and the only way out was to hand-write the control inside a bare
  `FormField`. Pass the same function to the summary and to each field:

  ```vue
  <ErrorSummary :errors="errors" :field-id="fieldId" … />
  <BaseInput v-model="email" label="Email" :field-id="fieldId('email')" />
  ```

- **Your editor now shows a sample for every component.** Hovering one gives
  its summary and a usage example taken from the kit's own type-checked
  sample files, so what you read is proven to compile.
- **And which parts it is confused with.** 52 components carry a `@see` to
  their near-neighbours, so hovering `BaseTable` tells you `DataTable`
  exists before you pick the wrong one.

**What you have to do.** Nothing. Left out, `fieldId` behaves as before and
each field generates its own id.

## 3.1.0

**Take this one freely.** It adds and changes nothing: a field with no addon
renders exactly what it rendered in 3.0.0.

**What you gain.** `BaseInput` takes two slots, `#prefix` and `#suffix` — a
currency mark, a unit, a button attached to the field:

```vue
<BaseInput v-model="weight" label="Weight in kilograms" type="number">
  <template #suffix><span aria-hidden="true">kg</span></template>
</BaseInput>
```

Given either slot the border and the ground move to a wrapper and the input
goes transparent inside it, so the edge encloses the addon at whatever width
it is and the focus ring is drawn on the group. This is what to reach for
instead of rebuilding the field by hand, which is how the generated id, the
label's `for` and `aria-describedby` get lost.

One thing the kit will not decide for you: whether the addon is read out. A
`₺` beside a field already labelled "Amount" is decoration and belongs
behind `aria-hidden`; a unit that is the only place "kilograms" appears
belongs in the label instead.

**What you have to do.** Nothing. `variant="unstyled"` has no surface to
attach an addon to and does not grow one.

## 3.0.0

**Take this one. It is a major because two values moved, not because the kit
did.** No export was removed, no prop renamed, nothing was added as a
dependency, and the install is still the same two lines. Upgrading is a
version bump for almost every app.

**What you gain.** A value you write now goes where you wrote it.

- **`class` and `style` on `BaseInput`, `BaseTextarea` and `PasswordInput`
  land on the field.** They used to go to the `<input>` inside it, so
  `class="mt-4"` spaced the input from its own label instead of spacing the
  field. Every other attribute — `placeholder`, `autocomplete`, `inputmode`
  — still reaches the control, which is the whole reason those three route
  attributes at all.
- **Corners follow the radius tokens.** Five components were writing
  Tailwind's sizes (`rounded-xl`, `rounded-[28px]`) rather than this kit's
  roles, so an app that set `--radius-card: 0` got square cards holding
  rounded tiles. There is a new role, `--radius-control` (12px), for the
  shape four of them were drawing by hand.
- **A playground on the documentation.** Forty-two components can be driven
  by their props on the docs page — change `variant` or `size` and both the
  component and the code beside it follow.

**What you have to do.**

1. **Search for `class` and `style` on those three components.** A layout
   class (`mt-*`, `mb-*`, `col-span-*`, `flex-1`) was already landing in the
   wrong place and now lands in the right one — leave it. A class meant for
   the input itself (`w-32`, `text-center`, `font-mono`) now applies to the
   field, and has to move.
2. **Nothing for the radii.** One corner changes: a `variant="link"` button
   goes from 2px to 3px. The other four shapes are byte-for-byte what they
   were.

## 2.25.0

**Take this one, and expect small colour shifts.** A real browser audit
found this kit shipping unreadable text in five components and six palettes
below WCAG AA. Fixing it changes what some parts render:

- **Tinted badges and chips carry dark text now**, not coloured. A
  `BaseBadge tone="success"` was green-on-faint-green at 1.46:1 in the worst
  palette. The colour has not gone anywhere — it is the ground and the
  border, which is what `BaseAlert` always did.
- **`BaseCalendar`'s other-month days are no longer dimmed** by an opacity
  on top of an already-soft ink.
- **Six palettes moved values** — Rei, Nord, Solarized, Gruvbox, Tokyo Night
  and Rosé Pine. Mostly their dark-mode red, which was their light-mode red
  reused on a dark ground.

Nothing moves position and nothing changes size. If you have screenshots in
your own tests, regenerate them.

**You gain `pnpm test:browser`** if you work on the kit: contrast as
painted, whether a focus ring is really drawn, and ten stored pictures of
the shapes that carry the most layout. It replaces opening three apps and
comparing by eye.

**Your editor explains the kit now.** Hovering a component used to say
nothing for 85 of the 105, because a doc comment inside `<script setup>`
never reaches the `.d.ts`. It does now.

**Action required:** none in code. Look at any screen where you use
`BaseBadge`, `BaseChip` or a coloured `PriceCard` icon, and regenerate
visual baselines if you keep them.

## 2.24.0

**Take this one if you use `BaseMenu`, `BaseCombobox` or `BaseHoverCard`
anywhere below the fold.** All three pinned their panel under the trigger,
so a menu button near the bottom of a window opened a list that ran off the
screen. They flip above now, slide back in from the window edge, and
re-measure while the page scrolls under them. `BasePopover` already did;
`BaseDatePicker`, `TimePicker` and `ColorPicker` had it through the popover.

**And if you use `ScrollArea` or `VirtualList` with a height.**
`class="max-h-56"` on `ScrollArea` did nothing — it landed on the wrapper
and the viewport grew to its contents. For `VirtualList` that was worse than
spilling: it sizes its window from that box, so it rendered every row of the
list. If you worked around this with a wrapper `div` of your own, you can
drop it.

**You gain `BarChart` and `DonutChart`.**

```vue
<BarChart
  :series="spend"
  label="September spending"
  :value-label="(value) => `${value} ₺`"
  :fill="(item) => (item.key === 'rent' ? 'bg-primary' : 'bg-muted')"
/>
```

`BarChart` is a real table underneath — every label a row heading, every
number printed beside its bar — so the data reads with the picture switched
off. Its scale starts at zero and no prop changes that. `DonutChart` hides
the ring and puts every name and value in the legend beside it. Bars
compare, the ring composes; reach for bars when things need ranking.

Neither is a chart library. No axes, no legends of their own, no time
scales, no stacking.

**Two smaller fixes you may have copied.** `ScrollArea` counted a disabled
button as a way in, so a box holding only disabled controls denied itself
the focus stop that was its only way in. And the dialog trap skipped
`<summary>`, so a `<details>` inside a dialog let Tab out of it.

**Action required:** none. Nothing renders differently for the same input in
a left-to-right page with an unconstrained scroll area — and if yours was
constrained, it now behaves the way you wrote it.

## 2.23.0

**You gain `PasswordInput`** — the one field whose value is hidden from the
person typing it, with a reveal that is a real button.

```vue
<PasswordInput
  v-model="password"
  label="Password"
  toggle-label="Show password"
  autocomplete="new-password"
/>
```

One label, not two: the button keeps its name and carries `aria-pressed`,
because a name that changes under a focus that has not moved is not
reliably re-read. If you hand-wrote one of these, check yours for the three
that usually go wrong — a `<button>` with no `type` submits the form when
somebody looks at their own password, a `<span>` is not focusable at all,
and the characters appearing is visual feedback only.

**Your right-to-left layouts work.** If your app has an RTL locale, this is
the release to take. The kit is written in logical properties throughout and
none of them did anything until 2.22.0 set `dir` on the document; this
release is the rest of it, which no stylesheet scanner could see:

- **The arrow keys were mirrored in ten components.** `ArrowLeft` means
  "back through the list" only left to right. `ToggleGroup`, `BaseTabs`,
  `BaseToolbar`, `BaseCalendar`, `BaseRating`, `PinInput`, `BaseTree`,
  `BaseSplitter`, `TourShell` and `ActivityGrid` were all walking backwards
  through themselves.
- **`BaseSplitter` was dragged the wrong way**, so its handle ran away from
  the pointer.
- **`BaseSlider`'s filled track** ran from the left while the thumb started
  on the right.
- **`ActivityGrid` opened on the oldest week** instead of the newest.

**You also gain `elementDirection(element)` and `horizontalStep(key, element)`**,
which is what the kit reads those keys through. If you have written a roving
tabindex of your own beside the kit's, it needs the same answer.

**Action required:** none, and nothing changes in a left-to-right app — the
1148 tests that existed before this release still pass unaltered. If you
support an RTL locale and were working around the old behaviour, remove the
workaround.

## 2.22.0

**You gain four things a keyboard or a screen reader needs**, each of which
an app had to write by hand:

- **`SkipLink`** (`rei-kit/web`) — WCAG 2.4.1, Level A. The bare
  `<a href="#main">` most sites ship scrolls the page and leaves focus
  inside the header, so the next Tab is the second nav item and the link has
  done nothing while looking like it worked. This moves focus itself.
- **`AnnounceHost` + `announce()`** — for what has no component: a filter
  that narrowed a list to three, a draft that saved itself. Render one
  `AnnounceHost` per app. It is not for anything visible.
- **`createRouteAnnouncer`** (`rei-kit/app`) — the other half of
  `createTitleGuard`. A single-page app has no page load, so the title
  changes, the view is replaced and a reader is told nothing. Register it
  **after** the title guard.
- **`ErrorSummary`** — what a rejected form says at the top of itself.
  Give each `FormField` a `fieldId` and hand the summary the same function,
  or its links point at nothing.

**`BaseCheckbox` takes `indeterminate`** — the select-all box every app
writes by hand, because it is a DOM property with no markup for it — and
`labelHidden`, for a box in a row that already says what it is.

**`createI18nRuntime` now sets `dir` as well as `lang`.** This is the one to
know about. Every logical property in the kit was inert without it, so an
app that added Arabic would have rendered mirrored the wrong way with every
check green.

**Action required:** if you set `dir` yourself, you can stop. If your app is
left-to-right only, you will see an explicit `dir="ltr"` appear on `<html>`
and nothing else change.

## 2.21.0

**You gain `ScrollArea` and `VirtualList`.**

`ScrollArea` is the box you were writing with `overflow-auto` and
`no-scrollbar`: it puts back the only sign on screen that there is more
along the row, as a fade at whichever edge has content past it. It becomes
a named focus stop **only** when it overflows and holds nothing focusable —
a row of buttons already moves under the keyboard.

`VirtualList` renders only the rows near the viewport, and every row still
states its real place with `aria-setsize` and `aria-posinset`. Ten thousand
names rendered twenty at a time otherwise read as a list of twenty, and as a
*different* list after each scroll.

**Action required:** none. `BaseTable`, `DataTable` and `CodeBlock` scroll
through `ScrollArea` now; their focus stop became conditional, so a table of
links no longer costs a Tab press for nothing.

## 2.20.0

**You gain `ActivityGrid`** — a year of days as a shape you can read at a
glance: a streak, a gap, a habit.

```vue
<ActivityGrid
  :days="lastNDays(365)"
  label="Your year"
  :level-for="(key) => LEVELS[count(key)]"
  :day-label="(key) => `${format(key)}: ${count(key)} entries`"
/>
```

It is a real `<table>` — weekdays down, weeks across — because the
column-flowing CSS grid everyone writes first puts the DOM in a different
order from the picture, and every keyboard laid over it afterwards then
describes a shape that is not on screen. The whole year is one tab stop.
`levelFor` returns a class: the kit does not know whether four of something
is a lot.

**Action required:** none. If you have a year heatmap of your own, this
replaces it.

## 2.19.0

**You gain four parts a kit should have had.**

- **`BaseDrawer`** (`rei-kit/web`) — a panel in from the edge of a wide
  screen, for what a site keeps *beside* the page: filters, a cart, a menu
  that outgrew its bar. `BaseSheet` belongs to a thumb and is pinned to the
  430px shell column, so a desktop had nothing for this shape. `side` is
  `start`/`end`, so it follows the writing direction without you asking.
- **`BaseContextMenu`** (`rei-kit/web`) — the right-click menu, **and
  Shift+F10 and the Menu key**, which is the half usually missing because
  it is the half with no mouse in it. Without those, the actions in it do
  not exist for anyone not holding a mouse.
- **`BaseHoverCard`** (`rei-kit/web`) — for when the answer is a *thing*
  rather than a sentence. A tooltip is wired with `aria-describedby`, which
  flattens its contents to text: a card with a name, an avatar and a link
  would read as one run-on string and the link could not be reached at all.
- **`CodeBlock`** (`rei-kit`) — a sample as written, with no highlighting
  and no `v-html`. Highlight it yourself and put the result in the slot.

**Two faults fixed that you may have copied.** `CodeBlock` is a focus stop
while it can scroll — a box that scrolls sideways and cannot take focus
cannot be scrolled by a keyboard at all, and the end of a long line is
simply unreachable. And `BaseModal` and `BaseMenu` now share their
behaviour through `useDialogShell` and `useMenuKeys` instead of copying it.

**Action required:** none.

## 2.18.1

**Two ARIA faults fixed, both invisible on screen.**

- **`BaseCalendar` told a reader nothing about which day was chosen.**
  `aria-selected` sat on the day `<button>`, and `role="button"` does not
  support it, so it was dropped on the floor. It belongs to the `gridcell`
  around it, which is where it is now.
- **`BaseRating` put focus somewhere a reader could not follow.** The stars
  were `<button>`s inside `role="slider"`, hidden with `aria-hidden`. A
  mouse press moved focus onto an element hidden from the accessibility
  tree, taking the slider's own focus ring with it. They are spans now.

**Action required:** none. Nothing moves and the pointer behaves exactly as
before — both were keyed off a class, never off the attribute.

## 2.18.0

**Your command menu finds things with two-word searches now.** "date picker"
used to find nothing when the words were split between the label and the
keywords; each word is matched on its own, in any order.

**Action required:** none. Anything that matched before still matches.

## 2.17.0

**You gain `BaseTimeline`** — what happened, in order, on a rail.

```vue
<BaseTimeline :events="notes" label="Notes on this habit">
  <template #default="{ event }">
    <BaseCard as="blockquote" padding="sm">{{ event.body }}</BaseCard>
  </template>
</BaseTimeline>
```

The events are your own objects: give them a `key` and a `time` (already
formatted — only you know whether the line reads "12 September" or "2 hours
ago") and add whatever else you need, and the body slot hands them back
typed. `fill` colours the marker from a class, like `ToneDot`. A slot named
for one event's key overrides the shared body.

If you hand-wrote a note feed or a status trail, this replaces it.

**Action required:** none.

## 2.16.0

**You gain `ColorPicker`** — a colour as `#rrggbb`, from the platform's own
picker, with your swatches beside it.

```vue
<script setup lang="ts">
import { ColorPicker, PALETTES } from 'rei-kit'

const brand = ref('#6b4de6')

// The swatches are yours, values and names. PALETTES is one ready source.
const swatches = PALETTES.map((p) => ({ value: p.swatch[0], label: p.name }))
</script>

<template>
  <ColorPicker v-model="brand" label="Brand colour" hex-label="Hex value" :swatches="swatches" />
</template>
```

`#abc` and capitals are accepted and handed back as `#aabbcc`, so you never
compare two spellings of one colour. Leave `hexLabel` out and there is no
hex field.

**Action required:** none.

## 2.15.0

**You gain `SliderField`** — one value, reached either way — **and a tooltip
that can follow the pointer.**

```vue
<SliderField
  v-model="opacity"
  label="Opacity"
  :min="0"
  :max="100"
  :step="5"
  decrement-label="Less opaque"
  increment-label="More opaque"
  :format="(value) => `${value}%`"
/>

<!-- For a target too big for a bubble pinned to its middle. -->
<BaseTooltip label="Tuesday, 12 September — 3 entries" follow>
  <CalendarCell />
</BaseTooltip>
```

`follow` needs JavaScript; without it the tooltip is the CSS-only one it has
always been. It also stays anchored for a keyboard and under
`prefers-reduced-motion`.

**Action required:** none.

## 2.14.0

**You gain `MegaMenu`** in `rei-kit/web` — the navigation row for a site
where a section has more in it than a row can hold.

```vue
<MegaMenu :items="items" :active="section" label="Main navigation">
  <template #products>
    <p>Everything is free while it is in beta.</p>
  </template>
</MegaMenu>
```

```ts
const items = [
  {
    key: 'products',
    label: 'Products',
    columns: [
      {
        key: 'apps',
        title: 'Apps',
        links: [{ key: 'journal', to: '/journal', label: 'Journal', description: 'A day at a time' }],
      },
    ],
  },
  // No columns: a plain link in the same bar.
  { key: 'pricing', label: 'Pricing', to: '/pricing' },
]
```

It opens on hover, on a press and on Enter; Escape closes it and gives focus
back. `vue-router` is needed for it, as it is for the other parts that
navigate.

**Action required:** none.

## 2.13.0

**You gain a combobox that handles a real list:** several answers as chips, a
list that comes from a server, and a list too long to render.

```vue
<!-- Several, as chips -->
<BaseCombobox
  v-model="recipients"
  mode="multiple"
  label="Recipients"
  :options="people"
  :remove-label="(name) => `Remove ${name}`"
  empty-label="Nobody matches"
/>

<!-- From a server. The debounce is the kit's; filter="none" stops the
     client narrowing what the server already narrowed. -->
<BaseCombobox
  label="City"
  :options="results"
  :loading="searching"
  loading-label="Searching…"
  filter="none"
  empty-label="No city matches"
  @search="search"
/>
```

A list over 150 options renders only the rows near the viewport on its own —
nothing to switch on, and `virtualizeAfter` moves the line if your rows are
unusually cheap or unusually expensive.

**Action required:** none. A combobox that asks for none of this is
unchanged.

## 2.12.0

**A money column now lines up with its own heading.** `align: 'end'` moved
the figures and left the heading on the left, in both `BaseTable` and
`DataTable` — so a column read as two. If you worked around it with a class
on the heading, you can take that out.

```vue
<BaseTable
  :columns="[
    { key: 'item', label: 'Item' },
    { key: 'status', label: 'Status', align: 'center' },
    { key: 'amount', label: 'Amount', align: 'end' },
  ]"
  :rows="rows"
  caption="September spending"
/>
```

`align: 'center'` is new; `start` and `end` are unchanged.

**Action required:** none.

## 2.11.0

**You gain a dialog that changes shape with the screen, a confirmation that
asks beside the button, a time field and a description list:**

```vue
<ResponsiveDialog v-model="open" title="Delete this account?" close-label="Close" tone="alert" />
<BasePopconfirm
  message="This entry will be deleted."
  confirm-label="Delete"
  cancel-label="Cancel"
/>
<TimePicker v-model="at" label="Reminder" hours-label="Hour" minutes-label="Minute" />
<DescriptionList :items="facts" layout="inline" />
```

Times go in and out as `HH:mm`, the way dates go in and out as
`YYYY-MM-DD`.

**Action required:** none.

## 2.10.0

**You gain a tags field that understands a paste** — "vue, html, css"
becomes three tags — and a listbox that only highlights a row while it is
being used, so nothing looks selected when it is not.

**Action required:** none.

## 2.9.0

**You gain a tree, a splitter, a toolbar and a transfer list** — all in
`rei-kit/web`, and all driven by the keyboard as well as the pointer.

Two fixes: a `BaseChip` that both selects and removes no longer nests one
button in another, and a `BasePopover` keeps its place when the page
scrolls under it.

**Action required:** none.

## 2.8.0

**You gain a data table, a command palette and a listbox:**

```vue
<DataTable v-model:sort="sort" v-model:selected="picked" :columns="columns" :rows="rows" … />
<CommandMenu v-model="open" :groups="groups" hotkey="k" … />
<BaseListbox v-model="people" mode="multiple" :options="options" label="People" />
```

The table and the palette are in `rei-kit/web` — a phone shows a list, not
nine columns, and has no ⌘ to press.

**Action required:** none.

## 2.7.0

**You gain the basics:** `BaseSeparator`, `BaseSkeleton`, `BaseKbd`,
`BaseChip`, `AvatarStack`, `BaseLink`, `CopyButton`, `BaseRating`,
`FileDrop` and `TagsInput`.

Each has a copyable sample on the
[showcase](https://ramazandogna.github.io/rei-kit/#api), and the parts that
name something — a chip's remove button, a rating's score, a file's remove
button — take those words from you rather than inventing English ones.

**Action required:** none.

## 2.6.0

**You gain a calendar and a date picker:**

```vue
<BaseDatePicker
  v-model="period"
  mode="range"
  label="Report period"
  :presets="[
    { label: 'Last 7 days', value: () => ({ start: addDays(todayKey(), -6), end: todayKey() }) },
  ]"
  previous-label="Previous month"
  next-label="Next month"
/>
```

Dates go in and out as `YYYY-MM-DD` keys — the same ones `toDateKey`,
`addDays` and the rest of the kit's date utilities speak. What a reader sees
is `Intl` in their own language.

**Action required:** none.

## 2.5.0

**You gain a popover, a toggle group, a number field, a code field, a ring
and a stepper — and an undo on any toast:**

```ts
toast.success(t('entry.deleted'), {
  action: { label: t('common.undo'), onClick: () => restore(entry) },
})
```

Each has a copyable sample on the [showcase](https://ramazandogna.github.io/rei-kit/#api).

**Action required:** none.

## 2.4.1

**You gain a `BaseReveal` that animates what is already on screen**, on
load and when a list re-mounts. Nothing to change.

## 2.4.0

**You gain a kit that is clean under vue-tsc's `strictTemplates`**, and a
`text-shimmer` you can paint in your brand:

```html
<h1 class="text-shimmer [--shimmer-band:var(--color-accent)] [--shimmer-base:var(--color-primary)]">
  Every look.
</h1>
```

`CountUp` no longer shows decimals while counting to a whole number.

**Action required:** none. `BaseInput`'s `v-model` now takes the type of
whatever you bind — a string ref, a number ref, or a form library's
`string | undefined` — and all three apps built on the kit pass their full
checks against it unchanged.

## 2.3.1

**You gain a copyable sample for every component**, in TypeScript and
JavaScript, on the [showcase](https://ramazandogna.github.io/rei-kit/#api). The
showcase also has a step-by-step Get started guide.

**Action required:** none. Documentation only.

## 2.3.0

**You gain `rei-kit/motion`: counters, rotating words, reveals and a marquee.**

```vue
<script setup lang="ts">
import {
  NumberTicker,
  CountUp,
  TextRotate,
  TypeWriter,
  BaseReveal,
  BaseMarquee,
} from 'rei-kit/motion'
</script>
```

- `NumberTicker` rolls digits like a note counter; `CountUp` counts up once
  it is on screen.
- `TextRotate` and `TypeWriter` animate a word or a line.
- `BaseReveal` animates content in on scroll; `BaseMarquee` scrolls a row
  without end.
- New utilities: `animate-float`, `animate-pulse-soft`, `animate-glow`,
  `animate-wiggle`, `animate-pop`, `text-shimmer`.

All of them stand still for readers who ask for less motion, and render
their final state on a server.

**Action required:** none. On the presets the utilities are already there.
On the individual imports, add `@import 'rei-kit/motion.css';` to use them.

## 2.2.0

**You gain a two-line install.**

```css
@import 'tailwindcss';
@import 'rei-kit/mobile.css'; /* or rei-kit/web.css for a wide site */
```

That line replaces the seven you wrote before, including the `@source`
path whose `../` depth you had to count. It brings every material and
palette too.

**Action required:** none. Your current imports keep working. To switch,
replace them, `@source` included, with the preset line and keep your
`@theme` after it.

## 2.1.0

**You gain focus you can see and dialogs that hold, whatever your app is mounted on.**

- Moving through a `SegmentedControl` with Tab shows where you are now.
- `BaseSheet`, `BaseModal` and `TourShell` take the page behind them out of
  reach even when the app is not mounted on `#app`, and a closed sheet gives
  focus back to what opened it.
- `focus-ring` — one utility for the focus ring of any control you draw
  yourself: `<button class="focus-ring …">`.

**Action required:** none.

## 2.0.0

**You gain the whole look of the kit as two attributes.**

```html
<html data-material="glass" data-palette="nord"></html>
```

```css
@import 'rei-kit/tokens.css';
@import 'rei-kit/materials.css'; /* quiet · glass · brutal · soft */
@import 'rei-kit/palettes.css'; /* ten palettes, light and dark */
@import 'rei-kit/styles.css';
```

```ts
import { useMaterial, usePalette } from 'rei-kit'

useMaterial().value = 'brutal'
usePalette().value = 'catppuccin'
```

Four materials change what surfaces are made of — frosted glass, hard-edged
brutalism, soft raised clay, or the quiet default. Ten palettes change the
colour: Nord, Dracula, Catppuccin, Solarized, Gruvbox, Tokyo Night, Rosé Pine,
and the kit's own Rei, Sakura and Matcha. Every palette's text pairings are
measured against WCAG AA in both modes before it ships.
[Try them live →](https://ramazandogna.github.io/rei-kit/)

**Glass needs something behind it.** Put your page on the `canvas` utility —
it carries the material's backdrop.

**Paint surfaces with the surface utilities** — `surface`, `surface-raised`,
`surface-overlay`, `control` — and reach depth as `shadow-(--shadow-card)`.
A hand-written `border bg-surface shadow-lg` stays quiet whatever the material
is.

**Action required — a short look, not a migration.** Nothing is removed or
renamed, but the default look moved, which is why this is a major:

- `warning` and `positive` buttons have dark text (white failed contrast)
- dark mode has a lighter `primary`, `accent`, `negative` and `warning`
- `negative` is a shade deeper, cards have a faint shadow, `StatCard` has a fill
- an app test that asserts a kit component's exact classes may need updating

To keep a 1.x value, override the token: `--shadow-card: none`,
`--color-on-warning: #fff`, and so on.

**To take it:** `pnpm add rei-kit@^2.0.0`. A `^1` range will not move on its
own — that is semver doing its job.

---

## 1.0.3

**Nothing changes in the package.** The `v1.0.2` tag was rewritten after release,
so npm's provenance attestation — which is signed and cannot be edited — names a
commit that is no longer on `main`. This release is built from the current
history, so the attestation and the repository agree again.

`1.0.2` stays installable and its contents were never affected.

---

## 1.0.2

**The showcase is in English**, and the overlays section explains the difference
between a modal, a sheet and a menu instead of assuming you know. `BaseSheet`
now says outright that its narrow width on a desktop is deliberate — it is
pinned to the phone shell's column, which read as a bug to anyone who had not
built a phone app with this kit.

**To take it:** nothing changes in the package.

---

## 1.0.1

**Fixed:** the Kakehashi link in the README pointed at a repository that does
not exist. It is `kakehashi-nihongo`.

**The showcase is a documentation site now** —
[ramazandogna.github.io/rei-kit](https://ramazandogna.github.io/rei-kit/). A
menu listing every component, filterable by name and grouped by entry point,
that marks where you are; a hero with an install line that copies itself; and
an address for every section, so a link to `BaseModal` is a link you can send.

**To take it:** nothing changes in the package.

---

## 1.0.0

**You gain a version number that means something.**

Until now the major was `0`, and at `0.x` a caret range does not cross a minor:
`^0.14.1` resolves to `<0.15.0`, so every release was a deliberate act on your
side. From here, `^1.0.0` is safe to take — minors add, patches fix, and neither
removes an export, renames a prop, or changes what a component renders for the
same input. A breaking change waits for 2.0.0 and arrives with its reason
written down.

**The last of the 1.0.0 list is done.** Twelve components had no behaviour test;
they have one now, and a test enforces that the next one cannot arrive without.
Mounting is the bar rather than a coverage number: a component never mounted in
a test is a component whose props have never been passed.

**Fixed, and worth reading if you use `BaseSheet`:** it required
`<div id="sheet-root">` in your `index.html` and nothing said so. Without it the
sheet opened, blocked the page and rendered nothing — Vue warns about the
missing teleport target and carries on, so the build stays green. The node is
created on demand now. If you already declare one, it is kept.

**To take it:** `pnpm add rei-kit@^1.0.0`. Nothing is removed and nothing is
renamed; if you are on 0.20.x this is a version bump and no more.

---

## 0.20.0

**You gain** a kit you can look at, read, and finish a form with.

**[ramazandogna.github.io/rei-kit](https://ramazandogna.github.io/rei-kit/)** —
every component, live, with its props. It showed 22 of 53 before; the 31 it left
out were the ones hardest to install correctly.

The prop tables are generated from the source, and a test asserts the catalogue
matches the package's exports in both directions. Nothing ships undocumented and
nothing is documented that no longer exists.

```ts
import { BaseTable, BaseCombobox, BaseSlider } from 'rei-kit'
```

`BaseTable` requires its caption — a table without one is announced as "table"
and nothing else — and makes its own horizontal scroller focusable, so a
keyboard can read a wide table at all.

`BaseCombobox` is for a list long enough that reading it is the problem. Below a
few dozen options `BaseSelect` is still better: it opens the platform's own
picker, which on a phone is a wheel no web control matches.

`BaseSlider` wraps the native range input rather than replacing it, so the
keyboard, the touch target and the announcements are the platform's. Pass
`format` and `aria-valuetext` says "45 minutes" instead of "45".

**To take it:** `pnpm add rei-kit@^0.20.0`. Nothing is removed.

---

## 0.19.0

**You gain** four controls the kit should have had, found by reading it as
somebody installing it cold rather than by waiting to be asked.

```ts
import { BaseMenu, BaseSwitch, BaseAvatar, BaseSpinner } from 'rei-kit'
```

`BaseMenu` is the dropdown. Take it for the keyboard: arrows move and wrap,
Home and End jump, Escape closes, Tab leaves, focus moves in on open and back
to the trigger on close. Items are found by role, so mix whatever you like.

```vue
<BaseMenu :label="t('nav.account')">
  <template #trigger><BaseAvatar :label="t('nav.account')" /></template>

  <RouterLink to="/profil" role="menuitem">{{ t('nav.profile') }}</RouterLink>
  <hr />
  <button type="button" role="menuitem" @click="signOut">{{ t('auth.signOut') }}</button>
</BaseMenu>
```

`BaseSwitch` is for a setting with no Save after it — `role="switch"`, so it is
announced as on/off rather than checked/unchecked. Reach for `BaseCheckbox`
when something else commits the change.

`BaseAvatar` draws a figure by default and initials on request. `BaseSpinner`
needs a label, because a spinner with no accessible name is a decoration that
happens to be the only thing on screen.

**To take it:** `pnpm add rei-kit@^0.19.0`. Nothing is removed.

---

## 0.18.2

**Fixed:** `BaseDisclosure` still required the `title` prop after 0.18.1 added
the slot, so using the slot did not type-check. Pass one or the other now.

**To take it:** take this with 0.18.1 if you use the slot.

---

## 0.18.1

**You gain** a `title` slot on `BaseDisclosure` and `BaseAccordion`, for when
the question needs its own size or markup:

```vue
<BaseDisclosure v-model="open">
  <template #title><span class="text-base sm:text-lg">{{ q }}</span></template>
  {{ a }}
</BaseDisclosure>
```

The `title` prop still works and is still the short way.

**To take it:** nothing.

---

## 0.18.0

**You gain** everything `rei-kit/web` was meant to have.

```ts
import { BaseTooltip, BaseTabs, BasePagination, BaseBreadcrumb, BaseDisclosure } from 'rei-kit/web'
```

0.17.0 held four of these back because no consumer had written one. That was
the wrong test — `AGENTS.md` says no counting of call sites — and this release
undoes it. You should not have to hand-write a pagination control because the
kit's authors' apps do not paginate.

`BaseTooltip` needs no JavaScript: it is shown by `:hover` and `:focus-within`,
so it survives prerendering and a reader with scripting off. Pass the trigger
through the slot to get the `aria-describedby` wiring:

```vue
<BaseTooltip :label="t('copy.hint')" v-slot="{ describedBy }">
  <button :aria-describedby="describedBy" @click="copy">⧉</button>
</BaseTooltip>
```

`BaseTabs` is in-page tabs with the keyboard behaviour the pattern requires:
Tab in once and out once, arrows to move, Home and End for the ends. `v-model`
carries the active key.

`BasePagination` emits `change` with a number; routing is yours. `previousLabel`
and `nextLabel` are required because the arrows are glyphs.

`BaseDisclosure` is one accordion row. Reach for it instead of `BaseAccordion`
whenever the list is yours — when the rows are staggered, interleaved, or come
from somewhere the accordion cannot see.

**To take it:** `pnpm add rei-kit@^0.18.0`. Nothing is removed, so nothing
breaks.

---

## 0.17.2

**Fixed:** `NavLinks` still ignored `class="hidden"` after 0.17.1. A scoped
component's root rule outranks a utility class no matter how it is written —
Vue's `[data-v-hash]` supplies the specificity — so the layout moved off the
root entirely. Style the root freely now.

**To take it:** nothing. If you worked around 0.17.0 with a wrapper, you can
drop it.

---

## 0.17.1

**Fixed:** `NavLinks` ignored `class="hidden"`. Its root declared
`display: flex` at the same specificity as the utility and later in the
cascade, so the nav showed on a phone. The layout is inside `:where()` now, so
your class always wins.

**To take it:** nothing, unless you shipped 0.17.0 with a responsive class on
`NavLinks` — in which case take this and drop the wrapper you needed.

---

## 0.17.0

**You gain** a fifth entry point for wide sites.

```ts
import { BaseModal, BaseAccordion, NavLinks } from 'rei-kit/web'
```

A phone app never downloads it, the same way a wide site never downloads
`rei-kit/app`.

`BaseModal` is the dialog, and it is not `BaseSheet` with different padding — a
sheet slides from the bottom edge and belongs to a thumb, a modal appears in the
middle of what you were reading. Take it for the parts that are invisible when
they are missing: focus moves in and comes back, Tab wraps instead of walking
out, Escape closes, the page underneath stops scrolling and starts again even if
the dialog is unmounted while open.

```vue
<BaseModal
  v-model="open"
  :title="t('exam.warnTitle')"
  :close-label="t('common.close')"
  tone="alert"
>
  {{ t('exam.warnBody') }}
  <template #actions>
    <BaseButton variant="quiet" @click="open = false">{{ t('common.cancel') }}</BaseButton>
    <BaseButton @click="start">{{ t('exam.begin') }}</BaseButton>
  </template>
</BaseModal>
```

`dismissible: false` removes the close button and stops Escape, for a dialog
that has to be answered.

`BaseAccordion` keeps every answer in the markup — which is what a crawler and
a reader without JavaScript get — and animates the panel from `0fr` to `1fr`.
`headingLevel` is a prop because the level depends on what is above it and
getting it wrong breaks the page outline.

`NavLinks` takes the same items as `TabBar` without the icon.

**Smaller than promised, on purpose.** The plan listed eight components and
three shipped; the rest had no user, or would have been the wrong answer. The
reasoning is in `CHANGELOG.md` and it is the same rule that has been in force
all along — a component nobody reached for is a guess at a shape.

**To take it:** `pnpm add rei-kit@^0.17.0`. Nothing is removed, so nothing
breaks.

---

## 0.16.1

**Fixed:** `FabButton` shipped without a focus ring. It was an unstyled
`BaseButton` in the app it came from and inherited one; as a bare `<button>` it
had none, so a keyboard user could not see where they were.

**To take it:** nothing, unless you shipped 0.16.0 — in which case take this.

---

## 0.16.0

**You gain** the phone frame itself, and the five smaller things that sat
around it.

```ts
import {
  TabShell,
  OfflineBanner,
  FabButton,
  createAuthGuard,
  createTitleGuard,
  createQueryDefaults,
  createWriteReport,
} from 'rei-kit/app'
import { toRedirectPath } from 'rei-kit'
```

`TabShell` replaces the outer half of `App.vue`: the textured field, the
desktop credits, and the shell card itself. The layout switch and the
`RouterView` stay yours — that is the part that differs between apps, and
keeping it outside the frame is what stops a page that throws from taking the
tab bar with it.

```vue
<TabShell>
  <template #aside><AppCredits /></template>
  <template #chrome><UpdatePrompt /></template>

  <component :is="layoutComponent">
    <RouterView v-slot="{ Component, route }">
      <Transition :name="tabTransition.name.value">
        <component :is="Component" :key="route.path" :class="pageClass" />
      </Transition>
    </RouterView>
  </component>
</TabShell>
```

The lattice colour is `--rk-lattice` (and `--rk-lattice-alpha`); set it wherever
you set your theme. It defaults to the ink colour, which is legible against
anything the tokens can produce.

`createTabTransition` gained `name` — the `<Transition>` name for the current
direction, empty when there is nothing to slide. That empty string matters: an
unnamed `<Transition>` still runs a default `v-*` animation.

`createAuthGuard` takes what differs and nothing else:

```ts
router.beforeEach(
  createAuthGuard({
    isAuthenticated: () => useAuthStore().isAuthenticated,
    signIn: { name: 'LoginView' },
    // redirectQuery: 'next'      — if your login screen reads a different key
    // home: '/kurslar'           — if a signed-in visitor has somewhere fixed to be
    // ready: () => auth.init()   — if a session has to be restored first
  }),
)
router.afterEach(createTitleGuard('Kakei'))
```

It does nothing while prerendering, so an SSG build does not write a login page
into a file meant to be content.

**Read this one even if you take nothing else.** Every redirect the guard builds
goes through the new `toRedirectPath`, which drops the URL fragment. Supabase's
implicit OAuth flow returns the access and refresh tokens in that fragment; a
fragment never reaches a server, but copied into `?redirect=` it does — into the
access log, into `Referer`, into history. If your guard passes `to.fullPath`
straight into a query parameter, it is leaking tokens today. Either adopt the
guard or wrap that one call:

```ts
query: {
  redirect: toRedirectPath(to.fullPath)
}
```

`createQueryDefaults()` returns the defaults object, not a client, so the kit
does not depend on TanStack Query and your `queryClient` stays the module-level
singleton your auth store calls `clear()` on.

`createWriteReport` takes functions, not strings, so the wording follows a
language switch instead of freezing at build time.

**To take it:** `pnpm add rei-kit@^0.16.0`. Nothing is removed, so nothing
breaks.

---

## 0.15.0

**You gain** the sign-in screen, which three apps had written four times.

```ts
import { AuthForm, fieldErrors } from 'rei-kit/app'
import { toAuthMessageKey } from 'rei-kit/supabase'
```

`AuthForm` is both modes in one component — `mode="signIn"` or `mode="signUp"`.
It renders the OAuth button, the divider, the fields, remember-me and the
submit button; it does not sign anybody in. You get `submit` with the values
and you hand back `busy` and `error`, because the store, the redirect and the
wording of a failure are yours.

```vue
<AuthForm
  mode="signIn"
  :labels="{
    email: t('auth.email'),
    password: t('auth.password'),
    confirmPassword: t('auth.confirmPassword'),
    submit: t('auth.signIn'),
    submitBusy: t('auth.signingIn'),
    google: t('auth.google'),
    or: t('auth.or'),
    rememberMe: t('auth.rememberMe'),
  }"
  v-model:remember="rememberMe"
  :busy="busy"
  :error="serverError ? t(serverError) : ''"
  :validate="(values) => fieldErrors(loginSchema(), values)"
  @submit="onSubmit"
  @google="onGoogle"
>
  <template #header>…</template>
  <template #foot>…</template>
</AuthForm>
```

Every string is a required prop. There are no English defaults to forget to
override.

Two labels are also switches, because a label you do not pass is a thing you do
not want: omit `google` and there is no OAuth button, omit `or` and there is no
divider, omit `rememberMe` and there is no checkbox. Remember-me renders on
`signIn` only — a new account has nothing to remember.

`fieldErrors(schema, values)` turns any validator with a `safeParse` into the
`validate` prop. It is typed structurally, so the kit does not depend on Zod and
you do not install one to use the form.

`toAuthMessageKey(error)` returns `'authError.invalid_credentials'` rather than
a sentence, so an error stored before a language switch still reads correctly
after. Pass `{ extraCodes: ['validation_failed'] }` for codes your locale files
cover beyond the shared nine; `AUTH_ERROR_CODES` is exported so you can test
that they do.

**To take it:** `pnpm add rei-kit@^0.15.0`. Nothing is removed, so nothing
breaks. If you are replacing a vee-validate login view, `validate` plus
`fieldErrors` does what `useForm` and `toTypedSchema` were doing and you can
drop both packages.

---

## 0.14.1

**Fixed:** `TourShell`'s slide transition shipped as scoped CSS and therefore
never applied — a scoped rule cannot reach slot content. It is in
`rei-kit/shell/mobile.css` now, so make sure you import that shell if you use
`TourShell`.

**To take it:** nothing, unless your guide's slides had no animation, in which
case they now have one.

---

## 0.14.0

**You gain** the last three parts the two phone apps had written twice.

```ts
import { LocaleSheet, TourShell } from 'rei-kit/app'
import { InstallSettings } from 'rei-kit/pwa'
```

- **`TourShell`** — the onboarding frame: teleport, `inert`, focus, arrow keys,
  the slide direction and the progress track. Your slides go in the slot.
- **`LocaleSheet`** — a settings row that opens a language list. Pass endonyms.
- **`InstallSettings`** — the settings row that offers installing again after
  the card was dismissed.

**To take it:** nothing.

---

## 0.13.0

**You gain** two entry points for the parts a phone app is built from.

```ts
import { AuthShell, createTabTransition, useThemeSync } from 'rei-kit/app'
import { InstallPrompt, UpdatePrompt, useInstall, watchInstallability } from 'rei-kit/pwa'
```

```ts
// main.ts — beforeinstallprompt fires once and early
watchInstallability()

// shared/lib/tabs.ts
export const tabs = createTabTransition(['today', 'week', 'year', 'profile'] as const)
router.afterEach((to, from) => tabs.resolve(to.meta.tab, from.meta.tab))
```

```vue
<UpdatePrompt
  :open="needRefresh"
  :title="t('pwa.updateTitle')"
  :body="t('pwa.updateBody')"
  :action="t('pwa.reload')"
  :dismiss-label="t('pwa.later')"
  @update="updateServiceWorker(true)"
  @dismiss="needRefresh = false"
/>
```

Why: two phone apps had written all of it twice. `AuthLayout.vue` was
thirty-seven lines with no difference at all between them; the install card was
111 lines differing in a storage key and a colour.

The service worker stays yours — `virtual:pwa-register/vue` is a build-time
module a library cannot import, so `UpdatePrompt` takes `open` and emits
`update`.

**To take it:** nothing. Both are new entries; the main barrel is unchanged.

---

## 0.12.1

**Changed:** a `BaseCard` with no head and no foot no longer wraps its content
in a div — the padding is on the card, so your layout classes land on the
content:

```vue
<BaseCard padding="md" class="flex items-center gap-4">…</BaseCard>
```

Before this, that `flex` reached the border and not the content, so you had to
add back the div the component exists to remove.

**To take it:** nothing, unless you were styling `> div` inside a plain card.

---

## 0.12.0

**You gain** a `BaseCard` you can actually use, and a `ProgressBar` that can be
thin.

```vue
<BaseCard padding="sm">…</BaseCard>
<BaseCard padding="none"><ul class="divide-hair divide-y">…</ul></BaseCard>
<ProgressBar :value="done" :max="total" size="sm" :label="t('course.progress')" />
```

`BaseCard` shipped with `px-5 py-4` baked in and was used by nobody: across the
three apps, thirty-five hand-written card surfaces used `p-3`, `p-4`, `p-5` and
`p-1`, and never that pair. If you have a `border-hair bg-surface rounded-card
border p-4` div, it is now `<BaseCard>`.

**To take it:** nothing, but the default padding changed from `px-5 py-4` to
`p-4`. Nothing was using it, which is the point.

---

## 0.11.3

**You gain** a row that can be selected:

```vue
<BaseButton variant="row" :pressed="selected === node.id" @click="pick(node)">…</BaseButton>
```

If you were writing `:class="on ? 'chip-on' : 'chip-off'"`, that is now
`:pressed="on"` on a `secondary pill xs` button — `chip-off` was `secondary`
and `chip-on` was `secondary` pressed, exactly. You also get the `aria-pressed`
those hand-written pairs never had.

**To take it:** nothing.

---

## 0.11.2

**Changed:** `quiet` fills on hover for text buttons too, not only icons.
0.11.0 drew that line at the wrong place — an editor toolbar's buttons carry
words and fill identically. If you want a text action with no surface at any
point, that is `variant="link"`.

**To take it:** nothing, unless you were relying on a quiet _text_ button
staying flat on hover — use `link` for that.

---

## 0.11.1

**You gain** `variant="destructive"`:

```vue
<BaseButton variant="destructive" icon :aria-label="t('common.delete')"><Trash2 /></BaseButton>
```

Quiet until hovered, then negative. Use `danger` for the filled button that
confirms a deletion, and this for the one that offers it.

**If you were writing `variant="quiet" class="hover:text-negative"`, stop.**
That class and quiet's own `hover:text-ink` set the same property at the same
specificity, so which one applied depended on stylesheet order — it was a coin
toss, fifteen times across the three apps.

**To take it:** nothing.

---

## 0.11.0

**You gain** the row, and an icon button that behaves like the ones you were
writing by hand.

```vue
<!-- a line in a list that is also a control -->
<BaseButton variant="row" @click="open(node)">{{ node.name }}</BaseButton>

<!-- the icon button you already had, without the classes -->
<BaseButton variant="quiet" icon :aria-label="t('common.edit')"><Pencil /></BaseButton>

<!-- and the chip, which was expressible all along -->
<BaseButton variant="secondary" pill size="xs">{{ tag }}</BaseButton>
```

- **`variant="row"`** is full width, start-aligned, and fills on hover. Sized by
  padding rather than height so it can hold two lines, and it does not press —
  a full-width line that scales looks like the list moved.
- **`quiet` + `icon`** now fills on hover. A quiet text action still does not:
  a square hit area has bounds the reader cannot see, a line of text has its own.

Why: the 117 hand-painted `unstyled` buttons across the three apps read as a
specification. `.tree-row`, `.row`, `.header-action` were all the same row;
`.icon-button` and `.stepper` were the same icon button; `.chip-off` was
already `secondary pill xs` and nobody had found it.

**To take it:** nothing.

---

## 0.10.1

**You gain** a `BaseInput` that holds a number:

```vue
<BaseInput v-model="viewsOffset" type="number" :label="t('admin.blog.offset')" min="0" />
```

It was typed to `string`, so a number field meant a string ref and a conversion
on each side. Same widening `BaseSelect` took in 0.5.3.

**To take it:** nothing. The type only widened.

---

## 0.10.0

**You gain** `variant="unstyled"` on `BaseInput`, `BaseTextarea` and
`BaseSelect` — the same escape hatch `BaseButton` already had.

```vue
<!-- a search field inside a row that is itself the bordered box -->
<BaseInput
  v-model="query"
  type="search"
  variant="unstyled"
  label-hidden
  :label="t('search')"
  class="min-w-0 flex-1 bg-transparent outline-none"
/>
```

You keep the label, the generated id, `aria-describedby` and the error; you
supply the surface. The 16px line is held either way, because the iOS zoom is
caused by the font size and not by the border.

**To take it:** nothing. `default` is what you have.

---

## 0.9.1

**Fixed, and worth taking before you adopt `size="sm"` on a phone:** it applied
`text-sm` to text fields, and iOS zooms the viewport when it focuses an input
under 16px — and does not zoom back. If your app has
`input { font-size: 16px }` in its base layer, a utility class from the kit was
overriding it.

`BaseInput` and `BaseTextarea` now stay at 16px at every size; `size` changes
the label and the spacing instead. `BaseSelect` still shrinks, because a select
opens a picker rather than a caret.

**You gain** the input types that were missing: `search`, `tel`, `url`, `date`,
`time`, `datetime-local`. Those were the ones being hand-written.

```vue
<BaseInput v-model="occurredOn" type="date" size="sm" :label="t('transaction.date')" />
```

**To take it:** nothing.

---

## 0.9.0

**Action required — one line.**

`tokens.css` no longer contains the phone shell. Add the shell your app is:

```css
@import 'rei-kit/tokens.css';
@import 'rei-kit/shell/mobile.css'; /* phone-shaped: shell-frame, page-slide, the screen slide */
@import 'rei-kit/shell/web.css'; /* a site: .shell column, a short fade between pages */
```

If you skip it the shell disappears on the first screen — this fails loudly,
not quietly.

**You gain** `shell/web.css`, which did not exist. `.shell` is the page's column
as a class, for the places where `PageContainer` is awkward: a `<header>` whose
bar spans the window while its contents line up with the text, a `<footer>`, a
hero that paints edge to edge. Plus a short page fade.

Why: `tokens.css` was shipping a 430px column, a full-viewport height and an
iOS sheet curve to a wide course site, which downloaded them in order to ignore
them — and had no counterpart of its own to reach for.

---

## 0.8.0

**You gain** a way to say that something happened.

```vue
<!-- once, at the app root -->
<ToastHost :close-label="t('common.close')" />
```

```ts
const toast = useToast()

toast.success(t('habit.saved'))
toast.danger(t('common.failed'))
const id = toast.info(t('export.preparing'), { duration: 0 }) // stays
toast.dismiss(id)
```

The word "toast" appeared zero times across all three apps — there was nothing
to reach for, so every save, delete and export finished in silence.

Worth knowing before you wire it:

- **Not for form errors.** A rejected field says so beside itself, where the
  eye already is and where it stays until fixed. Use `FormField`'s `error` and
  `BaseAlert` for those; use this for what has already happened.
- **It announces politely.** A toast does not interrupt a screen reader
  mid-sentence.
- **Three at a time**, oldest pushed out; the clock pauses on hover and focus.
- `ToastHost` renders nothing on a server, so a prerendered page is unaffected.

`BaseSheet`'s close button now has a focus ring it never had. Nothing else
about it changed.

**To take it:** add `ToastHost` once at your app root. Everything else is opt-in.

---

## 0.7.1

**Fixed:** `BaseButton` transitioned `transform` only, so its hover colour
snapped instead of fading — in every app, on every variant. `transition-colors`
appears 106 times across the three consuming apps; this was the one interactive
surface not doing it.

**To take it:** nothing. Hovers get smoother; `unstyled` still imposes no
transition of its own.

---

## 0.7.0

**You gain** a button you can build your own controls out of.

```vue
<!-- a picker cell: the kit's semantics, your paint -->
<BaseButton
  variant="unstyled"
  :pressed="value === scale"
  class="flex flex-1 flex-col items-center gap-2 py-1"
  @click="pick(scale)"
>…</BaseButton>

<!-- a success action -->
<BaseButton variant="positive">{{ t('install.action') }}</BaseButton>
```

- **`positive`, `warning`, `accent`** complete the colour roles. `tokens.css`
  declares five and the button exposed two.
- **`pressed`** makes it a switch: `aria-pressed` is written, and ghost, quiet
  and secondary take a filled look when on. Omit it and nothing changes.
- **`variant="unstyled"`** gives you the element, the `as` switch, the disabled
  handling and the focus ring, and no appearance at all.

Why: there were 58 raw `<button>` elements in 24 files that already used
`BaseButton` — reached for the kit, gave up halfway down the same file. The kit
offered all of its appearance or none of itself, and those places needed
everything except the appearance.

**To take it:** nothing. All three are additive and every default is what you
already had.

---

## 0.6.1

**You gain** `variant="quiet"` — soft ink that darkens on hover, with no
surface at any point.

```vue
<BaseButton variant="quiet" icon :aria-label="t('common.close')"><X /></BaseButton>
```

Use `ghost` for a control that should recede until it is wanted and then look
like a button; use `quiet` for one that should stay out of the way even while
being used. The pair `text-ink-soft hover:text-ink` was hand-written 47 times
across the three apps, which is how this was found.

**To take it:** nothing.

---

## 0.6.0

**You gain** the two button shapes the kit could not make, and the size that
goes with them.

```vue
<BaseButton variant="link" size="xs">{{ t('entry.clearNote') }}</BaseButton>

<!-- the pair every prompt and nudge is built from -->
<BaseButton pill size="xs">{{ t('pwa.install') }}</BaseButton>
<BaseButton pill size="xs" variant="ghost">{{ t('common.later') }}</BaseButton>
```

`variant="link"` has no surface, and therefore no height and no padding —
giving it either would make it a ghost button. Use `ghost` for a control that
should recede until it is wanted, and `link` for one that is meant to read as
text.

Why now: 0.5.0 said it was about the hand-written `<button>` elements and then
converted none of them. Classifying them showed that about two thirds are app
code and always were — pickers, day cells, bespoke surfaces — and that of the
rest, the kit could express only the icon buttons. These are the other two
shapes.

**To take it:** nothing.

---

## 0.5.3

**You gain** a `BaseSelect` that holds numbers:

```vue
<BaseSelect v-model="dayOfMonth" :label="t('recurring.day')" :options="DAY_OPTIONS" />
<!-- DAY_OPTIONS: { value: 1, label: '1' }[] -->
```

It was typed to `string`, and the first two selects anyone tried to replace
with it held a day of the month. Adopting it would have meant converting out
in a getter and back in a setter, at every call site — and a component you have
to wrap in order to use is one you write yourself instead.

**To take it:** nothing. The type only widened.

---

## 0.5.2

**Fixed:** `size="sm"` was 36px tall, and every hand-written control it was
meant to replace was 40px or more — adopting it would have shrunk them all and
put each one under the 44px touch target.

Both sizes are now `h-11`. The scale is typographic: `sm` changes the type size
and quiets the label, and leaves the touch target alone.

**To take it:** nothing, unless you already adopted `size="sm"` from 0.5.1 and
wanted the shorter control — you now get a taller one. Nothing else moves.

---

## 0.5.1

**You gain** `size` on the form layer — `FormField`, `BaseInput`, `BaseSelect`,
`BaseTextarea`, `BaseCheckbox`.

```vue
<BaseSelect v-model="order" :label="t('courses.sort')" label-hidden size="sm" :options="ORDER" />
<BaseCheckbox v-model="remember" :label="t('auth.rememberMe')" size="sm" />
```

`sm` is the control that sits inside something else — a filter row, a settings
line, an aside under a form. It is `text-sm`, and its label goes quiet
(`text-xs`, `text-ink-soft`) so it does not outweigh the thing it names.

This exists because 0.5.0's form components could not replace a single
hand-written control in any of the three apps: all five hand-rolled `<select>`s
were the small one, and four of the five checkboxes were the quiet aside. The
kit only had the large one.

**Fixed:** the form controls never stated their own type size, so they
inherited whatever the page set. Two of the three apps force `font-size: 16px`
on form elements to stop iOS zooming on focus and the third does not, so the
same `BaseInput` rendered at two sizes depending on the app. `md` is now
explicitly `text-base` — which is what the apps forcing 16px already had, so
nothing moves in them.

**To take it:** nothing. `md` is the default and is what you have.

---

## 0.5.0

**You gain** a button that can be a link, and a form layer.

`BaseButton` takes `as` — `'button'` (default), `'a'` with `href`, or
`'router-link'` with `to`:

```vue
<BaseButton as="router-link" to="/kurslar">Kurslar</BaseButton>
<BaseButton as="a" href="/fiyatlandirma" variant="secondary">Fiyatlar</BaseButton>
```

**If your app wraps buttons in links, unwrap them.** `<RouterLink><BaseButton>`
renders an `<a>` around a `<button>`: invalid HTML, two stops in the tab order,
two controls announced for one thing on the screen. This is the fix.

Also on `BaseButton`: `size="lg"` (56px, for a wide page's call to action),
`icon` (square, sized to its glyph — **pass `aria-label`**), and `block` (full
width, the ordinary case under a form).

New components:

|                  |                                                                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `FormField`      | Label, hint, error and the id wiring between them. Wrap your own control in it via the slot                                                     |
| `BaseSelect`     | A native `<select>` with the chrome replaced. Takes `options`, and a `placeholder` nobody can choose back to                                    |
| `BaseTextarea`   | Multi-line, with `rows`. Growth is left to the browser's resize handle rather than moving everything below it as you type                       |
| `BaseCheckbox`   | Label beside the box, and the whole row is the hit target                                                                                       |
| `BaseRadioGroup` | `fieldset` + `legend`, because the thing being named is the question. There is no `BaseRadio`: one radio is half a choice that cannot be unmade |

**To take it:** nothing. Every addition is additive, and `BaseInput` — now
built on `FormField` — has the same props, behaviour and markup it had.

---

## 0.4.4

**You gain** a fourth `BaseButton` variant, `secondary`: bordered, on the
surface colour.

Use it for a real action that is not the one being urged — "Save draft" beside
"Publish". `ghost` had been standing in for that job and cannot do it: with no
border and no fill it reads as a caption rather than as the other half of a
choice. Keep `ghost` for a control that should recede until it is wanted.

**To take it:** nothing. Existing variants are untouched.

---

## 0.4.3

**You gain** the ability to forward your own optional values into the kit's
optional props.

If your app compiles with `exactOptionalPropertyTypes`, `:note="note"` where
`note` is `string | undefined` used to fail to type-check — under that flag
`note?: string` means the prop may be _absent_, not that it may be `undefined`.
Thirty-five props across sixteen components now read `?: T | undefined`.

**To take it:** nothing. This only widens what a prop accepts.

---

## 0.4.2

**You gain** a `bullet` slot on `PriceCard`, so the list marker can say
something the tone cannot — on the tier someone already has, the features are
things they hold rather than things they would get.

**To take it:** nothing. Without the slot the marker is what it was.

---

## 0.4.1

**You gain** `--measure-page` and `--measure-reading` as tokens, overridable in
your `@theme` like any colour role.

`PageContainer` had `75rem` baked in, so an app that had deliberately measured
its page at something else could not use the component written to replace its
hand-rolled container.

**To take it:** nothing, unless you want a different measure:

```css
@theme {
  --measure-page: 1120px;
}
```

---

## 0.4.0

The kit was extracted from a phone app and had never grown the parts a desktop
app needs.

**You gain** six components, a composable and a way to see them:

|                 |                                                                                                                |
| --------------- | -------------------------------------------------------------------------------------------------------------- |
| `PageContainer` | One measure, centred, with the page's gutters. `wide` for a page, `reading` for prose at ~68 characters        |
| `BaseCard`      | A bordered surface with optional head and foot slots. `interactive` opts into the lift and press               |
| `BaseAlert`     | info / success / warning / danger, by role. `assertive` decides whether a screen reader interrupts             |
| `BaseBadge`     | A small standing label. Never a control                                                                        |
| `ProgressBar`   | Clamped rather than trusted — computed progress arrives as 101, as -3, and as NaN                              |
| `ErrorBoundary` | Catch, report, reset on navigation. The fallback is a slot, so the icon and the wording stay yours             |
| `useMediaQuery` | Starts `false` and resolves on mount, so a prerendered page is not built for a screen the server does not have |

Also: `pnpm showcase` runs a page that wires the kit exactly the way the README
tells you to, so a broken install shows up there before it ships.

**Fixed:** `VERSION` was the literal string `'0.0.0'` and nothing ever rewrote
it. If you displayed it anywhere, it was lying.

**To take it:** nothing. Every addition is additive, and no existing export
changed name, props or behaviour.

If you have a hand-rolled error boundary, this is the one to delete — keep your
icon and your sentence in the `fallback` slot and let the kit do the catching.

---

## 0.3.1

**You gain** readable Supabase errors, and a `denied` kind for a request that
was understood and refused.

The mapper had gated on `error instanceof PostgrestError`, and supabase-js does
not return an instance — so it declined every error it existed for and
`permission denied for table enrollments` reached the screen as "Something went
wrong."

**Action, if applicable:** an exhaustive `switch` over `AppErrorKind` with no
`default` needs a `denied` branch. Nothing else is affected. Treat `denied` as
"sign in again", not as a fault.

---

## 0.3.0

**You gain** `PriceCard` — a pricing tier with every string handed in: name,
price, cadence, features, the call to action, and whether it is the featured
one. Nothing about money, currency or plan names lives in the kit.

**To take it:** nothing.

---

## 0.2.4

**Fixed:** `SkeletonList` treated `rowHeight` as a class name while every call
site passed a CSS length, so loading states rendered at zero height and looked
like nothing had rendered at all. It now accepts either.

---

## 0.2.3

**Fixed:** `applyTheme` no longer requires `window.matchMedia` to exist. jsdom
supplies a document and no `matchMedia`, so **your component tests** could
throw `window.matchMedia is not a function` on mounting anything that called
`useTheme`. Some embedded webviews behave the same way.

---

## 0.2.2

**You gain** the ability to import the kit on a server, which is what
prerendering with `vite-ssg` needs.

A single `import { BaseButton } from 'rei-kit'` used to throw `document is not
defined` before anything rendered: `use-today` armed its midnight timer at
module scope. `useVisualViewport`, `applyTheme` and the i18n runtime had the
same class of problem.

**Two things stay your job,** because only your app knows the answer:

- **The theme.** `applyTheme` does nothing without a document, so prerendered
  HTML carries no `.dark`. Set it before hydration with a small synchronous
  script in `index.html`, or the first paint flashes light.
- **Today's date.** `useToday()` on a server is the _server's_ today — a
  different day from the visitor's either side of midnight. Render anything
  derived from it on the client.

**To take it:** nothing.

---

## 0.2.1

**Fixed, and worth upgrading for:** `vue-router` was inlined into the bundle,
so your app got a second copy — and a second copy of a library that works
through provide/inject is not a spare copy. Its injection key differs, so
`TabBar` injected a router your app had never provided and threw during
`setup`.

**Action:** any app on 0.2.0 that renders `TabBar` or `LocaleLinks` should
upgrade.

---

## 0.2.0

**You gain** `TabBar` — a floating bottom navigation bar, generic over the tab
key — and `GoogleButton`.

**Do not use 0.2.0.** See 0.2.1: `vue-router` is inlined here.

---

## 0.1.0

First release: 15 components, 6 composables, 8 utilities, a generic i18n
runtime and an optional Supabase entry, extracted from Hibi.

**To take it:** three CSS lines and a `@source`. See the README — leaving any
of them out fails quietly, and the components come out unstyled.
