# Changelog

Notable changes per release. Versions follow [semver](https://semver.org): a
minor adds, a patch fixes, and neither changes what a component renders for
the same input. A breaking change waits for a major and arrives with its
reason here.

## Unreleased

- **`LineChart`**: `min` above `max` flips the axis, for a measure where less
  is better. It always worked; it is now documented and tested.
- **Release safety.** `api/surface.json` records the public surface of the
  built package, and CI fails on an unrecorded change; a breaking one needs a
  major version, and a tag whose bump is too small is not published. Every
  pull request also installs the packed tarball into a fixture app and builds
  it. The external-app check is advisory and no longer blocks anything.
- `PATCHNOTES.md` is folded into this file: each release's "what you have to
  do" is now its `### Upgrading` section.

### Upgrading

Nothing.

## 4.7.0 — 2026-12-05

**Fixes found by using the parts the way an app does, and a fifth radius role.**

- **`--radius-pill`** and `rounded-pill` — a pill-shaped control (a floating
  button, a chip, a tab pill, a close button) was drawn with `rounded-full`,
  which no theme could reach: `brutal` squared every card and left the pills
  round. Pill controls now read the new role; `brutal` sets it to 0.
  `rounded-full` stays for things that are circles at every theme. A test
  fails when a component reads a radius the tokens do not declare.
- **Modal surfaces** (`BaseModal` and `BaseDrawer` through the shared dialog
  shell, and `BaseSheet`) mounted already open now lock the page and take focus;
  before, one behind a `v-if` looked open and behaved like a div. The scroll
  lock is counted and gives back the app's own `overflow`, so a dialog over
  a dialog no longer unlocks the page when the top one closes, and an open
  and a close in the same tick no longer leave the page inert.
- **Focus returns** to what opened `CommandMenu` and `TourShell`.
- `CommandMenu` keeps a valid highlighted command when its list shrinks;
  `BaseTree` the same for rows collapsed from outside.
- `PageContents` leaves no document listener or timer behind when it
  unmounts while open.
- `Dock` moves its tab stop to the first item correctly.
- `BaseSplitter` ignores a drag while it has no size (it wrote `NaN`).
- `DataTable` sorts `Date` and boolean columns by value, not by their text.
- `TransferList` never adds a value twice.
- `useSnooze` treats a stored value that is not a date as no snooze.
- `AuthForm` locks its fields, not only its button, while `busy`.
- `BaseDrawer`, `BaseSheet` and `TourShell` default `v-model` to `false`,
  like `BaseModal`, instead of requiring it.
- `BackToTop`, `PageContents` and the charts read no layout while mounting.

Every fix has a test that fails without it.

### Upgrading

Nothing. One visible change: under `brutal`, pill
controls (chips, the floating button, tab pills, close buttons) are now
square like everything else in that material. To keep them round there, set
`--radius-pill: 9999px` on `[data-material='brutal']`.

## 4.6.0 — 2026-12-05

**Three parts for long pages: where you are, and the way back.**

- **`PageContents`** (`rei-kit/web`) — the contents of a long page as a
  column of short lines that opens into a titled list on hover or focus.
  The current section is the deepest one under a reading line, and at the
  bottom of the page the last one on screen, because short final sections
  never reach that line. A click scrolls (instantly under reduced motion)
  and moves focus to the section, and the chosen entry stays lit while the
  scroll passes the others. `mode="button"` opens the same list from a
  button for gutters too narrow for it; `opens="start"` grows the list into
  a left gutter instead of over the page. The current entry is bold ink on
  a deeper wash, not primary text: a role on a wash of itself fails
  contrast in several palettes.
- **`BackToTop`** (`rei-kit/web`) — a round button with the percentage read
  in the middle and a ring that fills as the page scrolls; hover or focus
  swaps the number for an arrow. Hidden, and out of the tab order, until
  `threshold` pixels have scrolled. Given `for`, it moves focus to that
  element at the top, so a keyboard is not stranded at the bottom.
- **`TextShimmer`** (`rei-kit/motion`) — a band of the primary and accent
  sweeps across a word and back while the letters stay put. Plain ink for
  reduced motion and system text colour in forced colours; holds on hover.

Size: all components 60.2 KB of JS (+1.1 KB), core CSS 25.8 KB (+0.8 KB).

### Upgrading

Nothing. Additive only.

## 4.5.0 — 2026-12-05

**Fourteen new parts, and every preview usable.**

Fourteen components: `ChatMessage`, `ChatThread`, `PromptInput`,
`LineChart`, `Sparkline` and `PricingCard` in `rei-kit`; `BentoGrid`,
`BentoCell` and `Dock` in `rei-kit/web`; `AnimatedBeam`, `BorderBeam`,
`HeroBackdrop`, `SpotlightCard` and `TiltCard` in `rei-kit/motion`. Each has
a behaviour test, a doc comment and a sample.

Reviewing every preview on the redesigned site found these in the kit:

- **`ErrorSummary` threw the page at the reader.** A plain `focus()` lets
  Chrome centre anything not wholly on screen, so a summary already in sight
  scrolled the page several hundred pixels on submit. It now moves only as
  far as it takes to show the summary.
- **`BaseCheckbox` draws its own box.** It was the browser's checkbox tinted
  with `accent-color`, the one control in the kit that ignored the material.
  Same markup and props; a hint or error now lines up under the label, and
  forced colours keep the tick visible. `BaseRadioGroup` draws its radios
  the same way, so the two are one family everywhere they appear —
  `DataTable`, `AuthForm`, `BaseCheckboxGroup` and every form an app builds.
- **`BaseListbox`**: a description on the chosen row measured 4.4:1 in
  solarized dark. It now sits halfway between `ink-soft` and `ink`.
- **`BaseSheet` closes on a click outside the column.** On a wide screen the
  dim stopped at the 430px column and a click beside it did nothing.
- **`TourShell` emits `dismiss` on a click outside the column.**
- **`UpdatePrompt`** was an `<aside>` with `role="status"`, a pairing axe
  rejects. It is a `<div>`.
- **Modifier classes are anchored to their own component.** The component
  styles are global since the redesign, so `.is-sm .rk-kbd-key` shrank a key
  inside any `.is-sm` of the app's own — or inside a small `ToggleGroup`.
  Seven components, same look.
- **`BaseChip`** takes `variant="outline"`: the surface with a hairline
  edge, for a row of filters where a tint on every chip reads as everything
  already chosen. And a chosen chip now fills whatever its tone; the tone
  rules came after the selected one, so a chosen `tone="primary"` chip kept
  its tint.
- Additive, for demos and tests: `OfflineBanner` `offline`, `InstallPrompt`
  `open` (and `install` / `dismiss` events), `InstallSettings` `state`.

No prop was renamed or removed. Hibi and Kakei pass their full gate against
the packed tarball.

### The first paint is a page, not raw text

The showcase is a client-rendered app whose shell carries real text so a
crawler has something to read. That text had no classes — the stylesheet is
utilities and component classes — so between the first paint and the moment
Vue mounted, a visitor read **black text on white**: the headline, three
paragraphs and 106 component summaries, unstyled. Measured on a throttled
connection: first paint 744ms, mounted 2257ms. A second and a half of it,
every time the site was opened.

Three things, all in the shell:

- **Inline rules for the fallback**, so the first paint is a deliberate
  screen — the kit's canvas and ink, one column, the component index quiet
  under a rule. Inline because a stylesheet of its own would be one more
  request in front of the paint it exists to fix.
- **The theme, before the first pixel.** `useTheme`, `usePalette` and
  `useMaterial` read their three keys when Vue mounts, so a reader who had
  chosen dark, or Nord, got a white rei-coloured page first and their own a
  moment later. A six-line script in the shell reads the same keys and sets
  the class and the attributes up front. That one was there before the shell
  had any text in it at all.
- **110 KB out of the first load.** The API reference and the command
  palette are now their own chunks: 106 prop tables at the bottom of the page
  and a dialog that needs a keypress were both being downloaded in front of
  the paint. First-load JavaScript 640 KB → 533 KB, and the gap measured
  2257ms → 2073ms.

`browser/first-paint.spec.ts` keeps all three: it loads the page with
JavaScript disabled and with the bundle blocked, which is the only way to
look at what a slow connection looks at. The first version of its theme check
passed with the bootstrap deleted — the assertion retried until Vue mounted
and set the class itself.

### The prop playground is gone

**It made every component look broken, which is the opposite of what a
documentation page is for.**

Driving a component from its prop table meant inventing the props a control
cannot offer — the rows of a table, the options of a select, the items of a
list. Two things followed, and both were on the page:

- A component whose data was not seeded rendered as an **empty box**:
  `VirtualList` with `rowHeight: 0` and a label reading "Label" is not a
  demonstration of anything.
- The snippet beside it printed `<BaseTable />` and `<VirtualList />`, which
  are not usages of those components at all. The one piece of code on that
  card was the one piece a reader could not copy.

So the API card is what it was: the component's name, its summary, its real
type-checked sample and its prop table. The sample is a file in
`showcase/examples/`, compiled and checked against the component's own props,
which is the honest version of the same promise — this is what it looks like
to use, and it is proven to run.

The package itself is unchanged; this is the documentation site only. Kept
from the same work: the component filter in the API reference, and the
summary line now renders its backticks as code instead of printing them.

### Upgrading

Nothing. No prop was renamed or removed. Expect the
checkbox and radio to look drawn rather than native, and a sheet's dim to
cover the whole window on a wide screen.

## 4.4.0 — 2026-10-04

**The documentation site, reviewed end to end — and what the review found in
the kit.**

Three reviews of the two public surfaces (the docs site and the npm page), as
a product manager, an engineer and a designer, then everything they found,
measured rather than taken on trust.

**In the kit**

- `PageHeader` takes `as`. It hard-coded `<h1>`, which is right for a screen
  and wrong for a screen rendered inside another page — the showcase had three
  `h1` elements because of it. The default is unchanged.
- `SkeletonList` and `BaseButton`'s loading ring kept animating under
  `prefers-reduced-motion`: both used a Tailwind animation, which carries no
  guard of its own, while every sibling in the kit stops. Measured: seven
  animations still running on a page that had asked for none. The skeleton now
  stops, like `BaseSkeleton`; the button's ring fades instead of spinning,
  like `BaseSpinner`, because an indicator that stops says the app has hung.

**On the site, for being found at all**

The page a crawler was served was **716 bytes with no prose, no links and no
component names** — everything was behind hydration, and `createMemoryHistory`
meant no section had a URL to rank. Now: a static first paint inside
`#app` that names the kit, the category and all 106 components; canonical,
Open Graph, Twitter and JSON-LD; `robots.txt`, a `404.html` and a
`sitemap.xml` of 107 URLs; an `og.png` painted with the kit's own compiled
stylesheet; and **one static page per component** at `/c/<Name>/`, with its
summary, its real prop table and its sample — written after the build from the
files the build already generates, so they cannot drift.

**On the site, for the people who get there**

- `BaseHoverCard` was used and never imported, so that demo **had not been on
  the page at all**: it rendered as a comment and threw on every load. Found by
  a new check that fails if the showcase logs anything, which also caught the
  playground seeding `''` into a date key and a locale tag, and `NumberInput`'s
  infinite bounds reaching a number input. The console is now empty.
- **200px of horizontal scroll on a phone**, from code blocks sized by their
  content: a missing `min-width: 0`. Measured 590px of document in a 390px
  viewport; now 390.
- Long samples were cut mid-word with nothing to say they continued. They now
  carry the same fade `ScrollArea` exists for, and it flips under `dir="rtl"`.
- The playground's demo frame had no `relative`, so `FabButton` and `TabShell`
  pinned themselves to the top of the document and sat on the hero.
- One heading scale and one 96px rhythm across the landing sections, which had
  five spacings and three sizes for one rank; anchor jumps land clear of the
  header; the four material tiles share a baseline.
- The API reference leads with the props and folds the sample away, and has a
  filter — 106 components were one wall with a palette as the only way in.
- Backticks in the copy were printing as backticks in nine places, and two
  strings were still in Turkish on an English page.

**On npm**

A screenshot at the top, a stability statement, when to reach for this and
when not to, the Nuxt answer, nine more keywords, an absolute licence link,
and the maintainer sections moved to `CONTRIBUTING.md`. Two numbers in the
README were stale — it claimed 1301 tests across 57 files against 1888 across
73 — and the file count is now asserted by a test, because a number a reader
can check and that is wrong costs more than no number.

## 4.3.0 — 2026-10-04

**`BaseCheckboxGroup`, and 34 more components you can actually try.**

Two things, both about the page somebody lands on before they install.

**The component.** Four or five boxes under one question is the commonest
form control there is, and the kit had the single box and the set of radios
but nothing between them — so an app wrote the `fieldset`, the `legend`, the
array arithmetic and the select-all itself. The select-all is the half that
was always wrong: `indeterminate` is a DOM property with no markup for it,
and a box standing for a list has to be neither on nor off while some of the
list is chosen. It also never reaches an option the form has disabled, in
either direction.

**The playground.** Every control on the docs site is derived from the prop
catalogue, which is what keeps it from going stale — and it meant a component
had no playground at all the moment one required prop was a list or a
function. That was 39 of them, including a select, a table and a tab bar: the
parts a reader reaches for first were the ones the page would not let them
touch, and nothing failed. `playground-data.ts` now carries the shapes, taken
from each component's own example, and 76 of 106 components can be driven.
The rest are overlays, hosts and shells, each listed with its reason, and a
test fails on a component that is neither.

It is also **open by default** rather than folded into a `<details>` under a
code sample. It had been there for a release and the person paying for the
page had not found it, which is the only review that counts.

**And a contrast fault it immediately found.** With the playground rendering
`SectionHeading`, the axe scan on the showcase caught its label at **2.01:1**
— `text-positive` on a `bg-positive/5` pill, the role-on-a-wash-of-itself
fault that five components were fixed for in 2.25.0. This one takes its
classes from the app, so no source-reading test could have seen it. The
component's own example and its `Tone` documentation now put the role on the
dot and the edge and leave the words in `text-ink`.

## 4.2.0 — 2026-10-04

**`checkStyling` measures the text on a role it has been rebranded into.**

Every other rule in that check reads a line. This one reads a value, and it
belongs beside them because it is just as quiet: a rebranded role is a colour
chosen by eye, the text on it comes from a token or from the `oklch()` net in
`tokens.css`, and the two are never seen together until they are on
somebody's screen.

It measures each of the five filled roles an app redefines, in the day and in
the dark separately — the night is the pair nobody looks at, since a role
lightened under `.dark` keeps the day's on-colour unless the app restates it —
follows `var(--color-pigment)` aliases, and skips anything that is not a hex
rather than guessing. Where the app declares no `on-` colour it measures what
the net derives, with the net's threshold held to `tokens.css` by a test.

Run against the three apps on this kit: two report nothing, and the third
turned out to be painting white on a green that measures **3.96:1** — the
documented worst case of the net, which is a safety net and not a guarantee.

## 4.1.1 — 2026-10-03

**The order rule asked about a file whose order cannot matter.**

4.1.0 reported `motion.css` imported before `tokens.css`. It shares no
custom property with `tokens.css` — nothing it sets can be overwritten by
anything tokens sets — so its position is free and the report was a false
alarm. Materials and palettes are the two that reset what `tokens.css`
declares, seventeen properties in the palettes' case, under a selector of
the same specificity; those are the two the rule is for.

Shipped in 4.1.0 and found by checking the kit's own claim rather than
rereading it. A check that reports a setup nothing is wrong with is the kind
that gets switched off, which costs more than the rule was worth.

## 4.1.0 — 2026-10-03

**`checkStyling` reads the order the parts are imported in.**

`tokens.css` sets `--surface-opacity` under `:root`; a material resets it
under `[data-material='glass']`. The two selectors carry the same
specificity, so source order settles it — and with the material imported
first it computes to **100% rather than 56%**, measured in a real build. The
material is inert: the build is green, the attribute is on the element, and
nothing happens.

The instruction has been in `AGENTS.md` and in `materials.css`'s own header
since both existed, and nothing enforced it. Now `materials.css`,
`palettes.css` and `motion.css` are reported when they come before
`tokens.css`, and the preset is left alone because it orders its own parts.

Worth saying how close this came to being missed: read as text, the compiled
stylesheet has the material's rule *later* in both orders, so the first
measurement said there was nothing wrong. Only the computed value tells the
truth.

### Upgrading

Nothing if you import `rei-kit/mobile.css` or
`rei-kit/web.css` — a preset orders its own parts and is not asked.

## 4.0.0 — 2026-10-03

**Two components were painting a surface with its parts, and ignored the
material because of it.**

`bg-surface` sets a colour. The `surface` and `control` utilities set the
colour, the border width, the depth *and* the backdrop — and those four are
exactly what a material redefines. So an element wearing the parts looks
right in `quiet` and ignores the other three, which nothing can see from the
source: both spellings render, and both follow the palette.

- **`SegmentedControl`'s selected segment** wore `bg-surface` and a shadow.
  It never grew `brutal`'s hard edge while every control beside it did,
  measured at 0px against the field's 2px. It wears `control` now.
- **`TourShell`'s frame** wore `bg-canvas`, so it took the colour and left
  behind `--canvas-backdrop` — the texture a material paints the page with.

Both change what they render for the same input, which is why this is a
major rather than a patch. Nothing is removed, nothing renamed: a segment
gains the border and depth its material asks for, and the tour's ground
gains the page's backdrop.

**The rule is a test now.** "Paint a surface with a surface utility, not with
its parts" was in `AGENTS.md` and enforced nowhere, and it was being broken
in three consuming apps as well as here. The check reads a *ground* —
`bg-surface`, `bg-canvas` — without a surface utility beside it. A bare
`border-hair` is a divider, which is what that token is for; reading it as a
fault would report every hairline in the kit. `appearance.spec.ts` reads the
source for the spelling; `browser/material-segment.spec.ts` reads the paint,
holding the segment against a real control in two materials. The segmented
control also joins the stored pictures — a component changed how it looks
and was in none of them, which is how this went unseen.


**`checkStyling` stops reporting a kit reached by path.**

It read `@import 'rei-kit/…'` literally, so a workspace that builds the kit
alongside the app — the kit's own showcase does — was told three times that
it had imported none of what it had plainly imported. The stylesheets are
matched by their file now, and the `@source` into `node_modules` is asked
only of an app that installed the package: a workspace points Tailwind at
wherever it keeps the source, and guessing that path is not this check's
business.

Second false alarm this check has cried and the second one caught before it
shipped to anybody. The showcase now runs it in the kit's own suite, so a
rule that would report somebody else's workspace reports the kit's site
first.

### Upgrading

Look at a segmented control in whichever material
you use, and at the tour shell if you have one. If you want either without
the material's edge, set its own hook: `[--control-border-width:0px]`.

And if you have ever written `bg-surface` or `bg-canvas` in your own
components without `surface`, `control` or `canvas` beside it, this is worth
a search: three apps in this family were doing it, and every one of those
elements is a surface that stopped following the page. A bare `border-hair`
is fine — that is the divider token doing its job.

## 3.7.0 — 2026-10-03

**`checkStyling` learned the one that only an app had found.**

`@theme` compiles to `:root`, which Tailwind emits early, while the kit's
own `.dark` block arrives after it. A role an app restates for the day and
not for the night therefore keeps the kit's colour after dark — the app comes
up in somebody else's palette, with a green build and every other check
passing. One of the two apps had written that check for itself; the kit's
version did not have it.

Only the roles the kit sets in a plain `.dark` count. The filled roles live
in `:where(.dark)`, which carries no specificity precisely so an app's brand
survives the night without restating anything, and the first version of this
reported all nine of them as broken against a real app. A check that cries
wolf is worse than no check, so there is now a case for each half.

It also reads both shapes, which the hand-written copy did not: the roles in
the `:where` block were never compared there at all.

### Upgrading

Run the check. If it names a role, add it to your
own `.dark` block with the value you meant:

```css
.dark {
  --color-muted: #12303a;
}
```

## 3.6.0 — 2026-10-03

**`controlClass` on the four fields — paint the control, not the field.**

3.0.0 moved `class` onto the field, which is right: it is where Vue puts a
component's class everywhere else, and a layout class means "space this
field". What it took away was the only route to the control, and that
mattered most to the one variant built for it — `variant="unstyled"` strips
the surface and then offers no way to paint what was stripped.

Found by trying to adopt the kit in an app that had written a 64px amount
field by hand. Its comment gave two reasons; the kit answered one of them in
3.4.0 and this is the other. The field is its sheet's whole purpose, and it
had to be large enough to hit without looking — so the app painted it
itself, and lost the label wiring, `aria-describedby` and the material along
with it.

`controlClass` appends to the control. With the default variant a conflict
is still settled by Tailwind's order rather than by writing it there; reach
for it with `unstyled`, where there is nothing to settle.

Under `unstyled` it also takes over the 16px floor. That floor stops iOS
zooming the viewport when it focuses a field and never zooming back, and the
kit states it as `text-base` — which cannot be beaten: measured in a real
build, `text-base` wins against `text-3xl` whichever order the two are
written in. A caller who has taken the surface and the control's classes has
taken the floor with them, so the kit stops asserting it rather than overrule
them. Keep the control at 16px or more.

### Upgrading

Nothing. A field you pass no `controlClass` to
renders exactly what it did.

## 3.5.0 — 2026-10-03

**`rei-kit/check` — the install's own wiring, asserted by your test suite.**

```ts
import { checkStyling } from 'rei-kit/check'

expect(checkStyling({ css: appCss, tokens: kitTokens })).toEqual([])
```

Every line of this package's install can be left out and leave a build that
is green. Without the `@source`, Tailwind emits no utility the components
ask for. Without the component styles, they keep their markup and lose their
layout. A colour role the app never defines makes `bg-primary` emit no
declaration at all. None of it is visible to `vue-tsc`, to a component test
or to a reader of the diff — one app in this family shipped a release with
its tab bar invisible exactly that way.

Both apps then wrote the same check, independently, three of the four
assertions carrying the same names. That is this kit's own test for a
missing part, so the check is the kit's now — and it knows something their
copies could not: that the preset carries the `@source`, the component
styles and the tokens together, so an app using one is not asked for them
separately.

It takes two strings and touches nothing else: no file reading, no DOM, no
build. The entry exists so a test can import it without an app bundling it.

### Upgrading

Nothing, unless you want the check.

## 3.4.0 — 2026-10-03

**A field can be focused by the screen that owns it.**

`BaseInput`, `BaseTextarea`, `BaseSelect` and `PasswordInput` expose
`focus()`, so a `ref` on one is good for something. Until now it was not: a
`ref` on a component gives the component rather than the element, and these
offered no way through to the control.

Found by running this kit's own test for gaps — a hand-written control in a
file that already imports the kit's version of it — against the apps that
use it. One had written an entire amount field by hand, with the reason in a
comment above it: *"the sheet focuses this input on open and again after an
error, and `BaseInput` exposes no way to reach it. If that changes, so can
this."* It can now.

`ErrorSummary` has exposed `focus` since it existed; this is the same need
from the other end, and the grouped shape an addon produces is reached too.

### Upgrading

Nothing.

## 3.3.0 — 2026-10-03

**`CopyButton` can take its behaviour without its appearance.**

`variant="unstyled"` and a default slot, the same answer `BaseButton` and
`BaseInput` already give. The gap was found by running this kit's own test
for gaps — a hand-written control in a file that already imports the kit's
version of it — across the showcase: three copy buttons, written by hand to
get a shape `CopyButton` could not make. A pill in a code block's bar, one
in the install card, and the install command itself in the hero.

**All three had dropped the announcement.** That is the part `CopyButton`
exists for: a button that changes nothing but a tick leaves somebody who
cannot see the tick pressing it twice. The paint is what a caller is allowed
to take away; the live region comes with the behaviour and cannot be. The
three are now the kit's own part and say so again, which
`browser/copy.spec.ts` checks on the built page — it fails on the version
before this change.

Given a slot, set `withText` too: the `aria-label` is there to name a button
whose only content is an icon, and words do not need naming twice.

**The same sweep found the showcase's palette picker walking backwards under
RTL.** It read `ArrowRight` as "next", which is true only where the writing
runs left to right — the fault the kit fixed in ten of its own controls in
2.23.0, reproduced in a file that imports the kit, on a page with a
direction toggle at the top of it. It reads the key through `horizontalStep`
now, like everything else. Nothing in the package changed; the site did, and
`browser/direction.spec.ts` presses the key in both directions so it cannot
come back.

### Upgrading

Nothing. Without the prop, `CopyButton` renders
exactly what it did.

## 3.2.1 — 2026-10-02

**`animate-pulse-soft` was below AA in three palettes, and the check that
knew it was flaky.**

The pulse dropped to 0.72 opacity. Opacity fades an element toward whatever
is behind it, so a pulsing element has a contrast ratio per frame — and at
the trough, `ink` over `canvas` measured 3.28 in tokyo-night, 3.50 in
rose-pine and 3.63 in catppuccin. The trough is now 0.88, which holds every
shipped palette above 4.5 in both modes.

The more useful half is why it survived. The browser audit *did* catch it,
but only when axe happened to sample a frame near the trough — about one run
in thirty. A check that goes red at random teaches you to run it again
rather than read it, and the green run after a flake looks like a fix. So
the two questions were separated: the browser audit now stops animations and
reads the page at rest, and `motion-pack.spec.ts` takes the opacity out of
every repeating keyframe and checks it against all twenty palette-and-mode
pairs exactly, with nothing sampled. Putting the old 0.72 back fails three
named cases every time.

**Opacity does not belong on text**, whatever the number. 0.88 keeps `ink`
safe, but `ink-soft` is secondary text sitting near the floor by design and
any fade takes it under. The showcase was doing this — the pulse was on the
words — and now breathes the indicator beside them instead.

### Upgrading

Look at anywhere you put `animate-pulse-soft` on
text and move it onto the indicator instead — a dot, a badge, something with
its own ground. 0.88 keeps `ink` safe, but `ink-soft` sits near the contrast
floor by design and any fade at all takes it under, so this is a rule rather
than a number. The pulse itself is slightly shallower than it was; nothing
else moves.

## 3.2.0 — 2026-10-02

**Every field can be linked to from an error summary.**

`ErrorSummary` needs a `fieldId` on both sides or its links point at
nothing — `AGENTS.md` has said so since 2.22.0 — and until now only
`FormField` and `PasswordInput` accepted one. So a form built the ordinary
way, out of `BaseInput` and `BaseSelect`, could not be summarised at all.
The proof it was a gap rather than a preference was in this repository: the
kit's own `ErrorSummary` sample hand-wrote an `<input>` inside a bare
`FormField`, which is the gap test exactly.

`fieldId` is now a prop on `BaseInput`, `BaseTextarea`, `BaseSelect`,
`BaseDatePicker`, `TimePicker`, `NumberInput`, `TagsInput` and
`ColorPicker`. Left out, each still generates its own id as before.

**Two things carried into the editor.**

- **Every component's sample.** `showcase/examples/<Name>.vue` exists for
  all 105 and is type-checked against the component's real props, so the
  `@example` now above each export is documentation proven to compile.
  Nothing is truncated: a shortened sample is one that does not compile.
- **The near-neighbours.** 52 components carry `@see {@link …}` to the parts
  they are mistaken for — `BaseTable` to `DataTable`, `BaseSheet` to
  `BaseModal` and `BaseDrawer`. The pairing travels; the argument stays in
  one place.

**The samples are written in English.** They used to live only in the
showcase; now they ship in the package and are what an editor shows, and
seven of them had Turkish in them. Three of those were right to keep — a
list of languages names each in its own, and a person or a country keeps its
name.

### Upgrading

Nothing. Left out, `fieldId` behaves as before and
each field generates its own id.

## 3.1.0 — 2026-10-02

**`BaseInput` takes something attached to it.**

Two slots, `#prefix` and `#suffix`: a currency mark, a unit, a button. The
kit had been proving it needed them — `PasswordInput` positions a toggle
over the field and `NumberInput` two steppers, both written by hand — while
an app that wanted "₺" in front of an amount had to rebuild the whole field
to get it, and lost the generated id, the label's `for` and
`aria-describedby` on the way.

Given either slot the border and the ground move to a wrapper and the input
goes transparent inside it, so the edge encloses the addon at whatever width
it is, and the focus ring is drawn on the group. Given neither, the field
renders exactly as before — so this is additive, and `variant="unstyled"`
has no surface to attach anything to and does not grow one.

What goes in a slot is the app's, including whether a reader hears it: a `₺`
beside a field labelled "Amount" is decoration and belongs behind
`aria-hidden`, while a unit that is the only place "kilograms" appears
belongs in the label instead. The kit cannot tell those apart.

### Upgrading

Nothing. `variant="unstyled"` has no surface to
attach an addon to and does not grow one.

## 3.0.0 — 2026-09-29

**Where a value you write goes.**

Two things in this kit quietly sent a value somewhere other than where it
was written, and both had survived because the result looked almost right.
Neither could be fixed without changing what a component renders for the
same input, which is what a major is for. There is nothing else in this
release: no removed export, no renamed prop, no new dependency, and the
install is the same two lines.

The gallery also gained something worth having on the way past — see the
end.

### Breaking — `class` on the three text fields

`BaseInput`, `BaseTextarea` and `PasswordInput` are the only components that
set `inheritAttrs: false`, which is what lets `placeholder`, `autocomplete`
and `inputmode` reach the inner control instead of piling up on a wrapper
that cannot use them. `class` and `style` were going with them, so
`class="mt-4"` — written meaning "space this field" — landed on the input,
below the label and inside the field's own box. It looked almost right,
which is why it lasted.

They now land on the field, which is where Vue puts a component's class
everywhere else in this kit. Every other attribute still reaches the
control.

**What to do.** Search for `class` on those three components. A layout class
(`mt-*`, `mb-*`, `col-span-*`, `flex-1`) was already doing the wrong thing
and is now doing the right one — no change needed. A class meant for the
input itself (`w-32`, `text-center`, `font-mono`) now sizes or styles the
field instead, and has to move onto the control another way.

### Breaking — a radius is a role, like a colour is

`--radius-control` (12px) joins `cell`, `card` and `shell`. It existed
already and had no name: four components wrote `rounded-xl` for the same
shape — a segment, an icon tile inside a card — which is Tailwind's 12px
and not any of this kit's radii. `BaseSheet` had `28px` written out. So an
app that set `--radius-card: 0` got square cards holding rounded tiles,
and nothing on screen said why.

A test now fails on a raw radius utility in a component. `rounded-full`
stays allowed, because a pill is a shape rather than a size and has to
survive whatever radius an app picks; an arbitrary value built from a token
is allowed too, which is how the sheet keeps nesting two pixels inside the
shell it sits in.

**What to do.** Almost certainly nothing. One corner moves: a
`variant="link"` button goes from 2px to 3px. The four `rounded-xl` shapes
are byte-for-byte what they were, and so is the sheet. If your app writes a
raw `rounded-*` beside a kit component it still works — the check is on this
package's own components, not on yours.

### And one addition

**A playground on the documentation.** Forty-two components can now be
driven by their props on the docs page: change `variant`, `size`,
`disabled`, and watch both the component and the code beside it follow.
Every control is derived from the same generated catalogue the prop table
reads, so a component that grows a variant grows a button for it without
anybody adding one, and the playground cannot offer a prop the component
does not have.

### Upgrading

1. **Search for `class` and `style` on those three components.** A layout
   class (`mt-*`, `mb-*`, `col-span-*`, `flex-1`) was already landing in the
   wrong place and now lands in the right one — leave it. A class meant for
   the input itself (`w-32`, `text-center`, `font-mono`) now applies to the
   field, and has to move.
2. **Nothing for the radii.** One corner changes: a `variant="link"` button
   goes from 2px to 3px. The other four shapes are byte-for-byte what they
   were.

## 2.25.0 — 2026-09-22

**What a real browser found, and the instruments that found it.**

Everything in this kit was audited in jsdom, which has no layout — so the
two things most often claimed about a component kit were the two it could
not measure: contrast, and whether a focus ring is actually drawn. Both now
have a runner, and the first run found a badge at 1.46:1.

### A note on the version

This is a minor and it changes what some components render for the same
input, which the rule at the bottom of this file reserves for a major. It
goes out anyway, and the reasoning is worth writing down: a badge nobody
can read is a defect rather than a design, and holding the fix for the next
major would mean shipping 1.46:1 for months while the palettes sat in the
package looking fine. **Apps will see small colour shifts** — six palettes
moved values, and tinted badges and chips now carry dark text rather than
coloured. Nothing moves position, nothing changes size.

### Added

- **`pnpm test:browser`** — Playwright against the built showcase, which
  already renders every component in every material and palette. Its own
  command, not part of `pnpm check`, and not in CI: font rendering differs
  between a Mac and a Linux runner, so stored pictures would fail on arrival
  for a reason that has nothing to do with the change.

  Three things it answers that nothing else can. **Contrast as painted**,
  across every material and palette. **Whether a focus ring is really
  drawn** — the jsdom check reads every component for a ring and cannot tell
  one that paints nothing from one that works; set the shared `focus-ring`
  utility to `outline: 0` and the source test stays green while this goes
  red. And **ten stored pictures** of the shapes that carry the most layout,
  which replace the instruction to open three apps and compare by eye.

### Fixed

- **A role was written on a wash of itself, in five components.**
  `bg-positive/12` with `text-positive` is the obvious way to build a
  coloured badge and it is unreadable by construction: a faint wash of a
  colour over a surface is still nearly that colour. `BaseBadge` measured
  1.46:1 at worst across the palettes, `BaseChip` 4.13, `BaseListbox` 4.16
  on its chosen row, `PriceCard` on its icon box. The ground and the edge
  carry the role now and `text-ink` carries the words — which `BaseAlert`'s
  body already did, so the badge was the odd one out rather than the rule.

- **`BaseCalendar`'s other-month days were 2.2:1** — `ink-soft`, which
  clears AA, with `opacity: 0.55` laid over it. They are real buttons with
  real labels, not decoration.

- **Twenty-two palette values moved, across six palettes.** The pairing list
  had ten entries and every fault here was an eleventh: `ink` and `inkSoft`
  on `muted`, which is a ground the kit writes on constantly; `negative` as
  *text*, which is `FormField`'s rejection message and failed in six of
  twenty; `primary` as *text*, held to 3:1 because it is "mostly" not a
  word, while `BaseLink` paints links with it; and `ink` on a role's wash,
  which is a computed ground and so not a pairing between two tokens at all.

  Most of the large moves are dark-mode `negative` in Nord, Solarized and
  Gruvbox, which had reused their light-mode red on a dark ground. `rei` has
  carried separate values since it was written; those three had not.

### Changed

- **Every component says what it is where an editor can read it.** A doc
  comment inside `<script setup>` does not survive into the `.d.ts` — only a
  comment above the export does — so eighty-five of the hundred and five
  said nothing in an autocomplete list while saying it at length in three
  places a consumer never opens. The summary the catalogue already required
  is carried to the export, and a test keeps them in step.

- **The checks know what the browser found.** This is the part that matters
  more than the fixes. The palette script now mixes the washes the kit
  actually paints and asks about them, and `appearance.spec.ts` reads every
  component for a role written on a wash of itself — in a class list, in a
  `<style>` rule, and in a tone map bound through one indirection, which is
  where `BaseBadge` was hiding it. An `aria-hidden` element is exempt,
  because a decorative icon in a tinted circle is not text.

  `pnpm check` 1,333 → 1,443 tests. `pnpm test:browser` 7 passing of 28 →
  42 of 42.

### Upgrading

**Action required:** none in code. Look at any screen where you use
`BaseBadge`, `BaseChip` or a coloured `PriceCard` icon, and regenerate
visual baselines if you keep them.

## 2.24.0 — 2026-09-21

**Four panels that opened off the screen, and the kit drawing its own numbers.**

The release is mostly what the kit's gap test found when it was pointed at
the kit's own overlays: it shipped one component that kept an open panel on
screen and four that did not.

### Added

- **`BarChart` and `DonutChart`** (`rei-kit`) — the kit ships `StatCard`,
  `ProgressBar`, `CircularProgress`, `NumberTicker` and `ActivityGrid`,
  which is a dashboard vocabulary with no way to draw a series. A stat card
  beside a trend with nothing to draw the trend is exactly the shape that
  creates a need the kit does not answer.

  Both are the data as text with a picture beside it, rather than a picture
  with a sentence describing it. `BarChart` is a real `<table>` — every
  label a row heading, every number printed beside its bar, the bars
  `aria-hidden` because a reader who has been told "104.1 KB" does not also
  need "graphic". `DonutChart` hides the ring and puts every name and value
  in the legend. The alternative both avoid is the `role="img"` with a
  hand-written description, which is wrong the first time the data changes
  and says nothing when it does.

  **`BarChart`'s scale starts at zero and there is no prop to change it.**
  `max` raises the ceiling; nothing lowers the floor. An axis starting
  part-way up is the most common way a true set of numbers is used to say
  something false. Colours come from `fill`, the same contract as
  `ToneDot`'s and `ActivityGrid`'s `levelFor`.

  Neither is a chart library: no axes, no legends of their own, no time
  scales, no stacking. `AGENTS.md` says which to reach for — bars compare,
  the ring composes, and reaching for the ring to rank things is the most
  common chart mistake there is.

- **`elementDirection` and `horizontalStep` gained a third caller**, and
  `ScrollArea` gained the height behaviour every caller assumed it had.

### Fixed

- **`BaseMenu`, `BaseCombobox` and `BaseHoverCard` opened off the bottom of
  the screen.** Each pinned its panel under its trigger, so a menu button
  near the bottom of a window — a row action, the `…` on a card, anything
  at all on a phone — opened a list that ran past the edge. A combobox is
  usually the last question before the submit button, which is to say near
  the bottom of the form. A hover card is supplementary, so one that opened
  somewhere you cannot see cost nothing anybody would report, which is why
  it stayed that way longest.

  The arithmetic was inside `BasePopover`, which is how one of the four came
  to have it. It is now `useAnchoredPanel`: flip to the roomier side, slide
  back in from the window edge, re-measure while the page scrolls under it,
  and let go of the listeners on close. `BaseDatePicker`, `TimePicker` and
  `ColorPicker` had it all along through the popover.

  Writing the first test this code has ever had found two things. jsdom
  reports every box as zero, so the flip had never been given a layout to
  work on — and `BasePopover` carried a comment claiming a panel that fits
  neither way keeps the side it asked for. It never did. The rule is "more
  room wins", which shows more of the panel; the comment is gone and both
  sides of the real rule are under test.

- **A height written on `ScrollArea` did nothing, and `VirtualList` rendered
  all five thousand rows.** `class="max-h-56"` lands on the wrapper, which
  is the outermost element the component renders and the only thing a caller
  can write. The viewport carried `max-height: 100%`, and a percentage
  height resolves against the parent's *height*, which is `auto`; a parent
  with only a `max-height` gives it nothing to resolve against, so the rule
  was inert.

  Spilling is the visible half. `VirtualList` sizes its window from that
  box's `clientHeight`, so an unconstrained viewport reported the height of
  the whole list, every row counted as near the viewport, and all of them
  rendered — the component's purpose inverted by the one line every caller
  writes. The wrapper is a flex column now and the viewport is
  `flex: 1 1 auto` with `min-height: 0`; the second half is the one that
  gets dropped, because a flex item's default `min-height: auto` refuses to
  shrink below its content. `VirtualList` also observes its own box, so a
  window resize no longer leaves it rendering to a height it measured once.

- **`ScrollArea` counted a disabled button as a way in.** Four places in the
  kit asked what the keyboard can reach and each had written its own
  selector, so they had drifted. A box holding nothing but disabled buttons
  is exactly as unreachable as one holding plain text, and the box is the
  only way to its far end — but it denied itself the focus stop. The shared
  selector also picks up `summary`, which the dialog trap did not: a
  `<details>` heading takes focus, so a trap that skipped one let Tab out of
  the dialog.

- **`text-white` on a filled role is now a test rather than a sentence.**
  The rule was in `AGENTS.md` and nowhere else. White on this kit's own
  warning measures 2.3:1, which is why `on-warning` is dark — and why
  spelling the colour out defeats the palette that would have followed.

### Changed

- **The benchmark has a ten-component case.** One case is how a size
  comparison lies in either direction: three components is the case *least*
  favourable to a flat stylesheet, and it was the only number anyone had, so
  "the CSS does not grow" rested on a mechanism rather than a measurement.

  At ten — the same three plus a select, a checkbox, a switch, tabs, a data
  table, a tooltip and a card — this kit is 31.3 KB against 104.1 for the
  next. Seven components cost it 4.9 KB and cost the others 60 to 125,
  because only its JavaScript grows.

  Two choices made against this kit rather than for it: the ten-component
  case uses `DataTable` and not the plainer `BaseTable`, because the others
  bring a data grid and the comparable part is the heavier one; and
  element-plus imports each component's own style entry, the documented
  on-demand path, because hand-listing theme-chalk files misses the
  transitive styles silently.

- **The showcase mirrors itself.** A button sets `dir="rtl"` on the
  document, so the right-to-left work in 2.22.0 and 2.23.0 can be seen
  rather than read about. It turned up nine physical declarations in the
  demo page's own stylesheets, which would have mirrored the components
  correctly inside a page whose navigation came apart. The scanner reads
  `showcase/` now as well.

- **The showcase has an evidence section**, and the page argues in order:
  what it is, what is different about it, where that leaves it against the
  others, then how to install it. The comparison is drawn with the kit's own
  `BarChart` from the file the benchmark writes, and a test fails if that
  file names a version other than the one being published.

### Upgrading

**Action required:** none. Nothing renders differently for the same input in
a left-to-right page with an unconstrained scroll area — and if yours was
constrained, it now behaves the way you wrote it.

## 2.23.0 — 2026-09-21

**The direction was never only a stylesheet.**

2.22.0 set `dir` on the document and found sixty-one physical CSS
declarations behind it, with a scanner to keep them out. This release is
what that scanner cannot see: a key, a number and a gradient. Plus the
field the kit had been shipping half of since it shipped `AuthForm`.

### Added

- **`PasswordInput`** (`rei-kit`) — the kit already shipped `AuthForm` and
  `BaseInput type="password"`, which is to say it shipped the field and not
  the thing every app then adds to it. Its own showcase proved the point:
  the form section drew a password field by hand, in a file that imports
  the kit.

  A password is the only field in a form whose value is hidden from the
  person typing it, on the device where typing is least reliable, and a
  generated password pasted into a phone cannot be verified at all without
  this. Three ways the hand-written version breaks, all of which compile: a
  `<button>` with no `type`, which inside a form defaults to `submit`, so
  looking at your own password submits it half typed; a `<span>`, which is
  not focusable and named nothing; and a change nobody is told about.

  The third is answered as a toggle button — one name plus `aria-pressed` —
  rather than the more common swapped "Show"/"Hide" name. A name that
  changes under a focus that has not moved is not reliably re-read, which
  is why every implementation of the swapped version ends up adding a live
  region and two more sentences on top of it. It also asks the app for one
  string instead of four, which matters in a kit with no language of its
  own.

- **`elementDirection(element)` and `horizontalStep(key, element)`**
  (`rei-kit`) — the direction of the page, and `ArrowLeft`/`ArrowRight` as
  a direction of travel rather than a key name. Exported because an app
  writing its own roving tabindex beside the kit's needs the same answer,
  and it is not something anyone gets right by accident.

### Fixed

- **`ArrowLeft` is not "previous".** It is "previous" only where the
  language runs left to right. A row of tabs in Arabic runs the other way,
  so the tab to the *left* of the current one is the next one — WAI-ARIA
  says so in as many words. Ten controls read `ArrowRight` as "forward"
  unconditionally, so every roving-tabindex part of the kit walked
  backwards through itself the moment the language did: `ToggleGroup`,
  `BaseTabs`, `BaseToolbar`, `BaseCalendar` (whose arrow crossed a day the
  wrong way), `BaseRating`, `PinInput`, `BaseTree` (where the arrows are in
  and out of a branch, and indentation follows the writing direction too),
  `BaseSplitter`, `TourShell` and `ActivityGrid`.

  Left-to-right behaviour is unchanged, which the existing 1148 tests say
  without a line altered. The guard is a case per component that presses
  ArrowLeft in a right-to-left document and asserts it went forward; two of
  them did not fail when the fix was removed, because with only two tabs
  the list wraps onto itself and both directions land on the same one, and
  those now use three.

- **`BaseSlider`'s filled track was on the wrong side.** It paints its own
  WebKit track, so the fill ran from the left while the native thumb
  started on the right: the bar filled away from the handle. Firefox needed
  nothing, because `::-moz-range-progress` is positioned by the engine.

  CSS has no logical keyword for a gradient, so the rule is "write it
  twice", as `BaseSwitch`'s `translateX` already was. The scanner now asks
  any file with a one-sided sideways gradient for a `[dir='rtl']`
  counterpart, and works out for itself which gradients are one-sided —
  `BaseMarquee`'s mask reads the same mirrored and is not asked for a
  second rule it would write identically.

- **`BaseSplitter` was dragged the wrong way.** Its value is a percentage
  from the *start* of the line, and the start is the right-hand edge where
  the language runs that way — so the handle ran away from the pointer.
  Mirroring the arrows without this would have left one control whose two
  halves disagreed: the keyboard growing the first pane and the pointer
  shrinking it.

- **`ActivityGrid` opened on the oldest week in a right-to-left page.** A
  right-to-left box counts `scrollLeft` down from zero, so assigning
  `scrollWidth` clamps to zero — which is the start, and the one thing
  `startAtEnd` exists to avoid. It is arithmetic rather than a property, so
  nothing in 2.22.0 could have caught it.

### Changed

- **`ActivityGrid` scrolls through `ScrollArea`.** The fifth hand-written
  scrolling box, and the clearest case for the component that replaced the
  other four: a year is wider than any screen and the grid hides its
  scrollbar, so nothing on screen said there was more along the row. No
  focus stop is added — a cell already carries the roving tabindex, which
  is exactly the condition `ScrollArea` checks for.

- **One slow axe case can no longer fail every case after it.** axe-core is
  a module-level singleton whose in-flight flag is cleared by a run
  finishing, not by whoever was waiting for it walking away — so a case
  that hit the timeout took the next hundred with it, under a message
  naming none of the components involved. Runs are now chained rather than
  raced. This is a test-suite change with no effect on the package.

### Upgrading

**Action required:** none, and nothing changes in a left-to-right app — the
1148 tests that existed before this release still pass unaltered. If you
support an RTL locale and were working around the old behaviour, remove the
workaround.

## 2.22.0 — 2026-09-21

**What the kit's own gap test finds when it is turned on the kit.**

The test in `AGENTS.md` points at the apps: a hand-written control in a
file that already imports the kit. Turned on the kit itself it asks a
second question — _which of the shapes it already ships creates a need it
does not then answer?_ — and between the two, this release is what they
found. Four Level A gaps, one feature whose absence was producing a
hand-written control inside the kit, and a whole writing direction the kit
had been paying for and never receiving.

### Added

- **`SkipLink`** (`rei-kit/web`) — the first thing in the tab order,
  invisible until it has focus. The kit ships `NavLinks` and `MegaMenu`,
  which is to say the same header on every page, so it ships exactly the
  thing that makes bypassing a repeated block necessary. That is WCAG
  2.4.1, Level A.

  The half usually broken is the one that matters: `<a href="#main">`
  scrolls the page and, in most browsers, leaves focus on itself — still
  inside the header — so the next Tab is the second nav item and the link
  has done nothing while looking like it worked. This moves focus itself,
  giving the target `tabindex="-1"` on the way: focusable by script, never
  by Tab, and left behind so a second skip still works. It is clipped
  rather than hidden, because `display: none` takes it out of the tab order
  and then nobody can reach it at all.

- **`AnnounceHost` and `useAnnounce`** (`rei-kit`) — saying something to a
  reader when nothing on screen has changed enough to say it. The kit had
  live regions in a dozen components already, but each belongs to something
  on screen; what had no home is a filter that narrowed a list to three, a
  route that changed, a draft that saved itself. On screen those are
  obvious. To a reader they are silence.

  Three failure modes it avoids, all of them silent: the region exists from
  mount rather than arriving together with its first message, the same
  sentence twice is still said twice, and polite is the default so
  assertive stays worth interrupting for.

- **`createRouteAnnouncer`** (`rei-kit/app`) — the other half of
  `createTitleGuard`. Setting `document.title` is what a browser announces
  on a real page load; a single-page app has no page load, so the title
  changes, the view is replaced and nothing is announced at all. It also
  moves focus into the new view when `focus` names one — without that the
  next Tab starts again from the top of the document, past the whole
  header, on every navigation. Register it _after_ the title guard.

- **`ErrorSummary`** (`rei-kit`) — what a rejected form says at the top of
  itself. `FormField` puts the reason beside the field, which is where it
  belongs; what that cannot do is say the _submission_ failed. On a long
  form the first rejected field is a screenful away and focus is still on
  the submit button, so to a reader nothing happened when it was pressed.

  Focused, not announced: `role="alert"` reads the whole list at somebody
  whose focus is still on a button they cannot use. It focuses itself once,
  on the way from valid to rejected, and never again on its own — a form
  that re-validates as you type would otherwise drag focus out of the field
  being corrected. `focus()` is exposed for the second submit.

- **`textDirection(localeTag)`** (`rei-kit`) — `'ltr'` or `'rtl'` from a
  locale tag, reading the script subtag as well as the language, so
  `az-Arab-IR` and `az-Latn-AZ` answer differently.

- **`BaseCheckbox` takes `indeterminate` and `labelHidden`.** A box that
  stands for a list of others is neither on nor off. `indeterminate` is a
  DOM property with no attribute form, so there is no markup for it — which
  is why a select-all box is the one control every app writes by hand. The
  kit's own `DataTable` did, for exactly that reason.

- **`FormField` takes `fieldId`.** It generated its own id, so nothing
  outside could address the control. Unset, it behaves exactly as before.

### Changed

- **`createI18nRuntime` sets `dir` on the document, not only `lang`.** This
  is the widest quiet fault the kit had: it is built on logical properties
  and `start`/`end` props the whole way through, and every one of them is
  inert until the document says which way the language runs. An app that
  added Arabic would have rendered its entire layout mirrored the wrong
  way, with every check green. Apps whose locales are all left-to-right see
  no change beyond an explicit `dir="ltr"`.

- **The kit had never actually been right-to-left.** Setting `dir` turned
  the lights on: sixty-one physical declarations across twenty-odd
  components — `padding-left`, `margin-right`, `text-align: left`, and
  positioning. `BaseMenu`'s panel and `BasePopover`'s both had classes
  literally named `is-start` and `is-end` written as `left: 0` and
  `right: 0`. `BaseSwitch`'s knob would have left its track entirely,
  `BaseTimeline`'s rail would have run through its own text,
  `BaseCombobox`'s chevron would have sat on the value. Under `dir="ltr"`
  every one of these computes to what it did before.

  A guard came with it: one test per file that reads each `<style>` block
  and names both the offence and the logical property it should have been.
  Nothing else catches this — it type-checks, it renders, it passes axe,
  and it is visible only to someone reading Arabic or Hebrew.

- **`BaseTable` and `DataTable` scroll through `ScrollArea`.** Both
  hand-wrote the same four lines, which after `CodeBlock` made four copies
  of one pattern. The focus stop is now conditional: a table of links
  already moves under the keyboard, and the unconditional stop both had was
  a press for nothing on every one of them. `DataTable`'s boxes are
  `BaseCheckbox`, so their names come from a real `<label for>` rather than
  an `aria-label` — the name a reader hears is unchanged.

- **`SkipLink`, `createRouteAnnouncer` and `ErrorSummary` share
  `focusTarget`.** The `tabindex="-1"` trick is the same one in all three,
  and each fails the same invisible way without it.

### Upgrading

**Action required:** if you set `dir` yourself, you can stop. If your app is
left-to-right only, you will see an explicit `dir="ltr"` appear on `<html>`
and nothing else change.

## 2.21.0 — 2026-09-21

**Two parts that were already in the codebase, one of them twice.**

### Added

- **`ScrollArea`** (`rei-kit`) — a scrolling box with the two things a
  hand-written one leaves out. All three apps hide the scrollbar on a
  horizontal row, because a native bar under a 40px strip of chips is
  louder than the strip; what goes with it is the only sign on screen that
  there is more along the row. So the fade comes back, at whichever edge
  has content past it, driven by the real scroll position and gone entirely
  when everything fits.

  It also becomes a named focus stop — but only when it overflows **and**
  holds nothing focusable. That is the `CodeBlock` fault generalised, and
  it is conditional on purpose: a row of buttons already moves under the
  keyboard, and a stop of its own would cost a press on every row.

- **`VirtualList`** (`rei-kit`) — a long list where only the rows near the
  viewport are in the DOM. The half usually dropped is the reader's: ten
  thousand names rendered twenty at a time read as a list of twenty, and as
  a _different_ list after every scroll, so every row states its real place
  with `aria-setsize` and `aria-posinset`. Rows are a fixed `rowHeight`,
  which is what lets the window be a division rather than a measurement of
  every row, and what makes the empty space above and below exactly right.

### Changed

- **`BaseCombobox` shares the windowing arithmetic rather than owning it.**
  It had the only copy, written out in place; `VirtualList` would have been
  a second one, and the half that drifts silently is the padding, which is
  all that keeps a scrollbar honest about the length of a list. Both now
  read from one internal `useVirtualWindow`. The refactor is arithmetic,
  not render: the combobox's own tests pass unchanged.

### Upgrading

**Action required:** none. `BaseTable`, `DataTable` and `CodeBlock` scroll
through `ScrollArea` now; their focus stop became conditional, so a table of
links no longer costs a Tab press for nothing.

## 2.20.0 — 2026-09-21

**A year at a glance.**

### Added

- **`ActivityGrid`** (`rei-kit`) — a long stretch of days as a grid you read
  for a shape: a streak, a gap, a habit. It is a real `<table>`, weekdays
  down and weeks across, because the column-flowing CSS grid everyone
  writes first puts the DOM in a different order from the picture, and
  every keyboard and reader laid over it afterwards then describes a shape
  that is not on screen. The whole year is one tab stop — arrows move
  between days, Home and End reach the ends — because a grid of focusable
  cells costs a keyboard a year of presses to get past a picture.
  `levelFor` returns a class, the same contract as `ToneDot`'s `fill`: the
  kit does not know whether four of something is a lot.

  It was found the way the others were: Hibi had written the whole thing by
  hand in a file that already imports the kit.

### Upgrading

**Action required:** none. If you have a year heatmap of your own, this
replaces it.

## 2.19.0 — 2026-09-21

**Four parts a kit should have had, and three faults finding them.**

### Added

- **`BaseDrawer`** (`rei-kit/web`) — a panel in from the edge of a wide
  screen. `BaseSheet` belongs to a thumb: it arrives from the bottom and is
  pinned to the 430px shell column, so a desktop had nothing for the shape a
  site keeps _beside_ the page — filters, a cart, a menu that outgrew its
  bar. `side` is `start` and `end` rather than left and right, so it follows
  the writing direction without the app asking.

- **`BaseContextMenu`** (`rei-kit/web`) — the menu a right-click opens, and
  **Shift+F10 and the Menu key**, which is the half that is usually missing
  because it is the half with no mouse in it. Opened from the keyboard it
  anchors to the focused element, since there are no coordinates to take.

- **`BaseHoverCard`** (`rei-kit/web`) — for when the answer is a thing
  rather than a sentence. A tooltip is wired with `aria-describedby`, which
  flattens what is inside it to text: a card with a name, an avatar and a
  link would read as one run-on string and the link could not be reached at
  all. The delays are the component — a card that goes the moment the
  pointer leaves the trigger is a card whose contents can never be used.

- **`CodeBlock`** (`rei-kit`) — a sample as written. No highlighting and no
  `v-html`: a code sample is the one place where what is written is exactly
  what is meant, and colour would be a parser in every bundle or a promise
  about the string nobody can keep. An app that wants it highlights the
  sample itself and puts the result in the slot.

### Fixed

- **`CodeBlock` is a focus stop while it can scroll.** A box that scrolls
  sideways and cannot take focus cannot be scrolled by a keyboard at all —
  the end of a long line is unreachable and nothing on screen says so. The
  showcase's own code blocks had exactly that, on every sample on the page;
  fixed there too. Under `wrap` there is nothing to scroll, so the stop goes.

### Changed

- **`BaseModal` and `BaseMenu` share their behaviour rather than copying
  it.** Trapping Tab, stopping Escape, making the page behind inert and
  handing focus back is now `useDialogShell`; the `role="menu"` keyboard
  contract is `useMenuKeys`. Each step has an order that is not obvious —
  releasing `inert` after restoring focus drops it on the body, because an
  inert element cannot take focus — and that was worth writing once. Both
  components moved with their own tests unchanged.

### Upgrading

**Action required:** none.

## 2.18.1 — 2026-09-21

**Two ARIA faults, and the check that can see them.**

### Fixed

- **`BaseCalendar` told a reader nothing about which day was chosen.**
  `aria-selected` sat on the day `<button>`, and `role="button"` does not
  support it, so it was dropped on the floor. Selection belongs to the
  `gridcell` around it, which is where it is now. Nothing moves: the look
  was always keyed off a class, never off the attribute.

- **`BaseRating` put focus somewhere a reader could not follow.** The stars
  were real `<button>`s inside `role="slider"`, hidden with `aria-hidden`
  and `tabindex="-1"`. That kept them out of the tab order but not out of
  the way — a mouse press still moved focus onto an element hidden from the
  accessibility tree, taking the slider's own focus ring with it. They are
  spans now. The pointer behaves exactly as before.

### Added

- **Every usage example now runs through axe.** The rules the kit already
  had read the source: a `focus-ring` on each hand-drawn control, no colour
  of a component's own. Reading source cannot tell you what the rendered
  tree says, which is how both faults above survived a green suite. The
  examples are the input because they are type-checked, one per component,
  and the code a reader actually copies.

  It is not a claim that the kit is accessible. jsdom has no layout, so
  contrast is switched off rather than quietly passing, and focus order,
  focus visibility and anything behind an interaction — an open menu, a
  combobox with its list down — still need a real browser and each
  component's own behaviour test.

### Upgrading

**Action required:** none. Nothing moves and the pointer behaves exactly as
before — both were keyed off a class, never off the attribute.

## 2.18.0 — 2026-09-20

**A command menu that reads the request, not the string.**

### Fixed

- **`CommandMenu` now matches every word of the query separately.** It
  matched the whole query as one string against each field on its own, so
  "date picker" found nothing when the name was `BaseDatePicker` and the
  word "picker" lived in the keywords beside it — the two halves are in
  different fields, and somebody typing has no way of knowing that. Now each
  word has to appear somewhere in the label or the keywords, in any order,
  which is what makes a palette feel like it is reading the request.

  Found by using it: the showcase now runs its own command palette over all
  ninety-two components, and two-word searches were the first thing that
  failed.

### Upgrading

**Action required:** none. Anything that matched before still matches.

## 2.17.0 — 2026-09-20

**What happened, in order.**

### Added

- **`BaseTimeline`** — an ordered list on a rail, for a record of what
  already happened: a status trail, a note feed, an audit log.

  This one was found by the rule rather than by taste. Hibi carries
  `HabitNoteTimeline.vue`, hand-written in a file that already imports the
  kit — which AGENTS.md calls a bug in the kit, every time. Its shape is
  what this part is built from: a rail, a dot the app colours from its own
  domain, a time line already formatted, and a body that is whatever the app
  puts there.

  The rail and the dots are `aria-hidden`. What carries the meaning is the
  `<ol>`: announced as a list with a count, each event numbered, its time
  read before its title. A rail drawn with divs says nothing at all, which
  is what a hand-written one does.

  Generic over your own objects, the way `BaseTable` is over its rows, so
  the body slot hands them back typed and nothing has to be looked up by key
  afterwards. A slot named for one event's key wins over the shared body,
  for the one row that is different. `fill` takes a class rather than a
  category — the same contract as `ToneDot` — so an app keys the marker off
  whatever its own domain calls a kind. The kit sorts nothing: newest first
  suits a feed, oldest first suits a trail, and both are the app's to
  decide.

  It is not `BaseStepper`. A stepper is a process you are _in_, with a
  current step and steps ahead; a stepper drawn from history implies the
  reader can move through it.

### Upgrading

**Action required:** none.

## 2.16.0 — 2026-09-20

**A colour, as a hex value.**

### Added

- **`ColorPicker`** — the platform's own `input[type="color"]`, painted. The
  same decision as `BaseSlider`: the native control already has the
  eyedropper, the keyboard and, on a phone, a full-screen picker no web page
  matches, so only the look is replaced.

  The swatches beside it are the app's — values **and** names. A row of
  colours shipped by the kit would be a product decision, which this kit
  does not make, and unnamed ones would be buttons a screen reader reads as
  nothing at all. `PALETTES` is a ready source for an app that wants the
  kit's ten. The hex field appears only when `hexLabel` is given, for the
  same reason `BaseChip` grows a remove button only when told what to call
  it.

  In and out as `#rrggbb`, lowercase, the way dates are `YYYY-MM-DD` and
  times are `HH:mm`. `#abc` and `#AABBCC` are accepted from somebody typing
  and normalised on the way out, so an app never compares two spellings of
  one colour. Typing is allowed to be wrong on the way: `#ab` is not a
  colour, and rewriting the field on every keystroke is what makes the third
  character impossible to type. Something unreadable is put back on blur,
  rather than leaving a field that says one thing while the colour is
  another.

  It holds no colour of its own, not even a fallback — the kit's own test
  forbids a hex in a component, and it is right to: black is as much a
  choice as any other. An unreadable value is handed to the native control
  empty, and what it shows then is the platform's decision.

### Upgrading

**Action required:** none.

## 2.15.0 — 2026-09-20

**The pair, and the pointer.**

### Added

- **`SliderField`** — a slider and a number field on one value. The two
  answer different halves of the same question: a slider shows you where you
  are in a range and is hopeless at landing on 37 out of 500; a field lands
  on 37 at once and says nothing about whether 37 is a lot. Anything with a
  wide range and an exact answer in it wants both, and apps kept building the
  pair by hand.

  Both controls carry the same name, because there are two controls and one
  answer — two names would say they were two settings that happen to sit
  together. The slider's own readout is off, since the field beside it is the
  readout. Emptying the field leaves the thumb where it was: halfway through
  typing a number there is no number, but a slider has no empty state, and
  dragging the thumb to zero as the last digit is deleted is the wrong
  answer.

- **`BaseTooltip follow`** — the bubble tracks the pointer across the
  trigger, for a target big enough that a bubble pinned to its middle is
  nowhere near what is under the cursor: a chart, a map, a calendar cell.

  It is opt-in because it is the one thing in this component that needs
  JavaScript — the default is still shown by `:hover` and `:focus-within` in
  the stylesheet, and still works in a prerendered page with scripting off.
  It stops following for a keyboard, which has no cursor, and for a reader
  who asked their system for less motion; both fall back to the anchored
  bubble, so the tooltip is never lost, only still. Updates are held to one
  per frame, since `pointermove` fires far faster than the screen redraws.

### Upgrading

**Action required:** none.

## 2.14.0 — 2026-09-20

**A mega menu, and it is not a menu.**

### Added

- **`MegaMenu`** (`rei-kit/web`) — a wide site's navigation where a section
  holds more than a row can: each top-level item discloses a panel of
  columns, and an item with no columns stays a plain link rather than
  becoming a button that does nothing when it is pressed.

  It is a **disclosure**, not `role="menu"`. A menu is an application's
  actions, and announcing links as menu items tells somebody listening that
  Tab will not work and the arrows will — both untrue, and both stated with
  confidence. Here the links are links: Tab walks them, Escape closes the
  panel and gives focus back to the button that opened it. This is the part
  hand-written mega menus get wrong, because `role="menu"` looks like the
  more accessible answer and is the less accessible one.

  Hover opens a panel, but never alone: a press and Enter open it too,
  because a hover-only menu cannot be opened by a keyboard, a touchscreen or
  a screen reader at all. The close is delayed, so the pointer can cross the
  gap between the button and the panel. A slot named for a top-level item
  adds anything else that panel needs.

### Fixed

- A press on a panel the pointer had already opened now keeps it — and pins
  it, so moving away no longer closes it. Found in a browser and not in the
  suite: hovering the button opened the panel and the click that followed
  closed it again, so on a machine with a mouse the panel could not be
  opened by clicking at all. A test now does both halves in that order.

### Upgrading

**Action required:** none.

## 2.13.0 — 2026-09-20

**The combobox, for lists that are not a handful.** Three things a real app
adds to it on its first week, and each one is a way to get the same control
subtly wrong.

### Added

- **`mode="multiple"`** — the chosen ones stay as chips in the field and the
  field stays open, because choosing several means choosing again. Choosing
  an option a second time takes it back off; Backspace on an empty field
  removes the last one, and only on an empty one, or a letter and a chip go
  with the same press. The chips carry a remove button only when
  `removeLabel` is given: a button whose name the kit invented would speak a
  language the app does not.
- **`@search`, `loading` and `filter`** — for a list that lives on a server.
  The kit holds the debounce, so every app does not write the same timer, and
  clears it on unmount, so a request is never fired at a component that has
  gone. `filter="none"` stops the client narrowing what the server already
  narrowed — otherwise rows that matched for a reason this side cannot see
  simply vanish. `loading` marks the list `aria-busy` and draws rows in the
  shape of the rows that are coming, so the list keeps its height.
- **A virtual window** past `virtualizeAfter` options (150 by default): only
  the rows near the viewport are in the DOM, with a spacer above and below
  standing in for the rest, so the scrollbar still measures the whole list.
  Every row states `aria-setsize` and `aria-posinset` against the **full**
  list — "1 of 4000", not "1 of 13". That is the part a hand-written virtual
  list gets wrong, and the part nobody sees it get wrong.

None of it changes a combobox that does not ask for it, and all three
together cost 0.8 KB — about what a virtual-list dependency costs before it
renders anything.

### Fixed

- The highlighted option is found by position again rather than by selector.
  An intermediate version reached for `CSS.escape`, which does not exist in
  jsdom or on a server: the keyboard would have thrown where the test suite
  runs and where a page is prerendered.

### Upgrading

**Action required:** none. A combobox that asks for none of this is
unchanged.

## 2.12.0 — 2026-09-20

**A column that reads as one column.**

### Fixed

- **A right-aligned column's heading now moves with its figures**, in
  `BaseTable` and `DataTable`. `align: 'end'` put the class on the heading
  and the cells alike, but a table's own `.rk-table th { text-align: left }`
  is one class _and_ one element and outranked a bare `.is-end`, so only the
  cells moved: a money column rendered as a heading on the far left with its
  numbers at the far right, reading as two columns. Nothing could catch it —
  the markup was right, the types were right, and the page rendered. A
  stylesheet test now fails on an alignment rule weak enough to lose, and the
  sort button goes to the same side as the heading it belongs to.

### Added

- **`align: 'center'`** on a table column, alongside `start` and `end`. A
  status or an icon column belongs in the middle of its width, and writing
  that by hand was the thing the prop existed to prevent.

### Upgrading

**Action required:** none.

## 2.11.0 — 2026-09-20

**Asking, and saying.** Four parts a real app reaches for on its first week.

### Added

- **`ResponsiveDialog`** (`rei-kit/web`) — a modal on a wide screen, a sheet
  from the bottom edge on a phone, from one set of props. Two apps kept
  writing both by hand and choosing between them, which is two markups, two
  sets of labels, and one of the two always left behind. The width is read
  after mount, never guessed during render, and until it is known it is the
  sheet: the narrow answer fits on both.
- **`BasePopconfirm`** — "Are you sure?" asked beside the button that asked
  it, so the thing being deleted stays on screen. It sits between a toast
  with an undo (kindest: act, and let it be taken back) and a dialog (for an
  answer that needs explaining).
- **`TimePicker`** — a time of day from two columns, in and out as `HH:mm`
  on a 24-hour clock, shown through `Intl` in the reader's own — "14:30" in
  Istanbul, "2:30 PM" in Chicago. Two listboxes rather than a text field,
  for the reason the date picker is a button: a typed time is a parsing
  problem in every locale at once. `min`, `max` and `step` rule out what
  cannot be chosen.
- **`DescriptionList`** — pairs of what-it-is and what-it-says, as the `<dl>`
  that exists for exactly this and is almost never used. A grid of divs says
  nothing about which text names which value; here "Status: paid" is heard
  as one thing. Values that are not text come from a slot.

### Fixed

- `aria-disabled="false"` is no longer written on options that can be
  chosen, in `BaseListbox` and `BaseTree`. An option that is available says
  nothing about being disabled.

### Upgrading

**Action required:** none.

## 2.10.0 — 2026-09-20

### Added

- **`TagsInput` splits what is pasted.** "vue, html, css" becomes three
  tags, not one: a paste carrying a comma or a line break is split on both,
  which is the shape every list copied from somewhere else arrives in. A
  pasted single word is left in the field with the caret where it was.

### Fixed

- **A list that nobody is in no longer shows a current row.** `BaseListbox`
  drew its "where the keyboard is" highlight whether or not it had focus,
  which reads as a selection — and in `TransferList` that made a just-moved
  item look chosen while the button beside it stayed disabled. The highlight
  now needs focus; the tick and the tint, which mean chosen, do not.

### Upgrading

**Action required:** none.

## 2.9.0 — 2026-09-20

**The shapes a wide screen is arranged with**, and two defects found while
building them.

### Added

- **`BaseTree`** (`rei-kit/web`) — branches inside branches. The keyboard is
  the tree pattern, which is the whole reason to reach for one rather than
  nested lists: up and down move through what is on screen, right opens a
  branch and then steps into it, left closes it and then steps out to its
  parent. Each row states `aria-level`, `aria-setsize` and `aria-posinset`,
  so a screen reader can say "level 2, 3 of 7" — the only way somebody
  listening knows where they are in a shape they cannot see. What is open is
  the app's, through `v-model:expanded`, so a tree can be restored from a
  URL.
- **`BaseSplitter`** (`rei-kit/web`) — two panes and a handle. The handle is
  a `separator` with a value: the arrows move it, Home and End send it to
  its limits, and Enter puts it back where it started. A divider that
  answers only to a drag is a layout a keyboard cannot change at all.
- **`BaseToolbar`** (`rei-kit/web`) — a row of controls as one Tab stop,
  with the arrows moving inside it. It picks up whatever is focusable within,
  so the controls stay the app's. Twelve buttons in the tab order cost
  twelve presses to get past; this costs one.
- **`TransferList`** (`rei-kit/web`) — available on one side, chosen on the
  other, with two buttons between. The chosen side keeps the order things
  were moved in, because that order is usually the point.

### Fixed

- **A chip that both selects and removes nested one button inside another.**
  `BaseChip` now renders the toggle and the remove button as siblings. A
  button inside a button is not a control a browser or a screen reader can
  make sense of — the same mistake `BaseDatePicker`'s clear button was fixed
  for in 2.6.0, and now it has a test of its own.
- **`BasePopover` stayed where it opened.** A page that scrolls or a window
  that changes size under an open panel left it attached to nothing; it is
  measured again while open.

### Changed

- `BaseTree`'s selection is typed by its mode, like the toggle group and the
  listbox: `multiple` always hands back an array, and only a single choice
  can be nothing.

### Upgrading

**Action required:** none.

## 2.8.0 — 2026-09-20

**The desk-sized parts.** A table of real data, a list to choose from, and
everything the app can do behind one shortcut.

### Added

- **`DataTable`** (`rei-kit/web`) — `BaseTable` with the three things real
  data grows. The sort is a button inside the `th` and the `th` carries
  `aria-sort`, which is what a screen reader reads as "sorted ascending"; an
  arrow glyph on a div is neither. Sorting happens in the component by
  default, comparing numbers as numbers and text with `localeCompare`, so
  "Ömer" lands before "Zeynep" where the reader lives; `manualSort` reports
  the sort instead, which is what a server-paged table needs, because
  sorting the twenty rows on screen is a lie about the other nine thousand.
  Selection is keyed by row, never by index — an index selection means
  something else the moment the table is sorted — and every checkbox is
  named by the app. `loading` draws skeleton rows.
- **`CommandMenu`** (`rei-kit/web`) — the ⌘K palette: a field, results under
  it, arrows to move and Enter to run. The field is a combobox and the
  results are its listbox, so focus never leaves what you are typing in and
  `aria-activedescendant` says which result is current. Matching covers the
  `keywords` beside each label, so "new" finds "Yeni kayıt" in an app whose
  language is not English. In the wide entry because it is a keyboard
  shortcut first.
- **`BaseListbox`** — a long list that stays on screen, taking one answer or
  several. One Tab stop, arrows to move, and typing a letter jumps to the
  next option that starts with it. Between `BaseRadioGroup` (a handful, all
  visible) and `BaseSelect` (the platform's own picker).

### Fixed

- **A `CommandMenu` mounted already open never took focus** and never held
  the page — the same bug `BaseMenu` had, from a watcher that was not
  `immediate`. It looked open and behaved like a div.
- `scrollIntoView` is called defensively: it does not exist everywhere, and
  a missing scroll must not take the keyboard down with it.

### Changed

- Size budgets rise with the numbers that moved them: the whole bundle to
  36.7 KB (budget 40), the core stylesheet to 16.7 (18), the presets to 19.3
  (21).

### Upgrading

**Action required:** none.

## 2.7.0 — 2026-09-20

**The basics every kit has, and this one did not.** Ten small parts, each
one decision.

### Added

- **`BaseSeparator`** — a rule, with a word on it where that helps ("or").
  `role="separator"` when it only divides, and nothing at all to assistive
  tech when it carries a label, because then the text is the point.
- **`BaseSkeleton`** — one grey box. A height is a CSS length, never a
  class: `h-4` inside a component the app does not control renders at zero
  the day that utility is missing from the app's stylesheet, which is how
  every skeleton in one app came out invisible. `SkeletonList` is still the
  rows; this is the shapes it does not cover.
- **`BaseKbd`** — a key, or a chord, in the `<kbd>` element browsers and
  screen readers already understand. The keys are the app's words, because
  `⌘` on a Mac and `Ctrl` elsewhere is a decision about the reader's
  machine.
- **`BaseChip`** — a removable or selectable label: a filter, a recipient, a
  tag. `BaseBadge` stays what it was, a standing label that is never a
  control. `removeLabel` is required, because "×" alone is a button a
  screen reader reads as "times".
- **`AvatarStack`** — overlapped faces, and a count once there are more than
  `max`. One thing to a screen reader, named by `label`, because ten
  overlapping circles are neither ten faces nor a number.
- **`BaseLink`** — a real link, routing with `to` or leaving with `href`.
  One that leaves in a new tab carries the mark that says so and
  `rel="noopener"`, without which the page that opens can reach back
  through `window.opener`.
- **`CopyButton`** — copies, and says so: the icon and the accessible name
  change for two seconds and the change is announced politely. A refusal is
  reported rather than swallowed, which is what a silent copy button leaves
  you pasting the wrong thing after.
- **`BaseRating`** — a score out of five. Given, it is one slider the arrows
  move; read-only, it is an image with the score as its name and nothing to
  Tab into, instead of five buttons that do nothing.
- **`FileDrop`** — files, dropped or chosen. The box is a `<label>` around a
  real file input, so Tab reaches it and Enter opens it: a `div` with a
  click handler has no keyboard at all, and dragging is a gesture a keyboard
  cannot make. It holds files; sending them stays the app's.
- **`TagsInput`** — several short values in one field. Enter and a comma
  commit, Backspace on an empty field takes the last one back.

### Changed

- The all-components size budget rises from 32 to 37 KB: the ten add 2.9 KB
  together, about 0.3 KB each.

### Upgrading

**Action required:** none.

## 2.6.0 — 2026-09-20

**Dates.** A calendar, and the field that opens one.

### Added

- **`BaseCalendar`** — a month of days, for one day or a stretch of them.
  Dates cross the boundary as the kit's date keys (`YYYY-MM-DD`, local) and
  never as `Date` objects, because `toISOString()` on a late evening east of
  Greenwich is tomorrow — the bug `toDateKey` exists to prevent, and one a
  component handing back `Date`s would hand to every app.

  The keyboard is the date-grid pattern: arrows move a day and a week, Home
  and End reach the ends of the week, Page Up and Down change the month, and
  with Shift, the year. One day is in the Tab order at a time, so a calendar
  costs one press to cross rather than thirty-one. It always draws six weeks,
  so paging it does not change its height.

  Ranges take two clicks in either order, and the days between light up as
  the pointer moves, so the second click lands where it looks like it will.
  `min`, `max` and `isDisabled` rule days out. The month, the weekdays and
  every day's spoken name come from `Intl` in the app's locale; the two
  arrows are the only words an app passes, because "previous" has no date to
  build itself from.

- **`BaseDatePicker`** — the field: it shows the chosen date through `Intl`
  and opens a calendar in a popover. A button rather than a text input,
  because a typed date is a parsing problem in every locale at once —
  "03/04" is two different days either side of the Atlantic.

  `presets` are the ready-made answers a report offers ("Last 7 days", "This
  month"), in the app's words and the app's arithmetic, evaluated when
  pressed so that "today" is today. `clearLabel` adds a button that empties
  it — beside the field, never inside it, because a button nested in a button
  is not a control a browser can make sense of.

### Changed

- The size budgets rise: the calendar's styles take the core stylesheet from
  13.9 to 14.4 KB (budget 16), and the two components take the whole bundle
  to 31.2 KB (budget 32).

### Upgrading

**Action required:** none.

## 2.5.0 — 2026-09-19

**Six parts the kit was missing, and an undo on every toast.** The first
half of the gap list, the most-reached-for first.

### Added

- **`BasePopover`** — a small non-modal dialog anchored to its trigger:
  focus moves in on open, Escape returns it to the trigger, a click outside
  or a Tab out closes it. The trigger is the app's own element: the
  `trigger` slot hands over `props` to bind, rather than wrapping a button
  in a button. It flips above the trigger when there is no room below, and
  slides sideways instead of off the screen. The date picker in the next
  release is built on it.
- **`ToggleGroup`** — buttons that stay pressed: at most one in `single`
  mode (and none, unless `required`), any number in `multiple`. One Tab
  stop, crossed with the arrow keys. Icon-only buttons keep their label as
  the accessible name. Not a `SegmentedControl`, which always has exactly
  one answer.
- **`NumberInput`** — a text field that settles on numbers, with minus and
  plus buttons and the spin-button keyboard (arrows, Page Up/Down, Home/End).
  Typing is free until the field is left, then the value is clamped and
  rounded to the step's precision, so 0.1 + 0.2 is 0.3. Accepts a comma for
  a decimal point. The buttons' names are required props.
- **`PinInput`** — a one-time code or a PIN, one box per character. Typing
  moves on, Backspace goes back, the arrows move, and a paste or a phone's
  autofill fills every box. No `maxlength`, because iOS delivers an SMS code
  into the first box in one go. `complete` fires once, when the last box is
  filled.
- **`CircularProgress`** — `ProgressBar` and `BaseSpinner` as a ring: it
  fills with a `value` and turns without one, and breathes instead of
  spinning for readers who asked for less motion. Five tones; the inside is
  a slot.
- **`BaseStepper`** — where someone is in a process, as an ordered list with
  `aria-current="step"`. With `interactive`, finished steps go back to
  themselves; steps ahead never can. The words a screen reader hears for
  done and needs-fixing are the app's, in `stateLabels`.
- **Toast actions.** `toast.success('Deleted', { action: { label: 'Undo',
onClick } })` puts a button on the toast. The toast is dismissed first,
  so the button cannot be pressed twice, and it stays eight seconds instead
  of four: long enough to reach the button, not just to read the message.

Every one ships with a copyable sample in TypeScript and JavaScript, is
clean under `strictTemplates`, renders on a server, and is driven by the
keyboard in its tests.

### Upgrading

**Action required:** none.

## 2.4.1 — 2026-09-19

### Fixed

- **`BaseReveal` did nothing for content already on screen.** It hid only
  what it found below the fold, so anything in view when it mounted simply
  appeared — including every item of a list re-mounted to replay it. Content
  in view now arrives too: it is hidden before the first paint and revealed
  a frame after the observer reports it. A server render and a page read
  without JavaScript still show everything, and readers who asked for less
  motion are never hidden from.

## 2.4.0 — 2026-09-19

**Clean under the strictest template checks, and a headline effect you can
brand.**

### Added

- **`BaseButton` and `BaseInput` type their element's own attributes.**
  `@click`, `aria-label` and `role` on a button, `placeholder`,
  `autocomplete` and `inputmode` on an input were always passed through, but
  typed nowhere. Under vue-tsc's `strictTemplates`, an undeclared attribute
  is an error, so an app on that setting got errors from the kit's own
  components. They are declared with `/* @vue-ignore */`, which types them
  without making them runtime props, so they still fall through exactly as
  before.
- **The kit and every usage sample are type-checked under `strictTemplates`
  in CI** (`pnpm type-check:strict`). Thirty-two errors before this release,
  none now.
- **`text-shimmer` takes two variables**: `--shimmer-base` for the text and
  `--shimmer-band` for the light. That turns it into a brand headline:
  `text-shimmer [--shimmer-base:var(--color-primary)]
[--shimmer-band:var(--color-accent)]`. The defaults are unchanged.

### Changed

- **`BaseInput`'s model is generic**, inferred from what is bound: a
  `ref('')` gets strings back and a `ref(0)` numbers, and a form library's
  `string | undefined` is accepted as it is. It used to be
  `string | number | undefined` both ways, which a `ref('')` could not take
  under `strictTemplates`. **`BaseTextarea` and `BaseRadioGroup`** accept
  `string | undefined` and emit `string`.

  These three declare their `v-model` by hand instead of with
  `defineModel`. `defineModel` cannot be typed to both accept `undefined` and
  never emit it: with a default it stops accepting `undefined`, and without
  one it declares that it emits it. The first version of this release used a
  default, and the consumer check caught it breaking Hibi, whose form library
  binds `string | undefined` under `exactOptionalPropertyTypes`. It never
  shipped. Runtime behaviour is unchanged: an unbound field keeps its own
  value, and `.trim` and `.number` still apply.

### Fixed

- **`CountUp` showed fractions on its way to a whole number:** "12,478.245"
  while counting to 12,480. Intl's default allows three decimal places, and
  every frame between two integers is a fraction. It now counts with as many
  decimals as the value has, unless `format` says otherwise.

### Upgrading

**Action required:** none. `BaseInput`'s `v-model` now takes the type of
whatever you bind — a string ref, a number ref, or a form library's
`string | undefined` — and all three apps built on the kit pass their full
checks against it unchanged.

## 2.3.1 — 2026-09-19

**Documentation you can copy from.** No change to what the package renders
or exports.

### Added

- **A working sample for every component**, in TypeScript and JavaScript.
  The samples are real files in `showcase/examples/`, type-checked with the
  showcase and importing from the entry each component ships in, so what a
  reader copies compiles. The JavaScript is generated from them with Node's
  own type stripping, not kept by hand. `examples.spec.ts` fails on a
  component without a sample, on a prop, model or event it does not have, on
  a required prop left out, and on a JavaScript version that still has a
  type in it. The type-check alone lets an unknown prop through, because Vue
  passes it on as an attribute.
- **Get started** on the showcase, in the order a person does it: a Vue app,
  Tailwind, the kit, two lines of CSS, a component. The requirements come
  from the package's own peer ranges. Commands follow the package manager you
  pick, and samples switch between TypeScript and JavaScript. Colour has two
  paths: pick one of the ten palettes, or bring your own brand. Material also
  has two: decide once, or let your users choose.
- The hero's small version line is now a readable **Runs on** strip, with
  versions read from `peerDependencies`. The showcase also gets a footer with
  where to go next, and a credit pinned to the foot of the menu.
- The README's install section is the same five steps.

### Found on the way

Under vue-tsc's `strictTemplates`, `@click` and `aria-label` on `BaseButton`
and the model types of `BaseInput`, `BaseTextarea` and `BaseRadioGroup`
report errors. The kit's templates type-check under the default settings
this repository uses. Tightening those types is recorded for a later
release.

### Upgrading

**Action required:** none. Documentation only.

## 2.3.0 — 2026-09-19

**`rei-kit/motion`** — numbers that count, words that change, content that
arrives.

### Added

- **`NumberTicker`** rolls each digit to its value, like an odometer. Digit
  positions are counted from the right, so the units stay the units when the
  number grows a digit, and a separator stays where it was. Formatting is
  `Intl.NumberFormat`, so currency, grouping and decimals follow the locale.
  `from` rolls up from a start value when the component mounts.
- **`CountUp`** counts through every value with an ease-out, and only starts
  once it is on screen, so a figure below the fold has not finished before
  anyone sees it.
- **`TextRotate`** swaps one word in a sentence on an interval, and
  **`TypeWriter`** types a line, holds it and deletes it for the next. Both
  stop while hovered or focused and on `paused`. Content that moves on its
  own for more than five seconds needs a way to stop it (WCAG 2.2.2).
- **`BaseReveal`** fades, rises or grows into view on scroll. It is visible
  until it has mounted and found itself below the fold, so a prerendered page,
  or one read without JavaScript, never keeps content at zero opacity.
- **`BaseMarquee`** scrolls a row without end, with no measuring: the content
  is rendered twice and the track moves by exactly one copy. The copy is
  `inert` and hidden from assistive tech.
- **`rei-kit/motion.css`**, in both presets: `animate-float`,
  `animate-pulse-soft`, `animate-glow`, `animate-wiggle`, `animate-pop` and
  `text-shimmer`. They are theme animations, so an app pays only for the
  ones it uses, and all of them stop under reduced motion here, once. A test
  fails if a new animation is added without that line.
- **`formatNumber`** — `Intl.NumberFormat` with the same cache and the same
  active locale as `formatDate`.

Every motion part renders its finished state on a server and under
`prefers-reduced-motion`, and a screen reader hears only the final value,
never a digit mid-roll or a word half typed. Server rendering is tested in
node, each part is tested both moving and still, and the six add 1.9 KB gzip
to an app that uses all of them.

### Changed

- The component count stated in the README, AGENTS.md, the npm description
  and the showcase's link preview is checked against the package by a test.
  It said 53 in five places.

### Upgrading

**Action required:** none. On the presets the utilities are already there.
On the individual imports, add `@import 'rei-kit/motion.css';` to use them.

## 2.2.0 — 2026-09-19

**Two lines to install.**

```css
@import 'tailwindcss';
@import 'rei-kit/mobile.css'; /* or rei-kit/web.css */
```

### Added

- **`rei-kit/mobile.css` and `rei-kit/web.css`** — presets holding the tokens,
  the matching shell, the four materials, the ten palettes, the compiled
  component styles, and the `@source` that tells Tailwind where the
  components are.

  That last line is the reason. Tailwind builds only the classes it has seen
  and never looks in `node_modules` by itself, so every app had to write an
  `@source` with the right number of `../` for wherever its stylesheet sat.
  Getting it wrong failed nothing: the components mounted and rendered
  unstyled. A preset's `@source` is resolved from the preset's own file, so
  it is right wherever the app's stylesheet is. It scans only the compiled
  JavaScript. The source maps and type declarations name classes in examples
  no component renders, and the old path built rules for them.

  The parts are still exported one by one, unchanged.

- **`pnpm size` builds each preset with Tailwind's own scanning switched
  off**, and fails if a rule from a template class, from a compiled scoped
  style or from a kit utility is missing. Before this, a preset that stopped
  finding the components would have passed every check. The first version of
  the check passed too: Tailwind was finding the classes in this repository's
  `src/` on its own.

### Upgrading

**Action required:** none. Your current imports keep working. To switch,
replace them, `@source` included, with the preset line and keep your
`@theme` after it.

## 2.1.0 — 2026-09-19

**Held to the standards it claims.** An audit of the kit against the rules it
had written down, the gaps it found closed, and each rule tied to a check that
fails, so the README can say which standards the kit meets and point at the
proof.

### Added

- **`focus-ring`** — the keyboard focus ring as one utility, for any control
  an app draws by hand. Only on `:focus-visible`, so a mouse click draws
  nothing.
- **A size budget.** `pnpm size` bundles a one-button app, a three-part app
  and an app using everything, measures them the way an app's production
  build would, and fails `check` past a line. A module that drags the whole
  barrel in with a stray side effect is now caught the day it lands.
- **`bench/`** — the same three components bundled with rei-kit, Element
  Plus, Naive UI, PrimeVue, Ant Design Vue and Vuetify, each set up the way its
  own docs set it up first, styles included. Versions pinned; anyone can run
  it. Its numbers are the ones in the README.

### Fixed

- **`SegmentedControl` showed no focus at all.** Its real input is visually
  hidden, and the visible pill was never told it had focus, so moving through
  it with Tab showed nothing. It now takes the input's focus with `peer`.
  `GoogleButton`, `LocaleLinks` and `TabBar` relied on whatever the browser
  drew by default, which the materials can hide; they carry `focus-ring` now.
  A test reads every component for both rules.
- **Sheets and the guide took `#app` out of reach, and only `#app`.** That is
  the id Vite's template happens to use, not one the kit can count on: an app
  mounted on `#root` got a sheet whose background was still reachable with
  Tab. `BaseSheet`, `TourShell` and now `BaseModal` share one helper that
  makes everything outside the layer inert, whatever the app is mounted on,
  never releases what the app made inert itself, and holds the page until the
  last of several stacked layers closes.
- **Closing a sheet dropped focus on the body.** Focus was handed back before
  the page stopped being inert, and an inert element cannot take it. The page
  is released first now.
- **`BaseModal` trapped Tab but not a screen reader's virtual cursor**, which
  walks past keydown handlers. It makes the page inert as well.

### Upgrading

**Action required:** none.

## 2.0.0 — 2026-09-19

**One kit, every look.** Materials and palettes: the whole appearance of the
kit, changed with one attribute each, without a component knowing either
word.

A major because 1.0.0 promised that a minor would never change what a
component renders for the same input, and this release does — deliberately,
and listed in full under **Changed** below. Nothing is removed and nothing is
renamed; most apps take it as a version bump and a look at the screenshots.

### Added

- **Materials** — `quiet` (the default), `glass`, `brutal` and `soft`, in
  `rei-kit/materials.css`, chosen with `data-material` on any element or with
  `useMaterial()`. A material redefines how a surface is made: its fill, its
  edge, its depth, its blur and what pressing it does. They map onto the
  movements people ask for by name — glass covers glassmorphism, the spatial
  look and the frosted half of liquid glass; brutal is neo-brutalism; soft is
  claymorphism and an accessible neumorphism — but they are values, not skins.

  Glass does not refract. Real refraction needs a shader, and a kit that
  promised it in CSS would be promising something it cannot keep on fifty
  components at once. It falls back to solid where `backdrop-filter` is
  missing and for readers who set `prefers-reduced-transparency`. Soft keeps a
  real edge on every surface, because pure neumorphism relies on shadow alone
  to find a boundary and fails every contrast rule there is.

- **Palettes** — ten, each with a light and a dark mode, in
  `rei-kit/palettes.css`, chosen with `data-palette` or `usePalette()`. Seven
  are well-known open palettes by their official values: Nord, Dracula,
  Catppuccin, Solarized, Gruvbox, Tokyo Night and Rosé Pine. Three are the
  kit's own: Rei (the default), Sakura and Matcha.

  Every one is generated from a single source file by
  `scripts/build-palettes.mjs`, which chooses the text colour for each filled
  role by measuring rather than by habit and checks every text pairing in both
  modes against WCAG AA. Seven official values fell short on arrival — Nord's
  primary, Solarized's violet, Tokyo Night's secondary text among them — and
  each got the smallest nudge that clears the line. A palette that fails one
  pairing does not ship, and a test holds that.

- **The tokens that made both possible.** Depth (`--shadow-card`, `-raised`,
  `-overlay`, `-control`, `-control-pressed`), motion (`--ease-standard`,
  `--ease-sheet`, `--duration-fast|base|slow|slower`), and the five `on-*`
  colours for text on a filled role.

- **Surface utilities** — `surface`, `surface-raised`, `surface-overlay`,
  `control` and `canvas`. The single place a component learns what it is made
  of. Before these, every card wrote `border border-hair bg-surface shadow-lg`
  out in full, which is exactly why a material could not have reached them.

- **`useMaterial`, `usePalette`, `applyMaterial`, `applyPalette`, `MATERIALS`,
  `PALETTES`** — the same shape as `useTheme`: persisted, applied on change,
  shared by every caller.

- **A showcase that proves it.** A live preview built from the kit's own
  components beside the headline; a palette picker that shows each palette as
  a circle cut into its four colours; the four materials side by side.

### Changed

What looks different with no attribute set at all, and how to keep the 1.x
look if you need to.

- **Filled buttons use the on-colour, not white.** White on the kit's own
  `warning` measured 2.3:1 and failed on `positive` too, so those two now carry
  dark text. Keep white with `--color-on-warning: #fff` — knowing it fails.
- **Dark mode lightens the filled roles.** The light-mode primary stayed on in
  dark mode and measured 2.3:1 against the dark surface: every link and focus
  ring was below the line for a control. `primary`, `accent`, `negative` and
  `warning` now have dark-mode values.
  They are defaults at zero specificity: an app that sets its own roles keeps
  them in both modes, exactly as in 1.x.
- **`negative` is `#c9463b`**, from `#e05b4f`, so a destructive button reads
  as one with white text on it.
- **Cards carry a faint shadow** under the hairline edge, where they had none.
  Keep them flat with `--shadow-card: none`.
- **`StatCard` is a surface**, where it was an outline with no fill.
- **`SectionHeading` is `w-fit`.** In a parent that was not a flex column its
  `self-start` did nothing and the pill stretched across the page.
- **Motion runs on tokens.** Sixty-one hard-coded durations and curves across
  twenty-one files now read `--duration-*` and `--ease-*`; the values are the
  same, and `prefers-reduced-motion` now zeroes them all in one place.
- **Class names inside components changed** where a surface became a utility
  (`bg-surface border border-hair` → `surface`). An app test asserting a
  component's classes may need its expectation updated; nothing an app passes
  in has changed.

### Fixed

- **`PriceCard` carried four hex values** — `#b8862c`, `#4a86a8` and two darker
  shades — that could not follow any palette, and read `--shadow-card` and
  `--shadow-lift`, which only one consumer had ever defined. Everywhere else
  its shadow silently was not. It uses roles and the kit's own depth now.
- **A test asserted those hex values**, which is to say it tested that the
  component broke the kit's own rule. It asserts the roles now, and a new test
  scans every component for a hex value.
- **The Switch knob, the Slider thumb, the Fab and the Pagination current page**
  hard-coded white. They read the on-colour or the surface now.
- **The prop catalogue dropped multi-line union types**, so `BaseButton`'s
  `variant` and `BaseInput`'s `type` were missing from the published
  showcase.
- **The showcase was never type-checked**, and passed a string where
  `SectionHeading` wanted a tone object, so no heading on it had a tone. It is
  in the gate and in CI now.

### Upgrading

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

## 1.0.3 — 2026-09-13

No code changes. This release exists to make the published provenance true
again.

The `v1.0.2` tag was rewritten after it had already been released. npm's
provenance attestation is signed and immutable, so it still records the commit
the tarball was built from — a commit that no longer exists on `main`. The
package contents were never affected, but anyone verifying provenance against
the repository would find the tag pointing somewhere else.

Publishing from the current history puts the two back in agreement. `1.0.2`
stays on the registry and stays installable; it is simply the one version whose
attestation names a commit you cannot browse.

Worth writing down rather than quietly correcting: rewriting a tag that has
already shipped costs more than it looks like it will.

## 1.0.2 — 2026-09-13

### Documentation

- **The showcase is in English.** It was written in Turkish, which made it
  useless as the front door of a package published to a global registry.

- **The overlays section explains itself.** It had three buttons — "open modal",
  "open sheet" — and assumed the reader already knew the difference. One of them
  looked broken: `BaseSheet` is pinned to the 430px app-shell column because a
  sheet belongs to a phone-shaped app, so on a desktop it opens as a narrow
  panel in the middle of a wide screen. Anybody who had not built a phone app
  with this kit read that as a bug.

  Each overlay now says what it is for and when to reach for it, the sheet says
  in as many words that its width is deliberate, and every demo names the
  keyboard behaviour worth testing.

### Upgrading

Nothing changes in the package.

## 1.0.1 — 2026-09-12

### Fixed

- **The Kakehashi link was wrong** in the README and `AGENTS.md`. The repository
  is `kakehashi-nihongo`; the link pointed at a repository that does not exist.
  CI had it right, which is why nothing failed.

### Documentation

The showcase is a documentation site now rather than a long page.

- **A menu that follows you.** Every component listed and filterable by name,
  grouped by entry point, with the current section marked. People arrive knowing
  what they need — "a dropdown", "a date field" — and want to know whether it
  exists; scrolling fifteen thousand pixels to find out is not an answer.

  The highlight cost four attempts and each one is worth recording, because they
  are the ways this is normally wrong:

  1. The showcase's own nav used `.rk-nav-link`, which is what the kit's
     `NavLinks` component calls its links. Searching for "modal" matched the
     demo's own navigation.
  2. Taking the last element the observer reported made the highlight depend on
     callback order. Several sections sit in the band at once.
  3. Taking the topmost visible one picked the section _above_ the one being
     read: a tall card ending just inside the band still counts as visible. What
     a reader means by "where am I" is the last thing that has started.
  4. The observer fires while a smooth scroll travels and then stops, so its
     last word was measured halfway through the journey. A click is better
     information than anything measured mid-flight, so measurement now waits for
     the page to settle.

- **A hero that says what the package is**, with the install line as a button
  that copies itself, and links out to npm and the repository.

- **Every section is addressable.** `#gezinme`, `#api-BaseModal` — a link to a
  component is a link somebody can send.

- On a phone the menu is a drawer rather than a permanent column: 280px of menu
  on a 390px screen is a menu with a page attached to it. It closes when you
  choose something, and while closed its links are `visibility: hidden` rather
  than merely off screen, so a Tab press cannot reach what nobody can see.

### Upgrading

Nothing changes in the package.

## 1.0.0 — 2026-09-12

**The version number now means something.** Until today the major was `0`, and
at `0.x` a caret range does not cross a minor — `^0.14.1` resolves to `<0.15.0`,
so publishing a minor upgraded nobody and every release was a deliberate act on
the consumer's side. That was the right default while the shape was still
moving. It has stopped moving.

### What 1.0.0 promises

- **`^1.0.0` is safe to take.** Minors add; patches fix. Neither removes an
  export, renames a prop, or changes what a component renders for the same
  input. `src/__tests__/public-api.spec.ts` lists every export by name, so
  removing one cannot pass review by accident — it has caught five omissions
  in the last week alone.
- **A breaking change waits for 2.0.0** and arrives with the reason written
  down here, not with a paragraph in a commit message.
- **The showcase is the contract you can see.** Every component, live, with its
  props: [ramazandogna.github.io/rei-kit](https://ramazandogna.github.io/rei-kit/).
  The tables are generated from the source before each build, and a test asserts
  the catalogue matches the package's exports in both directions.

### What made it ready

Three things were outstanding after 0.20.0, and this release closes the last of
them.

- **A behaviour test for every component.** Twelve had none — `EmptyState`,
  `GoogleButton`, `LocaleLinks`, `PageHeader`, `SectionHeading`,
  `SegmentedControl`, `SettingsGroup`, `SettingsRow`, `StatCard`, `TabBar`,
  `ToneDot`, `InstallSettings`. They are the oldest parts of the kit, which is
  exactly why: written before there was a habit of testing them, and never
  failing loudly enough for anybody to notice.

  Mounting is the bar rather than a coverage percentage. A component that has
  never been mounted in a test is a component whose props have never been
  passed, and that is where the quiet breakages live. A test now enforces it, so
  the next component cannot arrive without one.

  Writing them found two of my own assumptions wrong: `SegmentedControl` is a
  real radio group rather than painted buttons, and `SectionHeading` takes its
  colours as whole class names because Tailwind reads source as text. Both are
  better than what I was about to assert.

- **The package page.** The npm listing had no keywords, so the package could
  not be found by searching for what it is; no homepage, so there was no way to
  see it; and a description reading "Extracted from Hibi", which tells a
  stranger nothing. All three are fixed.

### Fixed

- **`BaseSheet` required a DOM node nothing documented.** It teleports out of
  the app's tree so the app behind it can be marked `inert` — a sheet inside the
  element it is disabling would disable itself — and that mount point had to be
  `<div id="sheet-root">` in the consumer's `index.html`. A page without it got
  a sheet that opened, blocked everything and rendered nothing: Vue warns about
  the missing teleport target and carries on, so the build is green, the types
  are fine, and the screen is wrong.

  The node is created on demand now. An app that already declares one keeps it.
  `ensureSheetRoot` is exported for anyone who wants it earlier.

  Found in the kit's own showcase, by a reader clicking the button.

- **A prop table could spill out of its card** in the showcase, where a
  component positioned absolutely needs a box of a fixed height and the table
  was inside it.

### Upgrading

`pnpm add rei-kit@^1.0.0`. Nothing is removed and nothing is
renamed; if you are on 0.20.x this is a version bump and no more.

## 0.20.0 — 2026-09-12

The three things standing between this and 1.0.0, and they were all the same
thing: a kit you cannot see, cannot read, and cannot finish a form with.

### Added

- **The showcase covers the whole package.** It showed 22 of 53 components, and
  the 31 it left out were the ones hardest to install correctly — the dialog,
  the menu, the combobox, the phone shell. Somebody comparing kits looks at the
  gallery and concludes the package is the part they can see, which is how the
  newest consumer came to hand-write 737 class attributes against a kit that
  already had most of what it needed.

  It is published now, from `main` rather than from a tag: the showcase
  describes what the package is, not what the last release was.

- **Prop tables, generated from the source.** `scripts/extract-props.mjs` reads
  every `defineProps` and the comment above it and writes
  `showcase/props.generated.json`, which the page renders. A table maintained by
  hand is wrong by the second release, and wrong is worse than absent because a
  reader trusts it. A test regenerates the catalogue and asserts it matches the
  package's exports in both directions — nothing ships undocumented, and nothing
  is documented that no longer exists.

  Writing that test found five components with no description at all —
  `EmptyState`, `GoogleButton`, `PageHeader`, `SettingsGroup`, `StatCard`. They
  have one now.

- **`BaseTable`** — rows of data with the parts a hand-written `<table>` leaves
  out. The caption is required, because a table with no caption is announced as
  "table" and nothing else. The scroller is focusable: a region you can only
  reach by dragging is a region a keyboard cannot read at all, which is one line
  of markup and the line everyone forgets.

- **`BaseCombobox`** — a field you type into to narrow a long list. Reach for
  `BaseSelect` up to a few dozen options; a native select uses the platform's
  own picker, which on a phone is a wheel no web control can match.

  The ARIA combobox is prescribed down to which element owns which attribute,
  and hand-written ones get the same three things wrong: focus has to stay in
  the text field while `aria-activedescendant` moves the highlight (moving real
  focus means typing stops working), `aria-expanded` belongs on the input rather
  than the wrapper, and Escape closes before it clears — one press to get the
  list out of the way without losing what was typed.

- **`BaseSlider`** — a native `input[type="range"]`, painted. The native control
  already has the keyboard, the pointer, the touch target and the correct
  announcements; only the look is replaced. `aria-valuetext` is the part worth
  stopping on: without it a screen reader reads "45", and a number with no unit
  is not an answer to anything.

### Fixed

- **`BaseCombobox` called `scrollIntoView` unguarded.** It is missing in jsdom
  and in more than one embedded webview, and a keyboard that throws is worse
  than a list that does not scroll.

- **The README contradicted itself** — a stale table from an earlier release sat
  four lines under the live one, answering the same question two ways.

### Upgrading

`pnpm add rei-kit@^0.20.0`. Nothing is removed.

## 0.19.0 — 2026-09-12

The controls a kit is expected to have. Found by auditing the package the way
somebody installing it cold would read it, rather than by a consumer asking.

### Added

- **`BaseMenu`** — a list of actions behind one control, and the one here that
  the rule caught: the wide consumer had a hand-written dropdown in a file that
  already imported the kit.

  `role="menu"` is a promise. Declaring it tells a screen reader that the arrow
  keys move between items, that Escape closes, and that Tab leaves rather than
  walking through. The menu it replaces declared the role and implemented none
  of it — which is the usual shape of the bug, because the roles are the part
  you can see in the markup and the behaviour is the part you cannot.

  So: focus moves in on open and back to the trigger on close, the arrows move
  and wrap, Home and End jump, Escape closes, Tab leaves, and a press outside
  closes. Items are found in the DOM rather than declared as data, so a caller
  mixes links, buttons and separators freely.

- **`BaseSwitch`** — a setting that takes effect the moment it is touched. Not
  `BaseCheckbox` with a rounder skin: a checkbox states an intention something
  else commits, and a switch _is_ the commit. A screen reader says "on"/"off"
  for one and "checked"/"unchecked" for the other, which are different
  sentences about different things.

- **`BaseAvatar`** — the person in the corner where the account lives. The
  default fallback is a drawn figure rather than an initial, because an initial
  in a circle reads as a profile picture that failed to load and says nothing to
  somebody seeing an avatar in that spot for the first time. Initials are there
  for the places where telling several people apart is the job. A failed image
  falls back instead of leaving a broken frame.

- **`BaseSpinner`** — waiting, with no idea how much is left. `ProgressBar` is
  for when the amount is known; a bar that cannot move is worse than a spinner,
  because a bar is a promise about how long. The label is required rather than
  defaulted to "Loading" in a language the app may not speak.

### Fixed

- **`BaseMenu` mounted already open had no outside-click listener** and never
  moved focus, because both were set up in a watcher that only ran on change. It
  looked open and behaved like a `div`. The watcher is immediate now. Caught
  while writing the test for the outside-click, not by the component being used.

- **The README contradicted itself.** A stale table left over from an earlier
  release sat under the live one saying 22 components, 11 composables and 20
  utilities. Somebody reading the package cold met two different answers to the
  same question within four lines.

### Upgrading

`pnpm add rei-kit@^0.19.0`. Nothing is removed.

## 0.18.2 — 2026-09-12

### Fixed

- **`BaseDisclosure`'s `title` prop was still required.** 0.18.1 added the
  `title` slot and left the prop mandatory, so using the slot was a type error
  and the only way through it was passing both — the prop then rendered nowhere.
  It is optional now; pass exactly one.

### Upgrading

Take this with 0.18.1 if you use the slot.

## 0.18.1 — 2026-09-12

### Added

- **A `title` slot on `BaseDisclosure` and `BaseAccordion`.** The size of a
  heading is a decision about the page it sits on, not about disclosure. The
  first list to adopt these wanted its question a step larger on a wide screen —
  `text-base sm:text-lg` — and with the title fixed at one size the only way to
  get it was an override aimed at the component's own stylesheet.

  Caught by a full-page screenshot comparison: the phone frames matched exactly
  and the wide ones came up 12px and 24px shorter, which is a heading that
  stopped growing.

### Upgrading

Nothing.

## 0.18.0 — 2026-09-12

The rest of the web pack, and a correction.

### Corrected

**0.17.0 shipped three of eight planned components and gave the wrong reason.**
It said a component nobody had reached for was a guess at a shape, and counted
call sites across the three apps that exist today. `AGENTS.md` has said the
opposite since it was written: _no waiting for a second consumer and no
counting of call sites._

The rule is right and the release was wrong. A kit is a separate project.
Somebody installing it tomorrow should not have to hand-write a pagination
control because the apps that happen to exist today do not paginate, and the
question was never how many of them reached for it — it is whether the thing is
a piece of user interface. All four withheld components are.

`Tooltip` was withheld for a better reason: a tooltip needing JavaScript does
not appear in a prerendered page. That was a real objection to a design, not to
the component, and the answer is the design below.

### Added

- **`BaseTooltip`** — shown by `:hover` and `:focus-within` in the stylesheet.
  No listener, no state, no positioning library. It gives up collision
  detection — a tooltip near the right edge is clipped rather than flipped — and
  keeps the thing that matters more: it works in a prerendered page, before the
  bundle lands, and with scripting off.

  `:focus-within` is the half people leave out. A tooltip that only answers a
  mouse does not exist for anyone using a keyboard, and it is usually the only
  explanation of what the control does. The bubble is wired with
  `aria-describedby` through the slot, so a screen reader reads it as a
  description rather than as loose text nearby.

- **`BaseTabs`** — sections of one page, one visible at a time. Not `TabBar` and
  not `NavLinks`: those navigate and the back button undoes them.

  The keyboard is the whole reason it is a component. Tab enters the tablist
  once and leaves once — it does not walk through every tab — and the arrows
  move between them, wrapping at both ends, with Home and End for the ends.
  That is roving tabindex, and hand-written tabs get it wrong in the same way
  every time: every tab is tabbable, so reaching the content takes six presses.

- **`BasePagination`** — with the window that keeps its width as you move
  through it, because a row of numbers that reflows under the pointer is a row
  you have to re-aim at. A short list is shown whole: an ellipsis standing in
  for one page is longer than the page it replaces. It emits a number rather
  than navigating, because it cannot know whether the app pages by route, by
  query or in memory. The arrows take their names as props — `‹` is a glyph and
  a screen reader reading it announces nothing to act on.

- **`BaseBreadcrumb`** — an ordered list inside a `nav`, because the order is
  the meaning. The last crumb is not a link: a link to the page you are on is a
  control that does nothing. The separators are `aria-hidden`, since the list
  and the reader's position in it already say what the slashes say.

- **`BaseDisclosure`** — one accordion row on its own, for the common case where
  the list belongs to the app: staggered as it scrolls in, interleaved with
  something else, or built from a source the accordion cannot know about.

  Not hypothetical. The first list this kit met decorated every row with a
  reveal directive, which has to sit on the element `BaseAccordion` owns — so
  adopting the accordion meant dropping the design, and 0.17.0's only new
  accordion went unused for exactly that reason. Shipping the list without the
  row was the actual mistake.

### Upgrading

`pnpm add rei-kit@^0.18.0`. Nothing is removed, so nothing
breaks.

## 0.17.2 — 2026-09-12

### Fixed

- **`NavLinks` still could not be hidden by a utility class.** 0.17.1 moved the
  root's layout into `:where()` and that was not enough, for a reason worth
  writing down: Vue's scoped CSS compiles `.rk-nav` to `.rk-nav[data-v-hash]`,
  and the scoping attribute puts back the specificity `:where()` had removed. A
  rule on a scoped component's root outranks a plain utility class whatever you
  wrap it in.

  So the flex row moved to an inner element the caller does not own, and the
  root is left bare for them to style. `TabBar` has been built this way all
  along, which is the argument for it.

  Verified the way the bug was found: by screenshot, not by test.

### Upgrading

Nothing. If you worked around 0.17.0 with a wrapper, you can
drop it.

## 0.17.1 — 2026-09-12

### Fixed

- **`NavLinks` could not be hidden by a utility class.** Its root set
  `display: flex` in the component's own scoped stylesheet, which ties with
  Tailwind's `hidden` on specificity and ships after it — so `class="hidden
sm:flex"` lost, and the bar appeared on a phone on top of the call to action.

  The root's layout is now declared inside `:where()`, which has zero
  specificity, so any class the caller puts on the root wins outright. The
  layout is a default, not a rule.

  Found by comparing screenshots before and after adoption. It is invisible to
  types, to tests, and to a rendered-DOM comparison — the markup was right, and
  only the cascade was wrong.

### Upgrading

Nothing, unless you shipped 0.17.0 with a responsive class on
`NavLinks` — in which case take this and drop the wrapper you needed.

## 0.17.0 — 2026-09-12

`rei-kit/web` — a fifth entry point, for the parts a wide site is made of.

### Added

- **`BaseModal`** (`rei-kit/web`) — a dialog that arrives from nowhere. Named
  beside `BaseSheet` rather than `Modal` on its own, because the two are the
  pair this kit keeps insisting they are: a sheet slides from the bottom edge
  and belongs to a thumb, a modal appears in the middle of what you were reading
  and is dismissed by leaving it.

  The wide consumer had written a dialog twice, and every part of a dialog that
  matters is a part nothing shows you is missing. Focus moves in and comes back;
  Tab wraps rather than walking out; Escape closes; the page underneath stops
  scrolling, and starts again even if the dialog is torn out while open. The
  backdrop closes it on `mousedown` on the backdrop itself, so a drag that
  starts inside the panel and ends outside it is not a dismissal.

- **`BaseAccordion`** (`rei-kit/web`) — a list that opens one section at a time.

  Not `<details>`, and the comment in the source explains why at length: a
  browser removes `<details>` content from layout when closed, so there is
  nothing to animate between, and faking it with CSS tells a screen reader the
  section is open while a sighted reader sees it shut. So the answer is always
  in the markup — which is also what a crawler and a reader without JavaScript
  get — and the panel travels from `0fr` to `1fr`, the one way to animate to a
  height nobody has measured.

- **`NavLinks`** (`rei-kit/web`) — the primary navigation of a wide site, with
  the sliding rule under the current section. The same item contract as
  `TabBar` minus the icon, so moving an app between a bottom bar and a top one
  is a change of component and not of data.

### Not shipped, and why

The plan for this release listed eight components. Three shipped. The other
five were checked against the consumer before being written, which is what the
rule asks for, and they did not survive it:

- **`Pagination`** has no user anywhere. Not one consumer has written it.
- **`Tabs`** and **`Breadcrumb`** appear only in prose — a comment mentioning
  the word, and nothing rendering one.
- **`Tooltip`** is the interesting one. The wide consumer's tooltip is CSS-only
  on purpose: a tooltip that needs JavaScript to appear does not appear in a
  prerendered page, and that app prerenders its grammar archive. Shipping a
  JavaScript tooltip would have been shipping the wrong answer in a nicer
  package.
- **`TopNav`** was not extractable as a component. The consumer's header is a
  brand mark, a theme control, two auth-dependent calls to action, an account
  menu and a mobile disclosure; a component taking all of that is a flex row
  with eight slots. What was genuinely shared is the link row, which is
  `NavLinks`.

A kit that ships a component nobody reached for is a kit guessing at a shape,
and `BaseRadioGroup` is already one standing reminder of that.

### Upgrading

`pnpm add rei-kit@^0.17.0`. Nothing is removed, so nothing
breaks.

## 0.16.1 — 2026-09-12

### Fixed

- **`FabButton` had no focus ring.** In the app it was extracted from it was a
  `BaseButton variant="unstyled"`, so it inherited one for free; rewritten as a
  bare `<button>` it lost it silently. Nothing about the component looked wrong
  and a keyboard user had no way to see where they were, on the one button the
  whole app is arranged around.

  Caught by comparing the rendered DOM before and after the extraction, which is
  the only thing that would have caught it — it is invisible to types, to tests
  that do not look, and to anyone using a mouse.

### Upgrading

Nothing, unless you shipped 0.16.0 — in which case take this.

## 0.16.0 — 2026-09-12

The shell pack. `App.vue` and `AppLayout.vue`, which two phone apps had written
to 300 lines each and kept in step by hand.

### Added

- **`TabShell`** (`rei-kit/app`) — the phone frame the whole app sits inside.
  On a phone it is invisible; on a desktop it is the bordered card in the middle
  of a textured field, which is what makes a phone-shaped app look deliberate on
  a wide screen rather than stretched.

  Both copies were 120 lines and differed in the product name, two colour
  variables and one hover colour. None of those is a reason to own a frame, so
  the lattice colour is `--rk-lattice` and the name is a slot.

  What stays in the app is the layout switch and the `RouterView` — the one part
  that genuinely differs, and the part that must stay outside the frame so a page
  that throws does not take the tab bar with it.

- **`OfflineBanner`** (`rei-kit/app`) — the floating note that the connection
  has gone. Floating rather than in flow because connectivity flickers in lifts
  and tunnels, and a banner that reflows the page on every flicker is worse than
  the outage. `role="status"`, not `alert`: it is a condition to know about, not
  a reason to interrupt a reader mid-sentence.

- **`FabButton`** (`rei-kit/app`) — the one action the app is built around,
  reachable from every screen. Extended rather than a bare circle, because a
  lone `+` says nothing about what it adds. It shares the tab bar's column
  rather than being anchored to the layout; anchored to the layout it sat four
  hundred pixels from the shell on a desktop screen, which is the bug that
  produced the shared version.

- **`createAuthGuard`** and **`createTitleGuard`** (`rei-kit/app`) — the route
  guard three apps had written separately. It answers two questions and nothing
  else: may this visitor see this route, and where do they go if not. The login
  route, the query key and whether a session must be restored first are options,
  because each is a decision about the app rather than about guarding.

- **`createQueryDefaults`** (`rei-kit/app`) — the cache settings two apps had
  picked independently and identically. Returned as a plain object rather than a
  built `QueryClient`, so the kit does not depend on TanStack Query and the app
  keeps the client as its own singleton — which is what lets the auth store
  reach `clear()` on sign-out.

- **`createWriteReport`** (`rei-kit/app`) — saying that a write happened, in one
  place, so every mutation reports the same way. The messages are functions
  rather than strings: a string would be read once, when the report was built,
  and would keep whichever language was active then for the life of the app.

- **`toRedirectPath`** (main entry) — the return path without the fragment.

  This one is a bug fix wearing a feature's clothes. Supabase's implicit OAuth
  flow hands the browser back with the access and refresh tokens in the URL
  fragment, which is client-side only. Copied into a query parameter it stops
  being one: `/login?redirect=/%23access_token=…` is sent on the very next
  request and lands in the host's access log, in `Referer` headers and in
  browser history.

  One of the two phone apps had worked this out and written the helper; the
  other was passing `fullPath` straight through, which is that leak with nothing
  in the way of it. `createAuthGuard` routes every redirect through it, so the
  fix is not something the next app has to think of again.

- **`name` on `createTabTransition`** — the `<Transition>` name for the current
  direction, ready to bind. Empty when there is nothing to slide, which is how a
  `<Transition>` is actually told to do nothing: an unnamed one still runs a
  default `v-*` animation. Both apps derived this in the same three lines.

### Upgrading

`pnpm add rei-kit@^0.16.0`. Nothing is removed, so nothing
breaks.

## 0.15.0 — 2026-09-12

The auth pack. A sign-in screen written four times across three apps.

### Added

- **`AuthForm`** (`rei-kit/app`) — the sign-in and sign-up forms, which are one
  component. Two of the three consumers had a `LoginView` and a `SignupView`
  differing by a single input and an autocomplete hint; the third had already
  merged them and was the model for this.

  Two components that differ by one field drift apart, and these had: the
  failure message was `text-negative` in one app and `text-alert` in another,
  one changed the submit wording while busy and one did not, one had a
  placeholder on the e-mail field and one did not. None of that was a decision
  anybody made — it is what four copies do over a few months.

  It does not sign anybody in. It emits `submit` with the values and takes
  `busy` and `error` back, because the store, the redirect and the wording of a
  failure are the app's. Validation is a function the caller passes, for the
  same reason: the password minimum is a product decision — eight characters in
  two of these apps and ten in the third — and the kit has no opinion on it.

  Every string is a required prop. A label the kit invented would ship English
  into an app that has none, and it would do it silently: the form would look
  finished and read wrong.

- **`fieldErrors`** (`rei-kit/app`) — flattens a validator's error tree to one
  message per field, or null when the values are good. Typed structurally
  rather than against `z.ZodType`, so the kit never imports Zod and an app that
  validates with something else does not download a validator to use a form.
  Zod satisfies the shape as it is.

  Null rather than an empty object on success, so `if (errors)` is the guard.
  The exception is a schema that fails entirely at the root — a `refine` with no
  `path` — which returns an empty object that is still not null, because
  reporting "valid" there would let a broken submission through.

- **`toAuthMessageKey`** and **`AUTH_ERROR_CODES`** (`rei-kit/supabase`) — maps
  a Supabase auth failure to a message key rather than a sentence, so the caller
  translates it at render time. An error stored before a language switch still
  reads correctly after it, which is the whole reason it returns a string that
  looks unfinished.

  Two of the three copies were byte-for-byte identical. The third recognised one
  extra code, which is now the `extraCodes` option rather than a fork: a key is
  only an improvement on the generic message if something translates it, so
  widening the list stays the app's decision. An app that has not written
  `authError.validation_failed` is better served by the sentence it has than by
  a key rendered raw on screen.

  `AUTH_ERROR_CODES` is exported so an app can assert its locale files cover
  every key this can return.

- **`disabled` on `GoogleButton`.** One consumer was passing `:disabled="busy"`
  and getting half of what it asked for: the attribute fell through to the
  element, so the button stopped responding but went on looking clickable. It is
  a real prop now, and it greys out.

### Not shipped, and why

`authSchema` was planned for this release and is not here. The two schemas that
are identical today are identical because both apps chose an eight-character
minimum; the third chose ten. That is a product decision, and the kit's own rule
is that anything carrying one stays in the app that owns it. With `fieldErrors`
shipped, what remains in each app is fourteen lines that state its own password
policy — which is a thing worth being able to read in the app.

### Upgrading

`pnpm add rei-kit@^0.15.0`. Nothing is removed, so nothing
breaks. If you are replacing a vee-validate login view, `validate` plus
`fieldErrors` does what `useForm` and `toTypedSchema` were doing and you can
drop both packages.

## 0.14.1 — 2026-09-10

### Fixed

- **`TourShell`'s slide transition was dead CSS.** It shipped in the
  component's `<style scoped>`, and a scoped rule cannot reach slot content —
  the slides belong to the calling component's scope, so `.tour-forward-*`
  never matched anything.

  It ships unscoped in `rei-kit/shell/mobile.css` now, where the caller's
  slides can see it, next to the `slide-forward-*` pair it is a sibling of. The
  dialog's own fade stays scoped, because that element _is_ the component's.

  An app that already styles its own slide transition is unaffected: a scoped
  rule outranks an unscoped one.

### Upgrading

Nothing, unless your guide's slides had no animation, in which
case they now have one.

## 0.14.0 — 2026-09-10

The rest of what the two phone apps had written twice.

### Added

- **`TourShell`** (`rei-kit/app`) — the frame an onboarding guide runs inside.
  Both apps had 296 lines of this, 94% identical, and what differed was every
  part that should: the slides, the wash colours, the illustrations.

  What did not differ is the part that is easy to get wrong. `inert` on the app
  behind it, or Tab walks into a screen the reader cannot see — and it has to
  be undone on unmount, or the whole app stays inert forever. Focusing the
  dialog, which is the only reason the arrow keys work at all. A direction that
  follows the _index_ rather than the button pressed, so jumping from slide
  seven to slide two still animates backwards. And a segmented track rather
  than dots, because ten slides is a sequence with a length and the reader
  deserves to see how much is left.

  The slide is a slot and every string is a prop: the kit renders the frame and
  knows nothing about what is being explained.

- **`LocaleSheet`** (`rei-kit/app`) — choosing the interface language from a
  settings row. A sheet rather than a segmented control, because past four
  options a row of pills stops being readable and the list only grows.

  The labels are the caller's and should be **endonyms** — a language is always
  listed in its own language, so someone who cannot read the current interface
  can still find theirs. The kit cannot know them.

- **`InstallSettings`** (`rei-kit/pwa`) — the way back to installing after the
  card has been dismissed. The card snoozes for a week; without this row,
  somebody who tapped "Not now" and changed their mind has nowhere to go. It
  renders nothing where installing is neither possible nor already done, since
  a settings group that says "you cannot install this" is worse than silence.

### Upgrading

Nothing.

## 0.13.0 — 2026-09-10

Two new entry points, for the parts that are not primitives.

The kit was extracted from one phone app and then a second one was built beside
it. What the two ended up sharing was not only buttons: `AuthLayout.vue` was
**thirty-seven lines with no difference at all** between them, `tab-transition.ts`
thirty-four the same, `use-theme-sync.ts` thirty-five, the install card 111
lines differing in a storage key and a colour. None of that is code nobody
could have written — it is code nobody should have written twice and then kept
in step.

### Added

- **`rei-kit/app`** — what a phone app is made of.

  |                              |                                                                                                                                                                                                     |
  | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `AuthShell`                  | Brand, a narrow column, a foot. The language links live in that foot because sign-in is the first screen a new user sees and Settings is behind it                                                  |
  | `createTabTransition(order)` | Which way the screens slide, read off the tab order rather than told. Generic over the tab key, so the app keeps its own union. `force()` covers the navigations that are not a tab change at heart |
  | `useThemeSync(stored)`       | Adopts the account's theme once, as soon as it arrives, and never again — a later refetch must not undo a choice the user just made locally                                                         |

  A separate entry because these assume an app with tabs, an account and a
  sign-in screen. A wide site should not have to know they exist.

- **`rei-kit/pwa`** — installing the app, and updating it.

  |                                 |                                                                                                                                                |
  | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
  | `watchInstallability()`         | Starts listening, from the app's entry file. `beforeinstallprompt` fires once and early, so a listener attached on mount has usually missed it |
  | `useInstall()`                  | The three-way platform state: Chromium hands over an event, iOS Safari has no API and needs the Share menu, everything else can only be told   |
  | `useSnooze(key, days)`          | A nudge that stops asking after it is dismissed. Both apps had this inside their install card, and a notification nudge wants the same thing   |
  | `InstallPrompt`, `UpdatePrompt` | The two cards, with every string as a prop                                                                                                     |

  `watchInstallability` is a function rather than module-scope side effects, so
  the package can be imported on a server — the phone apps ran it at module
  scope, which is the bug 0.2.2 spent a release on.

  **The service worker stays the app's.** `virtual:pwa-register/vue` is a
  build-time module and a library cannot import one, so `UpdatePrompt` takes
  `open` and emits `update`. That split is honest anyway: whether an update is
  waiting is the app's business, what the card looks like is the kit's.

### Upgrading

Nothing. Both are new entries; the main barrel is unchanged.

## 0.12.1 — 2026-09-10

### Changed

- **`BaseCard` has no wrapper when it has no head and no foot.** The padding
  lands on the card itself and the card _is_ the element.

  This matters more than a saved node. Most cards in the apps lay their
  contents out — `flex items-center gap-4`, `flex flex-col gap-3` — and with a
  wrapper in the way those classes reach the border and not the content, so the
  app has to add back a div of its own. A component that makes you write the
  div it exists to remove is one you skip, which is what all three apps did.

  Found immediately after 0.12.0 by trying to adopt it.

### Upgrading

Nothing, unless you were styling `> div` inside a plain card.

## 0.12.0 — 2026-09-10

The button audit, applied to the rest of the kit. Counting usage across the
three apps found three components that shipped in 0.4.0 and were then used by
**nobody** — and in two of them the reason was the same defect the button kept
having.

### Added

- **`BaseCard` takes a `padding`** — `none`, `sm`, `md`, `lg`.

  It shipped with `px-5 py-4` baked in, and across three apps and **thirty-five
  hand-written card surfaces** it was reached for zero times. Those surfaces
  used `p-3` six times, `p-4` six times, `p-5` five times and `p-1` four times,
  and not once the pair the component insisted on. A card that fixes its
  padding cannot be used, which is `PageContainer`'s width in 0.4.1 and
  `size="sm"`'s height in 0.5.2, a third time.

  `none` is for the card that holds a list: the rows own the padding and the
  dividers have to reach the border. The head and the foot follow the body, so
  a card cannot be tight around its contents and loose around its title.

- **`ProgressBar` takes a `size`** — `sm`, `md`, `lg`. Same story, one axis
  over: it shipped at `h-1.5` and both bars anybody wanted were `h-1`.

### Noted

- **`PageContainer` still has no users**, and that one is not a defect.
  `shell/web.css` ships `.shell`, which is the same measure as a class, and the
  class is what the wide app reaches for — a `<header>` whose bar spans the
  window while its contents line up with the text cannot be a component
  wrapper. Both read `--measure-page`, so they cannot disagree. The component
  stays for the case where the container _is_ the element.

### Upgrading

Nothing, but the default padding changed from `px-5 py-4` to
`p-4`. Nothing was using it, which is the point.

## 0.11.3 — 2026-09-10

### Added

- **A row can be the selected one.** `variant="row"` with `pressed` fills
  rather than recolours: a list says _this one_ with a fill, and painting the
  row in the primary colour instead makes one line of a list shout. Two of the
  consumers had written `.tree-row-on { @apply bg-muted }` for exactly this.

  With it, a chip's `.chip-on` / `.chip-off` pair also disappears —
  `chip-off` was `border-hair bg-surface text-ink hover:bg-muted`, which is
  `secondary`, and `chip-on` was `border-primary bg-primary text-white`, which
  is `secondary` pressed. The whole `:class="on ? 'chip-on' : 'chip-off'"`
  becomes `:pressed="on"`, and the button gains the `aria-pressed` it never had.

### Upgrading

Nothing.

## 0.11.2 — 2026-09-10

### Changed

- **`quiet` fills on hover whether it holds a glyph or a word.** 0.11.0 filled
  only icon buttons, on the theory that a square hit area has bounds the reader
  cannot see while a line of text has its own. Reading the third app's editor
  said otherwise: its toolbar buttons carry text and fill exactly the same way.

  The shape is _a control in a strip_, not _a control with a glyph in it_. A
  text action that should have no surface at all is `link`, which is what it is
  for.

  `ghost` and `quiet` now differ only in the ink they start at — full strength
  against soft — which is the difference between a control waiting to be used
  and one that is merely available.

### Upgrading

Nothing, unless you were relying on a quiet _text_ button
staying flat on hover — use `link` for that.

## 0.11.1 — 2026-09-10

### Added

- **`variant="destructive"`** — quiet until you reach for it, and then plainly
  destructive: a delete at the end of a row, a "remove this note", an archive.

  Not `danger`, which is filled and shouts before it is needed — a red button
  at the end of every row makes the list look like a warning. And not `quiet`
  with a `hover:text-negative` class beside it, which is how all three apps
  were doing it, **fifteen times**: that class and the variant's own
  `hover:text-ink` set the same property at the same specificity, so which one
  wins depends on the order they happen to land in the stylesheet. Every one of
  those was a coin toss.

  As an icon it tints its own fill rather than borrowing the neutral one: a red
  glyph on a grey wash reads as two different states at once.

### Upgrading

Nothing.

## 0.11.0 — 2026-09-10

The admission rule is rewritten, and this release is what it produces.

**A part belongs in the kit if it is a piece of user interface at all.** No
waiting for a second consumer, no counting of call sites. An app that needs
something the kit does not have is a gap in the kit, and the kit is what
changes. The old rule — _two apps must need it_ — is gone from the README,
`AGENTS.md` and the consumers' notes, because it produced a kit that arrived
after the apps that needed it and a set of parts nobody reached for.

Reading the 117 hand-painted `variant="unstyled"` buttons across the three apps
as a specification rather than as app code, three answers fell out.

### Added

- **`variant="row"`** — a line in a list that is also a control: a settings
  row, a node in a tree, a heading that opens something. Full width, aligned to
  the start, and a hover that fills the whole line rather than a box inside it.

  All three apps had written this by hand — `.tree-row`, `.row`,
  `.header-action` — because a button that centres its content cannot be a row,
  and the alignment was the only thing that had to change.

  It is sized by padding rather than by a height, because a settings line holds
  one line of text and a tree node can hold two, and a fixed height turns the
  second into an overflow. And it does not press: scaling a full-width line
  looks like the list itself flinched, which is why none of the hand-written
  ones did.

### Changed

- **A quiet _icon_ button fills on hover; a quiet _text_ action still does
  not.** Not a special case: a square hit area has bounds the reader cannot see
  until something shows them, and a line of text has its own. Every icon button
  in all three apps was hand-written with exactly this fill — `.icon-button`,
  `.stepper`, and four more — and every text action without it. `quiet` was
  unusable for the commonest control in the kit's own consumers.

### Noted

- **The chip was already expressible and nobody had noticed.** `.chip-off` —
  `border-hair bg-surface text-ink hover:bg-muted` on a
  `rounded-full px-3 py-1.5 text-xs` box — is `variant="secondary"` with `pill`
  and `size="xs"`, exactly. Seven of them were hand-written. A part that exists
  and is not found is not much better than one that does not exist, which is
  what the showcase is for.

### Upgrading

Nothing.

## 0.10.1 — 2026-09-10

### Changed

- **`BaseInput`'s model accepts a number.** It was `string | undefined`, so
  `type="number"` forced the caller to keep a string ref and convert on both
  sides of it — and a component you have to wrap in order to use is one you
  write yourself instead, which is what the first numeric field that reached
  for it went back to doing. The same widening `BaseSelect` took in 0.5.3, for
  the same reason.

  A type parameter widened: nothing that compiles today stops compiling.

### Upgrading

Nothing. The type only widened.

## 0.10.0 — 2026-09-10

### Added

- **`variant="unstyled"` on `BaseInput`, `BaseTextarea` and `BaseSelect`** —
  the wiring without the surface, the same way `BaseButton` has it.

  The label, the generated id, `aria-describedby` and the error are what a
  field _is_. The border, the height and the radius are what it looks like. A
  search box inside a bordered row, a url field in an editor popover, a number
  in a compact panel: those places were hand-writing the whole field to escape
  the appearance, and losing the wiring along with it.

  This is the second of the two completeness tests the kit writes down for a
  primitive — _can the app take the behaviour without the appearance?_ — and
  the form controls were failing it while the button had already been fixed.

### Upgrading

Nothing. `default` is what you have.

## 0.9.1 — 2026-09-10

### Fixed

- **`size="sm"` would have caused iOS to zoom every text field it touched.**
  It applied `text-sm` — 14px — and mobile Safari zooms the viewport when it
  focuses a text input under 16px, and does not zoom back. Both phone
  consumers had written `input, select, textarea { font-size: 16px }` into
  their base layer to prevent exactly this, and a utility class from the kit
  overrides a base-layer rule, so adopting `sm` would have reintroduced the bug
  in every app at once.

  `BaseInput` and `BaseTextarea` now keep 16px at every size. `size` reaches
  the label and the spacing through `FormField` and leaves the typing target
  alone. `BaseSelect` still shrinks: a select opens a native picker rather than
  a caret and does not trigger the zoom.

  Found by trying to replace a date field, not by reading the component.

### Added

- **`BaseInput` accepts every type a text field can be** — `search`, `tel`,
  `url`, `date`, `time` and `datetime-local` join the four it had. The missing
  ones were the ones being hand-written: `date` and `search` three times each
  and `url` twice, in files that already imported this component.

### Upgrading

Nothing.

## 0.9.0 — 2026-09-10

**Breaking, and it is one line.** See _Migrating_ below.

### Changed

- **`tokens.css` no longer carries the phone shell.** It had been shipping
  `shell-frame` (a 430px column at viewport height), `page-slide`, `page-auth`
  and the iOS sheet curve to every consumer — including a wide course site
  that used none of them and downloaded all of them in order to ignore them.

  Tokens are what every app needs. A shell is a decision about what shape the
  app is, and putting the two in one file meant an app could not take the
  first without the second. It also made the kit read as a phone-app kit,
  which is why the wide consumer had no counterpart to reach for.

### Added

- **`rei-kit/shell/mobile.css`** — everything that left `tokens.css`, unchanged.
- **`rei-kit/shell/web.css`** — the counterpart. `.shell`, the page's column as
  a class, for the elements where `PageContainer` is awkward: a `<header>`
  whose bar spans the window while its contents line up with the text, a
  `<footer>`, a hero that paints edge to edge. And a short fade between pages —
  leaving takes half as long as arriving, because the old page is not worth
  watching.

  Extracted from the kit's first wide consumer rather than invented. Both
  shells read `--measure-page` and neither declares a colour.

- **`stylesheets.spec.ts`**, which asserts what each sheet may contain. Nothing
  caught the original mistake because a stylesheet has no types and an unused
  class breaks nothing.

### Migrating

Add one line next to the tokens:

```css
@import 'rei-kit/tokens.css';
@import 'rei-kit/shell/mobile.css'; /* a phone-shaped app */
@import 'rei-kit/shell/web.css'; /* a site */
```

Leaving it out is not silent: the shell disappears on the first screen. It was
tempting to keep `tokens.css` importing both for compatibility, and that was
refused — the split would then exist only in the documentation, and the wide
app would go on downloading a phone.

### Upgrading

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

## 0.8.0 — 2026-09-10

### Added

- **`useToast` and `ToastHost`.** The word "toast" appeared **zero times**
  across all three consuming apps — not because they had decided against it,
  but because there was nothing to reach for. Every save, delete and export
  finished in silence, and the only way to know something had worked was that
  nothing had visibly broken.

  `useToast()` gives `info`, `success`, `warning`, `danger`, `dismiss`,
  `dismissAll`, `pause` and `resume`. `ToastHost` goes once at the app root and
  takes `closeLabel`, because the dismiss button is an X and an X has no name.

  The decisions worth knowing:

  - **No text in the kit.** Callers pass the message. A component that called a
    translator would force one on the app.
  - **`aria-live="polite"`, not assertive.** A toast reports something that has
    already happened; interrupting a screen reader mid-sentence to say "saved"
    is ruder than waiting. A failure the reader must act on belongs in a
    `BaseAlert` beside the thing that failed, and this is deliberately not for
    form errors — a field that was rejected says so beside itself, where the
    eye already is and where it stays until fixed.
  - **Three at a time.** A fourth pushes the oldest out rather than growing the
    stack off the screen: an action that produces ten toasts is a loop, and a
    loop must not be able to cover the app it is running in.
  - **The clock stops while it is being read.** Hover or focus pauses, and
    resuming continues from where it stopped rather than starting again.
  - **A failure stays longer** than a confirmation, because it is read more
    slowly and more often twice.
  - **No timer on a server.** Arming one would keep a prerender process alive
    past the last page, which is how a build hangs instead of finishing.

### Changed

- **`BaseSheet`'s close button is a `BaseButton`** (`variant="unstyled"`, so it
  keeps the exact appearance it had). What it gains is a focus ring: it was a
  raw `<button>` with no `focus-visible` rule, so closing a sheet from the
  keyboard was invisible. The kit was breaking its own rule in its own source.

### Upgrading

Add `ToastHost` once at your app root. Everything else is opt-in.

## 0.7.1 — 2026-09-10

### Fixed

- **The button never animated the colour it changes on hover.** It transitioned
  `transform` only, so every variant — all of which shift colour on hover —
  snapped, while the hand-written controls sitting beside them faded.
  `transition-colors` appears **106 times** across the three consuming apps;
  this component was the one interactive surface not following the convention,
  and it was only noticed when a hand-written icon button was replaced by it
  and the hover got worse.

  `unstyled` still imposes no transition: an app painting its own surface
  animates it too.

### Upgrading

Nothing. Hovers get smoother; `unstyled` still imposes no
transition of its own.

## 0.7.0 — 2026-09-10

**The button stops being a look and becomes a primitive.**

The measurement that forced this: across the three apps there were **58 raw
`<button>` elements sitting in 24 files that already imported and used
`BaseButton`**. Not in files that ignore the kit — in files that reach for it
and then give up halfway down. Twenty-three were icon buttons the kit could
already make and nobody had converted; eighteen were toggles it had no way to
express; one was filled with a colour role the kit's own `tokens.css` declares
and the button could not use.

The rule this release corrects is one the kit had written down: _a thing enters
the kit when two apps need it._ That is right for a composed component — a
`PriceCard`, a `TourShell` — whose API you would design wrong from a single
example. It is wrong for a primitive. There is no uncertainty about whether the
fourth app will want a button that can be switched on, and waiting for a second
consumer means every new app begins by copying, which is the thing the kit
exists to prevent. **A primitive set is complete by construction, not by
demand.**

### Added

- **`positive`, `warning` and `accent` variants.** `tokens.css` declares five
  colour roles and this component exposed two of them. A component that cannot
  use a role its own design system declares is not avoiding a guess; it is
  incomplete.

- **`pressed`** — that this button is a switch, and whether it is on. Omit it
  and nothing changes: the button is an action. Pass it and `aria-pressed` is
  written, and the variants with an "off" look take a filled one when on.

  Eighteen of these were hand-written across the apps — picker cells, filter
  chips, mode selectors — and almost none said `aria-pressed`. A screen reader
  met a row of identical buttons with no way to know which was chosen.

- **`variant="unstyled"`** — everything this component is, except the paint.
  No surface, no size, no radius, no layout; the element, the `as` switch, the
  `pressed` bookkeeping, the disabled handling and the focus ring all stay.

  This is the answer to the 58. A picker cell, a chip, a calendar day: the
  surface is the app's and should be. What was being rewritten alongside it
  every time — usually without a focus ring — was not.

### Upgrading

Nothing. All three are additive and every default is what you
already had.

## 0.6.1 — 2026-09-09

### Added

- **`variant="quiet"`** — the control that is present without asking for
  attention: a dismiss beside an install prompt, a chevron beside a month, a
  delete at the end of a row.

  `ghost` had been the only candidate and is not this. Ghost keeps
  full-strength ink and answers a hover with a fill, which is a control waiting
  to be used. Quiet starts soft and answers a hover by getting darker; no
  surface appears at all.

  The exact pair `text-ink-soft hover:text-ink` was hand-written **47 times**
  across the three apps. That is what a missing variant looks like from the
  outside, and it was found by trying to convert the first prompt rather than
  by reading the component.

Deliberately **not** added: a `positive` fill. Hibi's install button is green,
but it is the only one, in one app — the rule is two, and a kit that grows on
one call site grows on a guess.

### Upgrading

Nothing.

## 0.6.0 — 2026-09-09

0.5.0 claimed to be about the 136 hand-written `<button>` elements across the
three apps. It shipped `icon`, `lg` and `block`, and then **not one of those
136 was converted** — the release note quietly changed the subject to selects
and checkboxes. Classifying them afterwards showed why, and showed that the
number itself was doing no work:

|                                                                  |     |
| ---------------------------------------------------------------- | --- |
| Carry a selected state — scale pickers, day cells, tab-like rows | 40  |
| Square icon buttons                                              | ~29 |
| Text actions with no surface                                     | ~10 |
| Pill actions inside a prompt                                     | 8   |
| Full-width interactive rows                                      | 5   |
| Bespoke surfaces                                                 | ~43 |

Roughly two thirds are app code and always were. Of the third that is not, the
kit could express only the icon buttons — the other two shapes it had no way
to make at all, which is the actual reason those files were hand-written.

### Added

- **`variant="link"`** — a real action that reads as text. "Clear this note",
  "remove", "change category". It has no surface, so it also has no height and
  no padding: giving it either makes it a ghost button, which is a different
  thing and was already here. `ghost` had been the only candidate and it has a
  hover fill and a radius, so it reads as a button that happens to be empty.

- **`pill`** — fully rounded rather than card-cornered. Every install prompt,
  update prompt and nudge in the two phone apps used the same pair: a filled
  pill to act and a quiet one to dismiss. Eight buttons, four files, two apps,
  and none of them could use this component because it knew one radius.

- **`size="xs"`** — the action inside a prompt or a nudge rather than on a
  page. It is what those eight were.

Additive throughout.

### Upgrading

Nothing.

## 0.5.3 — 2026-09-09

### Changed

- **`BaseSelect` is generic over its value** (`T extends string | number`).

  It was typed to `string`, and the first two selects anyone tried to replace
  with it held a day of the month — a number. Adopting it would have meant a
  computed getter converting out and a setter converting back, at every call
  site, forever. A component you have to wrap in order to use is a component
  you write yourself instead, which is exactly what those apps had done.

  Widening a type parameter, so nothing that compiles today stops compiling.

### Upgrading

Nothing. The type only widened.

## 0.5.2 — 2026-09-09

### Fixed

- **`size="sm"` was shorter than every control it was meant to replace.** It
  shipped as `h-9` (36px), and of the five hand-written selects across the
  three apps none was under 40px and two were exactly 44. Adopting it would
  have shrunk all five and put every one of them under the 44px touch target.

  The scale is typographic rather than dimensional now: `sm` and `md` are both
  `h-11`, and what changes is the type size and how loudly the label asks to be
  read. A select that filters a list is pressed with the same thumb as one that
  answers a form.

  Caught by trying to adopt 0.5.1 rather than by reading it, which is the
  argument for adopting in the same session as releasing.

### Upgrading

Nothing, unless you already adopted `size="sm"` from 0.5.1 and
wanted the shorter control — you now get a taller one. Nothing else moves.

## 0.5.1 — 2026-09-09

### Added

- **A size scale on the form layer** — `size: 'sm' | 'md'` on `FormField`,
  `BaseInput`, `BaseSelect`, `BaseTextarea` and `BaseCheckbox`.

  0.5.0 shipped the form components at one size, and then not one hand-written
  control in the three consuming apps could be replaced by them. Every
  hand-rolled `<select>` in all three — five of them — was small and set in
  `text-sm`; the kit only had the large one. Of the five hand-written
  checkboxes, four were the quiet aside under a form ("remember me", "show the
  ones I have learned") at `gap-2` in `text-ink-soft`, and one was a setting at
  `gap-3` in ink.

  This is 0.4.1's `PageContainer` mistake one axis over: a component that bakes
  in one measure cannot be reached for by an app that chose a different one on
  purpose, and the app keeps its hand-written copy. A size is a role like a
  colour and a width are.

### Fixed

- **The form controls now state their own type size.** They never had one, so
  they inherited it: Hibi and Kakei force `font-size: 16px` on form elements to
  stop iOS zooming on focus, Kakehashi does not, and the same `BaseInput`
  therefore rendered at two different sizes depending on which app it was in. A
  design system component whose type scale depends on the host page is not one.
  `md` is `text-base`, which is what the two apps forcing 16px were already
  getting, so nothing moves in them.

### Upgrading

Nothing. `md` is the default and is what you have.

## 0.5.0 — 2026-09-09

The kit had one button that could only ever be a `<button>`, and one form
control. Across the three consuming apps that came to **136 hand-written
`<button>` elements**, five `<select>`s, six `<textarea>`s and seven
checkboxes — every one of them a place where the focus ring, the disabled
state and the error wiring had to be remembered rather than inherited. A kit
whose most-used component cannot cover its most common case is arguing against
itself.

### Added

- **`BaseButton` can be an anchor or a `RouterLink`** — `as`, with `href` or
  `to`. A button and a link are the same shape and a different element, and
  the apps were resolving that by nesting them: `<RouterLink><BaseButton>` is
  an `<a>` around a `<button>`, which is invalid HTML, two stops in the tab
  order and two controls announced for one thing on the screen. `router-link`
  is resolved by name rather than imported, so `vue-router` stays the optional
  peer it is.

  A disabled link has its `href` removed outright rather than kept beside an
  `aria-disabled`. An anchor without one is not focusable and not activatable,
  which is the whole of what disabled means for a link.

- **`BaseButton` grows `size="lg"`, `icon` and `block`.** A 44px button is
  right under a thumb and undersized under a headline, so a wide page's call to
  action had been hand-written. `icon` is square — an icon button cannot take
  horizontal padding and stay square, so it has its own scale. Pass
  `aria-label` with it; nothing in the component can check that you did, which
  is why the prop's documentation says so twice.

- **`FormField`** — the label, the hint, the error and the wiring between them.
  This was _inside_ `BaseInput`, which is why the kit had one form control
  instead of five. The hard part of a field is not the `<input>`: it is
  generating an id, pointing the label at it, deciding whether the description
  is the hint or the error, and telling assistive tech which one to read. That
  part is identical for a select, a textarea and an input, and every app that
  needed one of the other two wrote all of it again.

- **`BaseSelect`, `BaseTextarea`, `BaseCheckbox`, `BaseRadioGroup`.**
  `BaseSelect` stays a native `<select>` — a custom listbox has to reimplement
  typeahead, the keyboard and the way a phone lifts options into its own
  picker, and it gets one of them wrong; what is worth replacing is the chrome.

  `BaseCheckbox` is deliberately _not_ built on `FormField`: that component
  stacks a label above its control, and a checkbox is read as one sentence with
  a mark in front of it. The whole row is the label, so the words are part of
  the hit target.

  It is `BaseRadioGroup` rather than `BaseRadio` because one radio is not a
  control — it is half of a choice that cannot be unmade, and every real use is
  a group. It renders `fieldset` and `legend`: a label points at one element,
  and the thing being named is the question, not any single answer.

### Changed

- `BaseInput` is built on `FormField`. Its props, its behaviour and its markup
  are unchanged; the wiring simply lives somewhere it can be shared.

Additive throughout: no existing export changed name, props or behaviour.

### Upgrading

Nothing. Every addition is additive, and `BaseInput` — now
built on `FormField` — has the same props, behaviour and markup it had.

## 0.4.4 — 2026-09-06

### Added

- **`BaseButton` gains a `secondary` variant** — bordered, on the surface
  colour. There were three variants and none of them was "a real action that
  is not the one being urged", so `ghost` had been standing in for it. Ghost
  has no border and no fill, which is right for a control that should recede
  until it is wanted and wrong for one half of a choice: "Save draft" beside
  "Publish" read as a caption rather than a button, in every consumer that
  tried it.

### Upgrading

Nothing. Existing variants are untouched.

## 0.4.3 — 2026-09-06

### Fixed

- **Optional props refused an explicit `undefined`.** The kit compiles with
  `exactOptionalPropertyTypes`, and under that flag `note?: string` means the
  prop may be _absent_ — not that it may be `undefined`. So a consumer with the
  same flag on could not forward its own optional value: passing
  `:note="note"` where `note` is `string | undefined` failed to type-check
  against a component built to receive exactly that.

  Every optional prop now reads `?: T | undefined`. Thirty-five of them across
  sixteen components. Widening what a prop accepts, so nothing that compiles
  today stops compiling — but a strict consumer can now bind a value it might
  not have, which is the ordinary case and was the blocked one.

### Upgrading

Nothing. This only widens what a prop accepts.

## 0.4.2 — 2026-09-06

### Added

- **`PriceCard` takes a `bullet` slot.** A pricing table often uses the list
  marker to say something the tone cannot — on the tier you already have, the
  features are things you hold rather than things you would get — and the first
  consumer had drawn exactly that distinction in green. Adopting the component
  would have meant giving it up, which is the same reason `PageContainer`'s
  width became a token in 0.4.1: a part is not reusable if reaching for it
  costs a design decision somebody made on purpose.

### Upgrading

Nothing. Without the slot the marker is what it was.

## 0.4.1 — 2026-09-06

### Fixed

- **`PageContainer` insisted on its own width.** It shipped with `75rem` baked
  in, and the first app that wanted it had deliberately measured its page at
  1120px — so the component written to remove that app's hand-rolled container
  could not replace it. Same mistake as a hex inside a component, one axis
  over. The measures are now tokens (`--measure-page`, `--measure-reading`),
  overridden in the consuming app's `@theme` like every colour role.

### Upgrading

Nothing, unless you want a different measure:

```css
@theme {
  --measure-page: 1120px;
}
```

## 0.4.0 — 2026-09-06

The kit was extracted from a phone app and had never grown the parts a desktop
app needs. The gap was measurable: its newest consumer used **12** of its
symbols and hand-wrote **737** class attributes, while the two apps it came
from used ~32 each. Two causes, and this release addresses both.

### Added

- **`PageContainer`** — one measure, centred, with the page's gutters. `wide`
  for a page, `reading` for a column of prose at ~68 characters. Every consumer
  was writing `max-w-[…] mx-auto px-6` into each layout instead, which is
  eleven chances for one page to be forty pixels narrower than the rest.
- **`BaseCard`** — a bordered surface with optional head and foot slots.
  `interactive` opts into the lift and press, because a card holding a form
  should not move under the pointer.
- **`BaseAlert`** — info / success / warning / danger, by role and never by colour.
  `assertive` decides whether a screen reader interrupts: invisible on screen,
  rude in a screen reader, so it is a prop rather than a guess.
- **`BaseBadge`** — a small standing label. Deliberately never a control; the
  moment one needs a click it is a chip, which is a different component.
- **`ProgressBar`** — clamped rather than trusted. Progress is always a
  computed number and computed numbers arrive as 101, as -3, and as NaN when
  the denominator is zero, which is the ordinary state of a course nobody has
  started.
- **`ErrorBoundary`** — all three consuming apps had written this. What they
  had in common was the mechanism (catch, report, reset on navigation); what
  differed was the icon and the sentence, which should differ. So the fallback
  is a slot and the kit stays out of the wording.
- **`useMediaQuery`** — starts `false` and resolves on mount, so a prerendered
  page is not built for a screen the server does not have.

- **A showcase.** `pnpm showcase` runs it, `pnpm showcase:build` builds it.
  This is the other half of the diagnosis: there was no way to see what the kit
  contained short of reading `public-api.spec.ts`, and a component nobody can
  see is a component nobody uses. It wires the kit exactly the way the README
  tells a consumer to, so a broken install shows up there before it ships.

### Fixed

- **`VERSION` was the string `'0.0.0'`, always.** It was a literal in the
  source and nothing ever rewrote it, so every consumer that imported it was
  told the kit was at 0.0.0 whatever it actually was. It is now replaced at
  build time from `package.json`. A public symbol that reports something false
  is worse than a missing one — nobody re-checks a value that looks like it
  works.

Additive throughout: no existing export changed name, props or behaviour.

### Upgrading

Nothing. Every addition is additive, and no existing export
changed name, props or behaviour.

If you have a hand-rolled error boundary, this is the one to delete — keep your
icon and your sentence in the `fallback` slot and let the kit do the catching.

## 0.3.1 — 2026-09-05

### Fixed

- **Supabase errors reached the screen as "Something went wrong."** The mapper
  registered by `rei-kit/supabase` gated on `error instanceof PostgrestError`,
  and supabase-js does not return an instance: the error in `{ data, error }`
  is a plain object, and a project holding two copies of
  `@supabase/postgrest-js` gets two classes and an `instanceof` that is false
  against a genuine error either way. So the mapper declined every error it
  existed for and each one fell into the generic branch. A message reading
  `permission denied for table enrollments`, naming the table and the missing
  grant, was replaced with a sentence that says nothing — the app showed one
  thing, the console showed a 403, and the two could not be connected. The
  mapper now recognises a PostgREST failure by its shape as well as its class.

### Added

- **`denied` joins `AppErrorKind`,** for 42501 (insufficient privilege) and
  PGRST301/302 (missing or expired token). These are not faults: the request
  was understood, well formed and refused, and a screen that reports a failure
  sends the reader to support over something they can fix by signing in again.

  Additive at runtime. A consumer with an exhaustive `switch` over
  `AppErrorKind` and no `default` will need a branch; every other consumer is
  unaffected.

## 0.3.0 — 2026-09-05

### Added

- **`PriceCard`** — a pricing tier with every string handed in: name, price,
  cadence, features, the call to action and whether it is the featured one.
  Nothing about money, currency or plan names lives in the kit.

### Upgrading

Nothing.

## 0.2.4 — 2026-09-04

### Fixed

- **`SkeletonList` treated `rowHeight` as a class name** while every call site
  passed a CSS length, so a loading state rendered at zero height and appeared
  not to render at all. It now accepts either.

## 0.2.3 — 2026-09-04

### Fixed

- **`applyTheme` no longer requires `matchMedia` to exist.** It guarded on
  `document` and then reached for `window.matchMedia`, and having one does not
  imply having the other: jsdom supplies a document and no `matchMedia`, so a
  consuming app's component test that mounted anything calling `useTheme` threw
  `window.matchMedia is not a function`. Some embedded webviews behave the same
  way. Where there is nothing to ask, an unresolvable `system` now resolves to
  light instead of raising; an explicit `light` or `dark` never needed to ask at
  all and now says so. The `prefers-color-scheme` listener is registered under
  the same check.

No public symbol changed, so this is a patch.

## 0.2.2 — 2026-09-03

### Fixed

- **The kit can be imported on a server.** `use-today` armed its midnight timer
  and added a `visibilitychange` listener at module scope, and `index.ts`
  re-exports it, so a single `import { BaseButton } from 'rei-kit'` threw
  `document is not defined` before any component rendered. The wiring now
  happens on the first `useToday()`, which also means an app that never asks for
  today never arms a timer.
- `useVisualViewport` read `window.visualViewport` during `setup`, so `BaseSheet`
  — its only caller — could not be server-rendered. Without a window it now
  returns the same `null` it already returned where the API is missing.
- `applyTheme` is a no-op without a document, and the `prefers-color-scheme`
  listener is only attached in a browser. A prerender leaves `.dark` off; the app
  settles the theme before hydration.
- The i18n runtime no longer writes `document.documentElement.lang` or detects a
  system locale where there is no browser to detect one. **The test is
  `document`, not `navigator`:** Node has had a global `navigator` since v21, so
  the obvious check would have passed on a server and baked the build machine's
  language into every prerendered page.

No public symbol was added, removed or renamed, and no prop changed. Every
consuming app can take this without reading anything.

### Added

- `src/__tests__/ssr.spec.ts`, which renders the components in the **node**
  environment. jsdom cannot prove this: it supplies the very `document` a server
  lacks, so the suite passed all four of the bugs above.

### Upgrading

Nothing.

## 0.2.1 — 2026-09-01

### Fixed

- **`vue-router` is external again.** It was inlined into the bundle, so an app
  got a second copy. A second copy of a library that works through
  provide/inject is not a spare copy -- its injection key differs, so `TabBar`
  injected a router the app had never provided and threw during `setup`. Any app
  on 0.2.0 that renders `TabBar` or `LocaleLinks` should upgrade.

### Changed

- Externals are derived from `peerDependencies` instead of a hand-kept list, and
  `build-only` now verifies the built bundle imports every peer it uses. Since
  `prepublishOnly` runs that build, a bundle that inlines a peer can no longer be
  published.
- Workflows moved off the deprecated Node 20 actions.

## 0.2.0 — 2026-08-31

### Added

- `TabBar` -- a floating bottom navigation bar, generic over the tab key.
- `GoogleButton`.
- A consumer workflow that packs the real tarball, installs it into a consuming
  app and runs that app's checks, so a change here fails before it ships.

### Changed

- Publishing moved to npm Trusted Publishing (OIDC, with provenance). No token
  is stored anywhere.

## 0.1.0 — 2026-08-30

First release of the library as it exists now: 15 components, 6 composables, 8
pure utilities, a generic i18n runtime, an optional `rei-kit/supabase` entry and
the token stylesheet.

The package name carries earlier `0.0.x` history from an abandoned React and
Storybook experiment. Nothing from it survives; the library was restarted as a
Vue 3 library and shares no code with those versions.

### Upgrading

Three CSS lines and a `@source`. See the README — leaving any
of them out fails quietly, and the components come out unstyled.

