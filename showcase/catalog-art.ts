/**
 * Catalog card art: one tiny SVG symbol per category, plus a few bespoke ones
 * for flagship parts. Drawn once as a sprite and referenced with `<use>`, so a
 * card costs two nodes. Colours are theme tokens (inherited into the `<use>`
 * tree), so palettes, dark mode and materials restyle every drawing.
 */
const P = 'fill:var(--color-primary)'
const A = 'fill:var(--color-accent, var(--color-primary))'
const S = 'fill:var(--color-surface);stroke:var(--color-hair);stroke-width:1'
const I = 'fill:var(--color-ink)'
const H = 'fill:var(--color-hair)'
const SOFT = 'fill:color-mix(in oklab, var(--color-primary) 18%, transparent)'
const LINE =
  'fill:none;stroke:var(--color-primary);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round'
const LINE2 =
  'fill:none;stroke:var(--color-accent, var(--color-primary));stroke-width:2;stroke-linecap:round;opacity:.7'

const r = (x: number, y: number, w: number, h: number, s: string, rx = 4) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="${s}"/>`
const c = (x: number, y: number, rr: number, s: string) =>
  `<circle cx="${x}" cy="${y}" r="${rr}" style="${s}"/>`
const p = (d: string, s: string) => `<path d="${d}" style="${s}"/>`

const ART: Record<string, string> = {
  Actions:
    r(30, 32, 64, 26, P, 13) +
    r(42, 43, 40, 4, 'fill:var(--color-on-primary)', 2) +
    r(102, 32, 30, 26, S, 13) +
    c(117, 45, 4, I),
  'Text inputs':
    r(24, 22, 112, 22, S, 6) +
    r(32, 31, 40, 4, H, 2) +
    r(74, 28, 2, 10, P, 1) +
    r(24, 52, 112, 22, S, 6) +
    c(36, 63, 3, I) +
    c(46, 63, 3, I) +
    c(56, 63, 3, I) +
    c(66, 63, 3, I),
  'Choice controls':
    r(26, 22, 16, 16, P, 4) +
    p('M30 30l3 3 6-6', 'fill:none;stroke:var(--color-on-primary);stroke-width:2') +
    r(50, 27, 44, 6, H, 3) +
    r(104, 20, 32, 20, P, 10) +
    c(126, 30, 7, 'fill:var(--color-on-primary)') +
    r(26, 60, 110, 4, H, 2) +
    r(26, 60, 62, 4, P, 2) +
    c(88, 62, 8, S),
  Selection:
    r(30, 14, 100, 20, S, 6) +
    p('M114 22l4 4 4-4', LINE) +
    r(30, 38, 100, 42, S, 6) +
    r(34, 43, 92, 10, SOFT, 4) +
    r(40, 46, 40, 4, P, 2) +
    r(40, 59, 52, 4, H, 2) +
    r(40, 70, 34, 4, H, 2),
  'Dates and times':
    r(36, 12, 88, 70, S, 8) +
    r(36, 12, 88, 14, P, 8) +
    r(36, 20, 88, 6, P, 0) +
    [0, 1, 2, 3, 4, 5]
      .map((i) =>
        [0, 1, 2].map((j) => c(50 + i * 12, 38 + j * 13, 3.5, i === 3 && j === 1 ? A : H)).join(''),
      )
      .join('') +
    c(86, 51, 7, SOFT),
  'Status and display':
    c(44, 45, 16, SOFT) +
    c(44, 40, 6, P) +
    p('M33 56a11 9 0 0 1 22 0', P) +
    r(70, 28, 30, 12, P, 6) +
    r(104, 28, 26, 12, SOFT, 6) +
    r(70, 50, 60, 4, I, 2) +
    r(70, 60, 40, 4, H, 2),
  'Layout and surfaces':
    r(22, 14, 54, 62, S, 8) +
    r(84, 14, 54, 28, S, 8) +
    r(84, 48, 54, 28, SOFT, 8) +
    r(30, 22, 30, 4, I, 2) +
    r(30, 32, 38, 4, H, 2),
  'Data and charts':
    r(30, 52, 14, 24, SOFT, 3) +
    r(50, 36, 14, 40, P, 3) +
    r(70, 44, 14, 32, SOFT, 3) +
    r(90, 22, 14, 54, A, 3) +
    r(110, 40, 14, 36, SOFT, 3) +
    r(26, 78, 102, 1.5, H, 0),
  Feedback:
    r(30, 26, 100, 38, S, 8) +
    c(48, 45, 8, P) +
    p('M44 45l3 3 5-6', 'fill:none;stroke:var(--color-on-primary);stroke-width:2') +
    r(64, 38, 50, 4, I, 2) +
    r(64, 48, 36, 4, H, 2) +
    r(30, 60, 70, 4, P, 2),
  Navigation:
    r(20, 18, 120, 18, S, 9) +
    r(24, 21, 34, 12, P, 6) +
    r(66, 25, 24, 4, H, 2) +
    r(98, 25, 24, 4, H, 2) +
    c(40, 60, 3, H) +
    p('M54 60h18', LINE2) +
    c(80, 60, 5, P) +
    p('M88 60h18', LINE2) +
    c(118, 60, 3, H),
  Overlays:
    r(16, 12, 128, 66, 'fill:color-mix(in oklab, var(--color-ink) 12%, transparent)', 8) +
    r(40, 22, 80, 48, S, 8) +
    r(48, 30, 40, 4, I, 2) +
    r(48, 40, 56, 4, H, 2) +
    r(88, 54, 24, 10, P, 5),
  'Disclosure and tables':
    r(28, 14, 104, 18, S, 5) +
    p('M118 21l4 4 4-4', LINE) +
    r(28, 36, 104, 40, S, 5) +
    r(36, 44, 50, 4, I, 2) +
    r(36, 54, 80, 4, H, 2) +
    r(36, 64, 66, 4, H, 2),
  'Desk and editing':
    r(22, 14, 116, 16, S, 5) +
    [0, 1, 2, 3].map((i) => r(28 + i * 14, 18, 8, 8, i === 1 ? P : H, 2)).join('') +
    r(30, 40, 4, 4, P, 1) +
    r(38, 40, 40, 4, I, 2) +
    r(42, 52, 4, 4, H, 1) +
    r(50, 52, 50, 4, H, 2) +
    r(42, 64, 4, 4, A, 1) +
    r(50, 64, 36, 4, H, 2),
  'App shell':
    r(50, 8, 60, 76, S, 10) +
    r(56, 16, 48, 10, SOFT, 4) +
    r(56, 32, 48, 4, H, 2) +
    r(56, 40, 36, 4, H, 2) +
    r(50, 68, 60, 16, P, 0) +
    c(66, 76, 3, 'fill:var(--color-on-primary)') +
    c(80, 76, 3, 'fill:var(--color-on-primary)') +
    c(94, 76, 3, 'fill:var(--color-on-primary)'),
  Motion:
    r(20, 40, 24, 12, SOFT, 6) +
    r(52, 40, 30, 12, 'fill:color-mix(in oklab, var(--color-primary) 45%, transparent)', 6) +
    r(90, 40, 40, 12, P, 6) +
    p('M20 66q30-20 60 0t60 0', LINE2),
  Effects:
    `<defs><radialGradient id="art-glow"><stop offset="0" style="stop-color:var(--color-primary);stop-opacity:.55"/><stop offset="1" style="stop-color:var(--color-primary);stop-opacity:0"/></radialGradient></defs>` +
    r(24, 14, 112, 62, S, 10) +
    c(60, 36, 34, 'fill:url(#art-glow)') +
    r(
      24,
      14,
      112,
      62,
      'fill:none;stroke:var(--color-primary);stroke-width:1.5;stroke-dasharray:30 200',
      10,
    ) +
    r(36, 56, 40, 4, I, 2),
  Chat:
    r(20, 16, 76, 22, S, 11) +
    r(30, 25, 50, 4, H, 2) +
    r(64, 44, 76, 22, P, 11) +
    r(74, 53, 54, 4, 'fill:var(--color-on-primary)', 2) +
    c(32, 76, 2.5, H) +
    c(40, 76, 2.5, H) +
    c(48, 76, 2.5, H),
  Install:
    r(46, 10, 68, 72, S, 12) +
    r(66, 26, 28, 28, P, 8) +
    p(
      'M80 32v14m-6-5l6 6 6-6',
      'fill:none;stroke:var(--color-on-primary);stroke-width:2.5;stroke-linecap:round',
    ) +
    r(60, 62, 40, 4, H, 2),
  More: c(56, 45, 6, H) + c(80, 45, 6, P) + c(104, 45, 6, H),
  // Flagships
  BaseButton:
    r(24, 30, 72, 30, P, 15) +
    r(38, 43, 44, 4, 'fill:var(--color-on-primary)', 2) +
    r(104, 30, 34, 30, S, 15) +
    p(
      'M114 45h14m-5-5l5 5-5 5',
      'fill:none;stroke:var(--color-ink);stroke-width:2;stroke-linecap:round',
    ),
  BaseModal:
    r(10, 6, 140, 78, 'fill:color-mix(in oklab, var(--color-ink) 14%, transparent)', 8) +
    r(36, 16, 88, 58, S, 10) +
    r(44, 26, 46, 5, I, 2) +
    c(114, 28, 4, H) +
    r(44, 37, 70, 4, H, 2) +
    r(44, 45, 58, 4, H, 2) +
    r(70, 58, 22, 10, S, 5) +
    r(96, 58, 22, 10, P, 5),
  DataTable:
    r(18, 12, 124, 68, S, 6) +
    r(18, 12, 124, 14, SOFT, 6) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          r(26, 34 + i * 11, 30, 4, i === 1 ? P : H, 2) +
          r(64, 34 + i * 11, 40, 4, H, 2) +
          r(112, 34 + i * 11, 20, 4, I, 2),
      )
      .join('') +
    r(26, 17, 24, 4, I, 2) +
    r(64, 17, 24, 4, I, 2),
  LineChart:
    p('M20 70L48 50 72 58 98 30 122 38 140 18V78H20Z', SOFT) +
    p('M20 70L48 50 72 58 98 30 122 38 140 18', LINE) +
    c(98, 30, 4, A) +
    r(20, 78, 120, 1.5, H, 0),
  BentoGrid:
    r(18, 10, 70, 44, P, 8) +
    r(94, 10, 48, 20, S, 8) +
    r(94, 34, 48, 46, SOFT, 8) +
    r(18, 60, 32, 20, S, 8) +
    r(56, 60, 32, 20, S, 8),
  Dock:
    r(24, 54, 112, 26, S, 13) +
    r(34, 60, 14, 14, H, 4) +
    r(52, 60, 14, 14, SOFT, 4) +
    r(70, 38, 22, 22, P, 7) +
    r(96, 60, 14, 14, SOFT, 4) +
    r(114, 60, 14, 14, H, 4) +
    c(81, 70, 2, P),
  ChatThread:
    r(18, 10, 62, 18, S, 9) +
    r(80, 34, 62, 18, P, 9) +
    r(18, 58, 80, 18, S, 9) +
    r(28, 66, 40, 3, H, 2) +
    c(110, 67, 2.5, P) +
    c(118, 67, 2.5, P) +
    c(126, 67, 2.5, P),
  PricingCard:
    r(44, 6, 72, 80, S, 10) +
    r(52, 14, 26, 8, SOFT, 4) +
    r(52, 30, 36, 9, I, 2) +
    p('M54 48l3 3 5-5M54 58l3 3 5-5', 'fill:none;stroke:var(--color-primary);stroke-width:2') +
    r(66, 48, 36, 4, H, 2) +
    r(66, 58, 30, 4, H, 2) +
    r(52, 70, 56, 10, P, 5),
}

/* One drawing per component. A family resemblance inside a category (same
   palette of shapes) but each part draws the thing it is. */
const ON = 'fill:var(--color-on-primary)'
const stk = (w = 2, col = 'var(--color-ink)') =>
  `fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round`
const stkOn = stk(2.2, 'var(--color-on-primary)')
const stkP = stk(2.2, 'var(--color-primary)')
const SHADE = 'fill:color-mix(in oklab, var(--color-ink) 14%, transparent)'
const lines = (x: number, y: number, ws: number[], s = H, gap = 9) =>
  ws.map((w, i) => r(x, y + i * gap, w, 4, i === 0 ? I : s, 2)).join('')
const text = (x: number, y: number, size: number, body: string, s = I, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" style="${s};font:700 ${size}px ui-monospace,monospace">${body}</text>`
const ring = (cx: number, cy: number, rr: number, w: number, frac: number, col: string) => {
  const len = 2 * Math.PI * rr
  return (
    `<circle cx="${cx}" cy="${cy}" r="${rr}" style="fill:none;stroke:var(--color-hair);stroke-width:${w}"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${rr}" transform="rotate(-90 ${cx} ${cy})" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-dasharray:${(len * frac).toFixed(1)} ${len.toFixed(1)}"/>`
  )
}
const star = (cx: number, cy: number, R: number, s: string) =>
  p(
    Array.from({ length: 10 }, (_, i) => {
      const a = ((-90 + 36 * i) * Math.PI) / 180
      const d = i % 2 ? R * 0.45 : R
      return `${i ? 'L' : 'M'}${(cx + d * Math.cos(a)).toFixed(1)} ${(cy + d * Math.sin(a)).toFixed(1)}`
    }).join('') + 'Z',
    s,
  )
const cs = (x: number, y: number, rr: number, fill: string) =>
  c(x, y, rr, `${fill};stroke:var(--color-canvas);stroke-width:3`)
const sq = (x: number, y: number, n: number) =>
  r(x, y, 8, 8, n ? `fill:var(--color-primary);fill-opacity:${0.2 + n * 0.2}` : H, 2)
const field = (x: number, y: number, w: number, h = 20) => r(x, y, w, h, S, 6)
const chev = (x: number, y: number, s = stk(2)) => p(`M${x} ${y}l4 4 4-4`, s)
const box = (x: number, y: number, on: boolean) =>
  r(x, y, 12, 12, on ? P : S, 3) + (on ? p(`M${x + 3} ${y + 6}l3 3 4-5`, stkOn) : '')
const radio = (x: number, y: number, on: boolean) => c(x, y, 6, S) + (on ? c(x, y, 3.5, P) : '')

const OWN: Record<string, string> = {
  // Actions
  GoogleButton:
    r(26, 28, 108, 34, S, 17) +
    c(48, 45, 9, 'fill:var(--color-accent, var(--color-primary))') +
    text(48, 50, 12, 'G', 'fill:var(--color-on-primary)') +
    r(66, 42, 50, 5, I, 2),
  CopyButton:
    r(50, 18, 44, 52, S, 7) +
    r(66, 26, 44, 52, SOFT, 7) +
    r(66, 26, 44, 52, 'fill:none;stroke:var(--color-primary);stroke-width:1.5', 7) +
    p('M78 52l8 8 14-16', stkP) +
    r(58, 30, 20, 3, H, 2) +
    r(58, 38, 28, 3, H, 2),
  BaseLink: r(30, 38, 70, 5, I, 2) + r(30, 47, 70, 2, P, 1) + p('M110 44h20m-6-6l6 6-6 6', stkP),
  // Text inputs
  BaseInput:
    r(28, 18, 36, 4, I, 2) +
    field(28, 28, 104, 26) +
    r(38, 38, 34, 5, H, 2) +
    r(76, 36, 2, 10, P, 1) +
    r(28, 62, 60, 3, H, 2),
  PasswordInput:
    field(24, 32, 112, 26) +
    [0, 1, 2, 3, 4].map((i) => c(40 + i * 12, 45, 3.5, I)).join('') +
    p('M106 45q10-10 20 0q-10 10-20 0z', stk(1.8)) +
    c(116, 45, 2.5, I),
  BaseTextarea:
    r(26, 14, 108, 62, S, 8) +
    lines(36, 24, [70, 80, 56], H, 11) +
    p('M122 70l8-8m0 8l0 0M118 72l12-12', stk(1.5, 'var(--color-hair)')),
  FormField:
    r(28, 12, 30, 4, I, 2) +
    field(28, 22, 104, 24) +
    r(38, 31, 36, 5, H, 2) +
    r(28, 52, 70, 3, 'fill:var(--color-ink-soft)', 2) +
    r(28, 22, 104, 24, 'fill:none;stroke:var(--color-primary);stroke-width:1.5', 6) +
    r(28, 62, 50, 3, H, 2),
  ErrorSummary:
    r(24, 14, 112, 62, S, 8) +
    r(24, 14, 5, 62, 'fill:var(--color-negative)', 2) +
    r(38, 24, 56, 5, I, 2) +
    [0, 1, 2]
      .map(
        (i) =>
          c(42, 42 + i * 11, 2.5, 'fill:var(--color-negative)') +
          r(50, 40 + i * 11, 46 - i * 8, 4, P, 2),
      )
      .join(''),
  NumberInput:
    field(30, 28, 100, 34) +
    r(30, 28, 30, 34, SOFT, 6) +
    r(100, 28, 30, 34, SOFT, 6) +
    p('M40 45h10M115 45h10M120 40v10', stk(2.2)) +
    text(80, 52, 15, '12'),
  PinInput: [0, 1, 2, 3]
    .map(
      (i) =>
        r(
          22 + i * 30,
          28,
          24,
          34,
          i < 3 ? S : 'fill:var(--color-surface);stroke:var(--color-primary);stroke-width:2',
          7,
        ) + (i < 3 ? c(34 + i * 30, 45, 3.5, I) : r(33 + i * 30, 38, 2, 14, P, 1)),
    )
    .join(''),
  TagsInput:
    r(20, 24, 120, 42, S, 8) +
    r(28, 32, 30, 14, SOFT, 7) +
    r(62, 32, 36, 14, SOFT, 7) +
    r(102, 32, 30, 14, SOFT, 7) +
    r(28, 50, 40, 10, 'fill:none', 0) +
    r(30, 52, 22, 4, H, 2) +
    r(56, 50, 2, 10, P, 1) +
    r(30, 32, 0, 0, H, 0),
  ColorPicker:
    [P, A, 'fill:var(--color-positive)', 'fill:var(--color-negative)', 'fill:var(--color-warning)']
      .map((f, i) => c(32 + i * 24, 38, 10, f))
      .join('') +
    c(80, 38, 13, 'fill:none;stroke:var(--color-ink);stroke-width:2') +
    r(28, 60, 104, 12, S, 6) +
    r(34, 64, 36, 4, H, 2),
  FileDrop:
    r(
      24,
      12,
      112,
      66,
      'fill:none;stroke:var(--color-primary);stroke-width:2;stroke-dasharray:6 5',
      10,
    ) +
    p('M80 56V32m-9 9l9-9 9 9', stk(2.5, 'var(--color-primary)')) +
    r(62, 62, 36, 4, H, 2),
  // Choice controls
  BaseCheckbox:
    r(46, 28, 34, 34, P, 9) +
    p('M54 45l8 8 14-16', stk(3.5, 'var(--color-on-primary)')) +
    r(92, 41, 28, 5, I, 2) +
    r(92, 50, 20, 3, H, 2),
  BaseCheckboxGroup: [0, 1, 2]
    .map(
      (i) => box(36, 16 + i * 22, i !== 1) + r(58, 20 + i * 22, 50 - i * 6, 5, i !== 1 ? I : H, 2),
    )
    .join(''),
  BaseSwitch:
    r(40, 24, 80, 42, P, 21) +
    c(99, 45, 16, ON) +
    r(52, 43, 24, 4, 'fill:var(--color-on-primary);opacity:.55', 2),
  BaseRadioGroup: [0, 1, 2]
    .map(
      (i) =>
        radio(40, 22 + i * 22, i === 1) + r(56, 20 + i * 22, 56 - i * 8, 5, i === 1 ? I : H, 2),
    )
    .join(''),
  SegmentedControl:
    r(20, 28, 120, 34, S, 17) +
    r(24, 32, 40, 26, P, 13) +
    r(32, 43, 24, 4, ON, 2) +
    r(76, 43, 18, 4, H, 2) +
    r(108, 43, 20, 4, H, 2),
  ToggleGroup:
    r(26, 28, 108, 34, S, 8) +
    r(26, 28, 36, 34, SOFT, 8) +
    r(26, 28, 36, 34, 'fill:none;stroke:var(--color-primary);stroke-width:1.5', 8) +
    p('M62 28v34M98 28v34', 'fill:none;stroke:var(--color-hair);stroke-width:1') +
    c(44, 45, 5, P) +
    c(80, 45, 5, H) +
    c(116, 45, 5, H),
  BaseSlider:
    r(24, 42, 112, 6, H, 3) +
    r(24, 42, 70, 6, P, 3) +
    c(94, 45, 11, S) +
    c(94, 45, 4, P) +
    p('M24 58v6M60 58v6M96 58v6M132 58v6', 'fill:none;stroke:var(--color-hair);stroke-width:1.5'),
  SliderField:
    r(18, 40, 74, 6, H, 3) +
    r(18, 40, 44, 6, P, 3) +
    c(62, 43, 9, S) +
    c(62, 43, 3.5, P) +
    field(102, 30, 40, 26) +
    text(122, 48, 13, '40'),
  // Selection
  BaseSelect:
    field(24, 28, 112, 30) + r(34, 40, 50, 5, I, 2) + p('M114 40l5-5 5 5M114 48l5 5 5-5', stk(1.8)),
  BaseCombobox:
    field(24, 10, 112, 22) +
    c(38, 21, 5, 'fill:none;stroke:var(--color-ink);stroke-width:1.8') +
    r(48, 19, 28, 4, I, 2) +
    r(78, 16, 2, 10, P, 1) +
    r(24, 36, 112, 44, S, 6) +
    r(30, 41, 100, 12, SOFT, 4) +
    r(36, 45, 40, 4, P, 2) +
    r(36, 60, 54, 4, H, 2) +
    r(36, 70, 34, 4, H, 2),
  BaseListbox:
    r(24, 10, 112, 70, S, 8) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          (i === 1
            ? r(30, 16 + i * 16, 100, 14, SOFT, 4) + p('M118 ' + (23 + i * 16) + 'l3 3 6-6', stkP)
            : '') + r(38, 21 + i * 16, 44 + (i % 2) * 20, 4, i === 1 ? P : H, 2),
      )
      .join(''),
  // Dates
  BaseCalendar:
    r(24, 8, 112, 74, S, 8) +
    p('M36 20l-4 4 4 4M124 20l4 4-4 4', stk(1.8)) +
    r(60, 18, 40, 5, I, 2) +
    [0, 1, 2, 3, 4, 5, 6]
      .map((i) =>
        [0, 1, 2, 3]
          .map((j) =>
            c(
              38 + i * 14,
              38 + j * 12,
              3.2,
              (i === 2 && j === 1) || (i === 3 && j === 1) || (i === 4 && j === 1) ? P : H,
            ),
          )
          .join(''),
      )
      .join(''),
  BaseDatePicker:
    field(24, 8, 112, 22) +
    r(34, 16, 40, 5, I, 2) +
    r(112, 14, 14, 10, 'fill:none;stroke:var(--color-ink);stroke-width:1.6', 2) +
    r(40, 36, 80, 46, S, 8) +
    [0, 1, 2, 3, 4]
      .map((i) =>
        [0, 1, 2].map((j) => c(52 + i * 14, 48 + j * 13, 3, i === 3 && j === 1 ? P : H)).join(''),
      )
      .join(''),
  TimePicker:
    c(56, 45, 30, S) +
    p('M56 45V28M56 45l12 8', stk(2.6)) +
    c(56, 45, 3, P) +
    field(96, 28, 44, 34) +
    text(118, 51, 14, '9:30'),
  // Status and display
  BaseAlert:
    r(22, 22, 116, 46, S, 8) +
    r(22, 22, 6, 46, P, 3) +
    c(46, 45, 9, SOFT) +
    p('M46 39v8', stkP) +
    c(46, 52, 1.4, P) +
    r(64, 36, 56, 5, I, 2) +
    r(64, 48, 40, 4, H, 2),
  BaseBadge:
    r(22, 36, 56, 20, SOFT, 10) +
    c(34, 46, 4, P) +
    r(44, 44, 26, 4, I, 2) +
    c(112, 34, 14, S) +
    r(104, 31, 16, 6, 'fill:none', 0) +
    text(112, 39, 12, '3') +
    c(112, 34, 14, 'fill:none;stroke:var(--color-primary);stroke-width:1.5'),
  BaseChip:
    r(22, 34, 52, 24, SOFT, 12) +
    r(32, 44, 22, 4, I, 2) +
    p('M60 42l6 6m0-6l-6 6', stk(1.8)) +
    r(82, 34, 56, 24, S, 12) +
    r(92, 44, 36, 4, H, 2),
  BaseAvatar: c(80, 45, 34, SOFT) + c(80, 38, 12, P) + p('M56 70a24 20 0 0 1 48 0z', P),
  AvatarStack:
    cs(48, 45, 17, P) +
    cs(70, 45, 17, A) +
    cs(92, 45, 17, 'fill:color-mix(in oklab, var(--color-primary) 40%, var(--color-surface))') +
    cs(114, 45, 17, S) +
    text(114, 50, 12, '+3'),
  BaseKbd:
    r(34, 28, 40, 34, S, 8) +
    r(34, 56, 40, 6, H, 3) +
    text(54, 50, 20, '⌘') +
    r(86, 28, 40, 34, S, 8) +
    r(86, 56, 40, 6, H, 3) +
    text(106, 50, 18, 'K'),
  BaseSeparator:
    r(22, 22, 116, 4, I, 2) +
    r(22, 30, 80, 4, H, 2) +
    r(22, 44, 116, 1.5, H, 0) +
    r(22, 58, 100, 4, H, 2) +
    r(22, 66, 60, 4, H, 2) +
    c(80, 45, 9, S) +
    r(74, 44, 12, 2, H, 1),
  BaseSkeleton:
    c(40, 36, 16, H) +
    r(64, 26, 66, 8, H, 4) +
    r(64, 40, 44, 6, H, 3) +
    r(24, 62, 112, 6, H, 3) +
    r(24, 74, 80, 6, H, 3) +
    r(70, 20, 30, 70, 'fill:var(--color-surface);opacity:.5', 0),
  SkeletonList: [0, 1, 2]
    .map(
      (i) =>
        c(34, 20 + i * 24, 9, H) +
        r(52, 14 + i * 24, 80 - i * 10, 6, H, 3) +
        r(52, 25 + i * 24, 50 - i * 6, 5, H, 3),
    )
    .join(''),
  BaseSpinner:
    c(80, 45, 22, 'fill:none;stroke:var(--color-hair);stroke-width:5') +
    `<path d="M80 23a22 22 0 0 1 22 22" style="${stk(5, 'var(--color-primary)')}"/>`,
  ToneDot: [
    P,
    A,
    'fill:var(--color-positive)',
    'fill:var(--color-negative)',
    'fill:var(--color-warning)',
  ]
    .map(
      (f, i) =>
        c(30 + i * 25, 45, 8, f) +
        c(30 + i * 25, 45, 12, 'fill:none;stroke:var(--color-hair);stroke-width:1'),
    )
    .join(''),
  EmptyState:
    r(
      30,
      12,
      100,
      50,
      'fill:none;stroke:var(--color-hair);stroke-width:1.5;stroke-dasharray:5 4',
      10,
    ) +
    p(
      'M62 44l8-12h20l8 12v8H62z',
      'fill:var(--color-surface);stroke:var(--color-ink-soft);stroke-width:1.8;stroke-linejoin:round',
    ) +
    r(58, 68, 44, 14, P, 7),
  ProgressBar: r(20, 38, 120, 14, H, 7) + r(20, 38, 76, 14, P, 7) + r(20, 60, 40, 4, H, 2),
  CircularProgress: ring(80, 45, 28, 8, 0.7, 'var(--color-primary)') + text(80, 50, 14, '70'),
  BaseRating: [0, 1, 2, 3, 4].map((i) => star(30 + i * 25, 45, 11, i < 4 ? P : S)).join(''),
  BaseTimeline:
    r(44, 10, 2, 70, H, 1) +
    [0, 1, 2]
      .map(
        (i) =>
          c(45, 22 + i * 24, 6, i === 0 ? P : S) +
          r(60, 18 + i * 24, 60 - i * 10, 5, I, 2) +
          r(60, 27 + i * 24, 76 - i * 12, 3, H, 2),
      )
      .join(''),
  DescriptionList: [0, 1, 2, 3]
    .map(
      (i) =>
        r(24, 16 + i * 17, 30, 4, H, 2) +
        r(70, 16 + i * 17, 56 - (i % 2) * 18, 4, I, 2) +
        r(24, 26 + i * 17, 112, 1, H, 0),
    )
    .join(''),
  StatCard:
    r(24, 10, 112, 70, S, 10) +
    r(34, 20, 36, 4, H, 2) +
    text(34, 54, 26, '2.4k', I, 'start') +
    p('M34 68l6-6 5 4 8-9', stk(2.2, 'var(--color-positive)')) +
    r(90, 60, 30, 10, SOFT, 5),
  SectionHeading:
    r(24, 20, 34, 6, SOFT, 3) +
    r(24, 34, 100, 10, I, 3) +
    r(24, 50, 70, 10, I, 3) +
    r(24, 68, 112, 3, H, 2),
  CodeBlock:
    r(18, 10, 124, 70, 'fill:var(--color-ink)', 8) +
    c(30, 20, 2.5, 'fill:var(--color-negative)') +
    c(38, 20, 2.5, 'fill:var(--color-warning)') +
    c(46, 20, 2.5, 'fill:var(--color-positive)') +
    r(28, 32, 30, 4, A, 2) +
    r(62, 32, 40, 4, 'fill:var(--color-canvas);opacity:.7', 2) +
    r(38, 44, 50, 4, P, 2) +
    r(38, 56, 36, 4, 'fill:var(--color-canvas);opacity:.7', 2) +
    r(28, 68, 16, 4, A, 2),
  // Layout
  BaseCard:
    r(30, 8, 100, 74, S, 12) +
    r(30, 8, 100, 30, SOFT, 12) +
    r(30, 28, 100, 10, SOFT, 0) +
    r(40, 46, 60, 6, I, 3) +
    r(40, 58, 80, 4, H, 2) +
    r(40, 67, 50, 4, H, 2),
  PageContainer:
    r(10, 10, 140, 70, SHADE, 8) +
    r(40, 10, 80, 70, S, 0) +
    r(48, 20, 46, 5, I, 2) +
    r(48, 32, 64, 4, H, 2) +
    r(48, 42, 64, 4, H, 2) +
    r(48, 52, 50, 4, H, 2) +
    p(
      'M40 6v78M120 6v78',
      'fill:none;stroke:var(--color-primary);stroke-width:1;stroke-dasharray:3 3',
    ),
  PageHeader:
    p('M26 22l-6 5 6 5', stk(2)) +
    r(36, 20, 66, 9, I, 3) +
    r(36, 36, 90, 4, H, 2) +
    r(106, 18, 32, 16, P, 8) +
    r(24, 56, 112, 1.5, H, 0) +
    r(24, 64, 80, 4, H, 2),
  SettingsGroup:
    r(24, 10, 112, 70, S, 10) +
    [0, 1, 2]
      .map(
        (i) =>
          r(34, 22 + i * 20, 40, 4, I, 2) +
          (i === 1
            ? r(104, 17 + i * 20 - 0, 22, 12, P, 6) + c(120, 43, 4, ON)
            : p(`M118 ${24 + i * 20}l4 4-4 4`, stk(1.8))) +
          (i < 2 ? r(34, 33 + i * 20, 92, 1, H, 0) : ''),
      )
      .join(''),
  SettingsRow:
    r(20, 28, 120, 34, S, 10) +
    r(30, 36, 18, 18, SOFT, 5) +
    r(58, 40, 44, 5, I, 2) +
    r(58, 49, 30, 3, H, 2) +
    p('M122 40l5 5-5 5', stk(1.8)),
  PriceCard:
    r(32, 10, 96, 70, S, 12) +
    text(80, 46, 30, '$9', I) +
    r(60, 54, 40, 4, H, 2) +
    r(52, 66, 56, 8, P, 4) +
    r(56, 16, 48, 4, H, 2),
  ScrollArea:
    r(26, 10, 108, 70, S, 8) +
    lines(36, 20, [60, 80, 70, 76, 50], H, 12) +
    r(122, 16, 4, 28, 'fill:var(--color-ink-soft);opacity:.7', 2) +
    r(26, 62, 108, 18, 'fill:var(--color-surface);opacity:.7', 8),
  VirtualList:
    r(26, 10, 100, 70, S, 8) +
    [0, 1, 2, 3, 4]
      .map((i) =>
        r(
          34,
          16 + i * 13,
          72 - (i % 2) * 14,
          7,
          i === 0 || i === 4 ? 'fill:var(--color-hair);opacity:.4' : H,
          3,
        ),
      )
      .join('') +
    r(132, 12, 4, 66, H, 2) +
    r(132, 30, 4, 14, P, 2),
  BentoCell:
    r(
      18,
      10,
      40,
      32,
      'fill:none;stroke:var(--color-hair);stroke-width:1.5;stroke-dasharray:4 3',
      8,
    ) +
    r(66, 10, 76, 70, P, 10) +
    r(76, 22, 36, 6, ON, 3) +
    r(76, 34, 56, 4, 'fill:var(--color-on-primary);opacity:.6', 2) +
    r(
      18,
      48,
      40,
      32,
      'fill:none;stroke:var(--color-hair);stroke-width:1.5;stroke-dasharray:4 3',
      8,
    ),
  // Data
  BaseTable:
    r(18, 12, 124, 66, S, 6) +
    r(18, 12, 124, 14, SOFT, 6) +
    p(
      'M18 40h124M18 54h124M18 66h124M64 12v66M104 12v66',
      'fill:none;stroke:var(--color-hair);stroke-width:1',
    ) +
    r(26, 17, 24, 4, I, 2) +
    r(72, 17, 24, 4, I, 2) +
    r(110, 17, 24, 4, I, 2),
  ActivityGrid: Array.from({ length: 13 }, (_, i) =>
    Array.from({ length: 5 }, (_, j) =>
      sq(
        20 + i * 10.5,
        22 + j * 11.5,
        (i * 7 + j * 3 + (i > 8 ? 2 : 0)) % 5 > 3
          ? 4
          : (i * 5 + j * 2) % 4 === 0
            ? 2
            : (i + j) % 3 === 0
              ? 1
              : 0,
      ),
    ).join(''),
  ).join(''),
  BarChart:
    [0, 1, 2, 3]
      .map(
        (i) =>
          r(22, 16 + i * 17, 100 - i * 20, 10, i === 0 ? P : SOFT, 3) +
          r(22, 16 + i * 17, 2, 10, 'fill:var(--color-ink)', 0),
      )
      .join('') + r(22, 78, 112, 1.5, H, 0),
  DonutChart:
    c(80, 45, 28, 'fill:none;stroke:var(--color-hair);stroke-width:12') +
    `<circle cx="80" cy="45" r="28" transform="rotate(-90 80 45)" style="fill:none;stroke:var(--color-primary);stroke-width:12;stroke-dasharray:80 176"/>` +
    `<circle cx="80" cy="45" r="28" transform="rotate(-90 80 45)" style="fill:none;stroke:var(--color-accent, var(--color-primary));stroke-width:12;stroke-dasharray:50 176;stroke-dashoffset:-84;opacity:.75"/>`,
  Sparkline:
    p('M20 58l16-8 14 5 16-18 14 8 16-14 14 10 14-12', stk(2.5, 'var(--color-primary)')) +
    c(124, 29, 4, P) +
    r(20, 70, 104, 1.5, H, 0),
  // Feedback
  ToastHost:
    r(34, 12, 92, 22, S, 11) +
    c(48, 23, 5, 'fill:var(--color-positive)') +
    r(60, 21, 50, 4, I, 2) +
    r(26, 40, 108, 22, S, 11) +
    c(40, 51, 5, P) +
    r(52, 49, 54, 4, I, 2) +
    r(40, 68, 80, 14, 'fill:var(--color-surface);opacity:.6;stroke:var(--color-hair)', 7),
  AnnounceHost:
    p('M36 38h14l22-14v42L50 52H36z', P) +
    p('M82 36q10 9 0 18', stkP) +
    p('M92 28q16 17 0 34', stk(2, 'var(--color-accent, var(--color-primary))')) +
    r(112, 30, 24, 3, H, 2) +
    r(112, 40, 18, 3, H, 2),
  ErrorBoundary:
    r(24, 12, 112, 66, S, 10) +
    p(
      'M80 24l14 24H66z',
      'fill:var(--color-warning);stroke:var(--color-warning);stroke-width:3;stroke-linejoin:round',
    ) +
    r(79, 33, 2, 8, 'fill:var(--color-ink)', 1) +
    r(62, 58, 36, 12, P, 6),
  // Navigation
  TabBar:
    r(16, 56, 128, 26, S, 10) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          c(36 + i * 30, 66, 5, i === 1 ? P : H) + r(30 + i * 30, 74, 12, 3, i === 1 ? P : H, 2),
      )
      .join('') +
    r(24, 14, 112, 6, H, 3) +
    r(24, 26, 80, 6, H, 3),
  LocaleLinks:
    text(34, 52, 18, 'EN', P) +
    r(26, 58, 20, 2.5, P, 1) +
    text(80, 52, 18, 'TR', 'fill:var(--color-ink-soft)') +
    text(126, 52, 18, 'JA', 'fill:var(--color-ink-soft)') +
    c(58, 46, 1.5, H) +
    c(103, 46, 1.5, H),
  BaseStepper:
    p('M34 45h92', 'fill:none;stroke:var(--color-hair);stroke-width:2') +
    p('M34 45h46', stk(2.5, 'var(--color-primary)')) +
    c(34, 45, 11, P) +
    p('M29 45l3 3 6-6', stkOn) +
    c(80, 45, 11, P) +
    text(80, 50, 12, '2', 'fill:var(--color-on-primary)') +
    c(126, 45, 11, S) +
    text(126, 50, 12, '3', 'fill:var(--color-ink-soft)'),
  BaseTabs:
    [0, 1, 2].map((i) => r(24 + i * 38, 14, 32, 6, i === 0 ? I : H, 3)).join('') +
    r(24, 26, 34, 2.5, P, 1) +
    r(24, 28, 112, 1, H, 0) +
    r(24, 40, 100, 6, H, 3) +
    r(24, 52, 80, 6, H, 3) +
    r(24, 64, 90, 6, H, 3),
  BaseBreadcrumb:
    r(20, 40, 26, 5, H, 2) +
    p('M52 38l4 4-4 4', stk(1.8)) +
    r(62, 40, 26, 5, H, 2) +
    p('M94 38l4 4-4 4', stk(1.8)) +
    r(104, 40, 34, 6, I, 3),
  BasePagination:
    p('M22 40l-6 5 6 5', stk(2)) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          r(34 + i * 24, 30, 20, 30, i === 2 ? P : S, 8) +
          (i === 2 ? r(40 + i * 24, 43, 8, 4, ON, 2) : r(40 + i * 24, 43, 8, 4, H, 2)),
      )
      .join('') +
    p('M134 40l6 5-6 5', stk(2)),
  NavLinks:
    r(16, 30, 128, 28, S, 14) +
    r(26, 43, 22, 4, I, 2) +
    r(58, 43, 26, 4, H, 2) +
    r(94, 43, 22, 4, H, 2) +
    r(24, 54, 26, 2.5, P, 1),
  MegaMenu:
    r(16, 8, 128, 16, S, 8) +
    r(24, 14, 20, 4, P, 2) +
    r(52, 14, 20, 4, H, 2) +
    r(80, 14, 20, 4, H, 2) +
    r(16, 28, 128, 54, S, 8) +
    [0, 1, 2]
      .map(
        (i) =>
          r(26 + i * 40, 38, 28, 5, I, 2) +
          r(26 + i * 40, 50, 34, 3, H, 2) +
          r(26 + i * 40, 58, 26, 3, H, 2) +
          r(26 + i * 40, 66, 30, 3, H, 2),
      )
      .join(''),
  PageContents:
    r(70, 10, 76, 70, H + ';opacity:.25', 6) +
    r(78, 20, 50, 4, H, 2) +
    r(78, 32, 58, 4, H, 2) +
    r(78, 44, 44, 4, H, 2) +
    r(78, 56, 54, 4, H, 2) +
    r(20, 20, 20, 3, H, 1.5) +
    r(26, 32, 12, 3, H, 1.5) +
    r(20, 44, 30, 3, P, 1.5) +
    r(26, 56, 12, 3, H, 1.5) +
    r(20, 68, 20, 3, H, 1.5),
  BackToTop:
    r(18, 14, 70, 4, H, 2) +
    r(18, 26, 86, 4, H, 2) +
    r(18, 38, 62, 4, H, 2) +
    r(18, 50, 78, 4, H, 2) +
    c(126, 58, 18, S) +
    p(
      'M126 40a18 18 0 0 1 17 23',
      'fill:none;stroke:var(--color-primary);stroke-width:3;stroke-linecap:round',
    ) +
    p('M126 66V51m-6 6l6-6 6 6', stkP),
  SkipLink:
    r(14, 8, 52, 20, P, 10) +
    r(22, 16, 24, 4, ON, 2) +
    p('M50 14l6 4-6 4', stkOn) +
    r(14, 34, 132, 12, H, 4) +
    p(
      'M40 28q4 20 36 28',
      'fill:none;stroke:var(--color-primary);stroke-width:1.8;stroke-dasharray:3 3',
    ) +
    r(70, 54, 76, 28, SOFT, 6) +
    r(70, 54, 76, 28, 'fill:none;stroke:var(--color-primary);stroke-width:1.5', 6),
  // Overlays
  BaseMenu:
    r(26, 10, 50, 18, S, 9) +
    p('M60 17l4 4 4-4', stk(1.8)) +
    r(26, 32, 82, 50, S, 8) +
    [0, 1, 2]
      .map(
        (i) =>
          (i === 1 ? r(30, 38 + i * 14 - 14 + 6, 74, 12, SOFT, 4) : '') +
          r(36, 41 + i * 14, 40 - i * 6, 4, i === 1 ? P : H, 2),
      )
      .join(''),
  BaseSheet:
    r(50, 6, 60, 78, SHADE, 10) +
    r(50, 40, 60, 44, S, 10) +
    r(72, 46, 16, 3, H, 2) +
    r(58, 56, 40, 4, I, 2) +
    r(58, 66, 30, 4, H, 2) +
    r(58, 74, 44, 6, P, 3),
  BasePopover:
    r(46, 54, 68, 24, S, 12) +
    r(60, 63, 40, 4, I, 2) +
    r(32, 8, 96, 38, S, 8) +
    p('M72 46l8 8 8-8', S) +
    r(42, 18, 50, 5, I, 2) +
    r(42, 29, 76, 4, H, 2) +
    r(42, 37, 60, 4, H, 2),
  BasePopconfirm:
    r(56, 62, 48, 20, P, 10) +
    r(34, 8, 92, 44, S, 8) +
    p('M72 52l8 8 8-8', S) +
    r(44, 18, 60, 5, I, 2) +
    r(70, 32, 22, 12, S, 6) +
    r(96, 32, 22, 12, P, 6),
  BaseDrawer:
    r(10, 6, 140, 78, SHADE, 8) +
    r(86, 6, 64, 78, S, 8) +
    r(94, 18, 36, 5, I, 2) +
    p('M136 16l6 6m0-6l-6 6', stk(1.8)) +
    r(94, 32, 48, 4, H, 2) +
    r(94, 42, 40, 4, H, 2) +
    r(94, 52, 46, 4, H, 2) +
    r(94, 68, 48, 10, P, 5),
  BaseTooltip:
    r(52, 50, 56, 26, S, 13) +
    r(64, 60, 32, 4, I, 2) +
    r(44, 12, 72, 26, 'fill:var(--color-ink)', 8) +
    p('M72 38l8 8 8-8z', 'fill:var(--color-ink)') +
    r(54, 22, 52, 4, 'fill:var(--color-canvas);opacity:.8', 2),
  BaseHoverCard:
    r(20, 62, 46, 5, P, 2) +
    r(20, 69, 46, 1.5, P, 1) +
    r(44, 8, 96, 46, S, 10) +
    p('M30 62l8-8 8 8z', S) +
    c(62, 30, 12, SOFT) +
    c(62, 26, 5, P) +
    r(80, 20, 48, 5, I, 2) +
    r(80, 31, 36, 4, H, 2) +
    r(80, 41, 44, 4, H, 2),
  BaseContextMenu:
    r(34, 14, 80, 56, S, 8) +
    [0, 1, 2, 3]
      .map(
        (i) =>
          (i === 1 ? r(38, 28, 72, 11, SOFT, 4) : '') +
          r(46, 21 + i * 13, 36 - (i % 2) * 8, 4, i === 1 ? P : H, 2),
      )
      .join('') +
    p(
      'M104 56l0 20 5-5 4 9 3-1-4-9 7 0z',
      'fill:var(--color-ink);stroke:var(--color-surface);stroke-width:1',
    ),
  ResponsiveDialog:
    r(12, 12, 90, 62, S, 8) +
    r(20, 22, 44, 5, I, 2) +
    r(20, 34, 70, 4, H, 2) +
    r(62, 54, 32, 10, P, 5) +
    r(98, 20, 50, 66, S, 8) +
    r(98, 56, 50, 30, SOFT, 8) +
    r(116, 62, 14, 3, H, 2) +
    r(106, 72, 34, 6, P, 3),
  // Disclosure
  BaseAccordion: [0, 1, 2]
    .map(
      (i) =>
        (i === 1
          ? r(26, 32, 108, 34, S, 6) + r(34, 52, 60, 4, H, 2) + r(34, 60, 44, 4, H, 2)
          : r(26, i === 0 ? 10 : 70, 108, 16, S, 6)) +
        r(34, i === 0 ? 16 : i === 1 ? 38 : 76, 40, 4, I, 2) +
        (i === 1 ? p('M118 39l4-4 4 4', stk(1.8)) : chev(118, i === 0 ? 16 : 76)),
    )
    .join(''),
  BaseDisclosure:
    r(28, 14, 104, 22, S, 6) +
    p('M40 22l5 3-5 3z', 'fill:var(--color-ink)') +
    r(54, 23, 50, 4, I, 2) +
    r(54, 44, 70, 4, H, 2) +
    r(54, 54, 56, 4, H, 2) +
    r(54, 64, 64, 4, H, 2) +
    r(46, 44, 2, 24, 'fill:var(--color-primary)', 1),
  BaseSplitter:
    r(14, 12, 60, 66, S, 8) +
    r(86, 12, 60, 66, S, 8) +
    r(77, 12, 6, 66, SOFT, 3) +
    c(80, 45, 5, P) +
    r(22, 22, 36, 4, I, 2) +
    r(22, 32, 44, 4, H, 2) +
    r(94, 22, 34, 4, H, 2) +
    r(94, 32, 42, 4, H, 2),
  // Desk
  BaseToolbar:
    r(16, 30, 128, 30, S, 8) +
    [0, 1, 2].map((i) => r(24 + i * 22, 36, 18, 18, i === 1 ? SOFT : H, 5)).join('') +
    r(92, 34, 1.5, 22, H, 0) +
    r(100, 36, 18, 18, H, 5) +
    r(122, 36, 18, 18, H, 5),
  BaseTree:
    p('M30 22l4 4 4-4', stk(1.8)) +
    r(42, 20, 40, 5, I, 2) +
    r(54, 38, 1, 28, H, 0) +
    p('M54 40h8M54 52h8M54 66h8', 'fill:none;stroke:var(--color-hair);stroke-width:1.5') +
    r(66, 38, 44, 4, H, 2) +
    r(66, 50, 36, 4, P, 2) +
    r(66, 64, 50, 4, H, 2) +
    p('M30 76l4-4-4-4', 'fill:none'),
  TransferList:
    r(14, 12, 54, 66, S, 8) +
    r(92, 12, 54, 66, S, 8) +
    lines(22, 22, [30, 36, 26], H, 14) +
    r(100, 20, 38, 10, SOFT, 4) +
    r(100, 36, 30, 4, H, 2) +
    p('M74 36h12m-4-4l4 4-4 4M86 56H74m4-4l-4 4 4 4', stkP),
  CommandMenu:
    r(22, 10, 116, 70, S, 10) +
    c(36, 24, 5, 'fill:none;stroke:var(--color-ink);stroke-width:1.8') +
    p('M40 28l4 4', stk(1.8)) +
    r(50, 22, 44, 4, H, 2) +
    r(22, 36, 116, 1, H, 0) +
    [0, 1, 2]
      .map(
        (i) =>
          (i === 0 ? r(28, 42, 104, 12, SOFT, 4) : '') +
          r(36, 46 + i * 12, 40 - i * 6, 4, i === 0 ? P : H, 2) +
          r(110, 45 + i * 12, 14, 6, H, 3),
      )
      .join(''),
  // App shell
  AuthForm:
    r(34, 8, 92, 74, S, 12) +
    r(60, 14, 40, 6, I, 3) +
    field(44, 28, 72, 14) +
    r(50, 34, 30, 3, H, 2) +
    field(44, 46, 72, 14) +
    [0, 1, 2, 3].map((i) => c(52 + i * 8, 53, 2.2, I)).join('') +
    r(44, 66, 72, 12, P, 6),
  AuthShell:
    r(50, 6, 60, 78, S, 12) +
    r(70, 38, 20, 16, P, 4) +
    p('M74 38v-5a6 6 0 0 1 12 0v5', stkP) +
    c(80, 46, 2, ON) +
    r(62, 62, 36, 4, H, 2) +
    r(62, 70, 36, 6, SOFT, 3),
  FabButton:
    r(50, 6, 60, 78, S, 12) +
    r(58, 16, 44, 4, I, 2) +
    r(58, 26, 34, 4, H, 2) +
    r(58, 36, 40, 4, H, 2) +
    c(94, 68, 11, P) +
    p('M94 62v12M88 68h12', stkOn),
  LocaleSheet:
    r(50, 6, 60, 78, SHADE, 10) +
    r(50, 30, 60, 54, S, 10) +
    [0, 1, 2]
      .map(
        (i) =>
          r(58, 38 + i * 14, 32, 4, i === 1 ? P : H, 2) +
          (i === 1 ? p('M96 41l3 3 5-6', stkP) : ''),
      )
      .join(''),
  OfflineBanner:
    r(20, 10, 120, 22, 'fill:var(--color-warning)', 11) +
    p('M30 19q8-6 16 0M33 23q5-4 10 0', stk(1.8, 'var(--color-on-warning, var(--color-ink))')) +
    p('M32 28l12-14', stk(1.8, 'var(--color-on-warning, var(--color-ink))')) +
    r(56, 19, 60, 4, 'fill:var(--color-on-warning, var(--color-ink))', 2) +
    r(26, 44, 108, 6, H, 3) +
    r(26, 56, 80, 6, H, 3),
  TabShell:
    r(46, 6, 68, 78, S, 10) +
    r(54, 14, 52, 8, SOFT, 4) +
    r(54, 28, 52, 4, H, 2) +
    r(54, 36, 40, 4, H, 2) +
    r(46, 66, 68, 18, P, 0) +
    [0, 1, 2, 3]
      .map((i) =>
        c(
          58 + i * 15,
          75,
          3,
          i === 1 ? 'fill:var(--color-on-primary)' : 'fill:var(--color-on-primary);opacity:.5',
        ),
      )
      .join(''),
  TourShell:
    r(10, 6, 140, 78, SHADE, 8) +
    r(30, 14, 56, 24, S, 8) +
    r(
      30,
      14,
      56,
      24,
      'fill:none;stroke:var(--color-primary);stroke-width:2;stroke-dasharray:4 3',
      8,
    ) +
    r(58, 48, 82, 30, S, 8) +
    r(66, 56, 40, 4, I, 2) +
    r(66, 64, 56, 3, H, 2) +
    c(66, 73, 2, P) +
    c(74, 73, 2, H) +
    c(82, 73, 2, H),
  // Motion
  BaseMarquee:
    r(10, 32, 40, 26, SOFT, 13) +
    r(56, 32, 40, 26, P, 13) +
    r(102, 32, 40, 26, SOFT, 13) +
    p('M20 74h120m-6-5l6 5-6 5', stk(2, 'var(--color-hair)')) +
    r(0, 28, 18, 34, 'fill:var(--color-canvas);opacity:.7', 0),
  BaseReveal:
    r(30, 14, 100, 12, 'fill:var(--color-primary);fill-opacity:.25', 5) +
    r(30, 32, 100, 12, 'fill:var(--color-primary);fill-opacity:.55', 5) +
    r(30, 50, 100, 12, P, 5) +
    p('M80 78V68m-5 5l5-5 5 5', stk(2, 'var(--color-primary)')),
  CountUp:
    text(70, 56, 32, '128', I) +
    p('M122 36v-14m-6 6l6-6 6 6', stk(2.5, 'var(--color-positive)')) +
    r(30, 66, 100, 4, SOFT, 2) +
    r(30, 66, 66, 4, P, 2),
  NumberTicker:
    [0, 1, 2]
      .map(
        (i) =>
          r(30 + i * 36, 12, 30, 66, S, 8) +
          text(45 + i * 36, 52, 30, String([4, 7, 2][i]), I) +
          text(45 + i * 36, 28, 16, String([3, 6, 1][i]), 'fill:var(--color-hair)') +
          text(45 + i * 36, 74, 14, String([5, 8, 3][i]), 'fill:var(--color-hair)'),
      )
      .join('') + r(30, 34, 98, 24, 'fill:none;stroke:var(--color-primary);stroke-width:1.5', 6),
  TextRotate:
    r(24, 12, 60, 4, H, 2) +
    r(24, 24, 84, 14, 'fill:var(--color-hair);opacity:.35', 4) +
    r(24, 42, 100, 18, P, 6) +
    r(32, 49, 60, 4, ON, 2) +
    r(24, 64, 84, 14, 'fill:var(--color-hair);opacity:.35', 4) +
    p('M138 44a10 10 0 1 1-4 8m4-8l-1-6m1 6l-6 1', stk(2, 'var(--color-primary)')),
  TextShimmer:
    `<defs><linearGradient id="art-shimmer" x1="0" x2="1"><stop offset=".2" style="stop-color:var(--color-ink)"/><stop offset=".5" style="stop-color:var(--color-primary)"/><stop offset=".8" style="stop-color:var(--color-ink)"/></linearGradient></defs>` +
    text(80, 54, 26, 'rei-kit', 'fill:url(#art-shimmer);font-weight:700') +
    r(40, 66, 80, 3, H + ';opacity:.5', 1.5),
  TypeWriter:
    r(26, 20, 108, 4, I, 2) +
    r(26, 32, 90, 4, I, 2) +
    r(26, 44, 54, 4, I, 2) +
    r(84, 40, 3, 12, P, 1) +
    r(26, 62, 108, 4, 'fill:var(--color-hair);opacity:.5', 2) +
    r(26, 72, 60, 4, 'fill:var(--color-hair);opacity:.3', 2),
  // Effects
  HeroBackdrop:
    `<defs><radialGradient id="art-hero"><stop offset="0" style="stop-color:var(--color-primary);stop-opacity:.5"/><stop offset="1" style="stop-color:var(--color-primary);stop-opacity:0"/></radialGradient></defs>` +
    r(10, 6, 140, 78, S, 10) +
    c(80, 18, 56, 'fill:url(#art-hero)') +
    r(44, 40, 72, 9, I, 3) +
    r(56, 54, 48, 5, H, 2) +
    r(64, 66, 32, 9, P, 4.5),
  SpotlightCard:
    `<defs><radialGradient id="art-spot"><stop offset="0" style="stop-color:var(--color-primary);stop-opacity:.6"/><stop offset="1" style="stop-color:var(--color-primary);stop-opacity:0"/></radialGradient></defs>` +
    r(26, 12, 108, 66, S, 10) +
    c(100, 30, 30, 'fill:url(#art-spot)') +
    r(38, 54, 50, 5, I, 2) +
    r(38, 64, 36, 4, H, 2) +
    c(100, 30, 3, P),
  BorderBeam:
    r(30, 14, 100, 62, S, 12) +
    r(
      30,
      14,
      100,
      62,
      'fill:none;stroke:var(--color-primary);stroke-width:3;stroke-linecap:round;stroke-dasharray:50 300;stroke-dashoffset:-20',
      12,
    ) +
    r(44, 34, 50, 5, I, 2) +
    r(44, 46, 68, 4, H, 2) +
    r(44, 56, 40, 4, H, 2),
  AnimatedBeam:
    c(34, 45, 14, S) +
    c(126, 45, 14, S) +
    c(34, 45, 5, P) +
    c(126, 45, 5, A) +
    p('M48 45q32-34 64 0', 'fill:none;stroke:var(--color-hair);stroke-width:2') +
    p('M48 45q16-17 32-17', stk(2.5, 'var(--color-primary)')) +
    c(80, 28, 3.5, P),
  TiltCard:
    p('M34 20L120 12V72L34 80Z', S) +
    p('M34 20L120 12V30L34 40Z', SOFT) +
    p('M44 56l62-4', stk(3, 'var(--color-hair)')) +
    p('M44 66l44-3', stk(3, 'var(--color-hair)')),
  // Chat
  ChatMessage:
    c(34, 34, 11, SOFT) +
    c(34, 31, 4, P) +
    p('M26 42a8 6 0 0 1 16 0z', P) +
    r(52, 20, 80, 30, S, 12) +
    r(62, 30, 56, 4, I, 2) +
    r(62, 38, 38, 4, H, 2) +
    r(52, 60, 30, 4, H, 2),
  PromptInput:
    r(18, 24, 124, 42, S, 12) +
    r(30, 36, 60, 4, H, 2) +
    r(30, 46, 40, 4, H, 2) +
    c(124, 52, 10, P) +
    p('M124 57v-10m-5 5l5-5 5 5', stkOn) +
    p('M100 36l2 5 5 2-5 2-2 5-2-5-5-2 5-2z', 'fill:var(--color-accent, var(--color-primary))'),
  // Install
  InstallPrompt:
    r(14, 50, 132, 34, S, 12) +
    r(22, 58, 18, 18, P, 5) +
    p('M31 62v8m-3-3l3 3 3-3', stkOn) +
    r(48, 59, 44, 4, I, 2) +
    r(48, 68, 32, 3, H, 2) +
    r(102, 59, 34, 16, P, 8) +
    r(14, 10, 132, 6, H, 3) +
    r(14, 22, 90, 6, H, 3),
  InstallSettings:
    r(20, 18, 120, 54, S, 10) +
    r(30, 28, 18, 18, P, 5) +
    r(56, 30, 44, 4, I, 2) +
    r(56, 39, 32, 3, H, 2) +
    r(30, 54, 100, 1, H, 0) +
    r(106, 28, 24, 14, 'fill:none;stroke:var(--color-primary);stroke-width:1.5', 7) +
    r(40, 60, 40, 5, I, 2) +
    r(106, 58, 24, 8, P, 4),
  UpdatePrompt:
    r(18, 26, 124, 38, S, 12) +
    c(40, 45, 11, SOFT) +
    p('M46 40a8 8 0 1 0 2 8m-2-8v-5m0 5h-5', stkP) +
    r(58, 38, 40, 4, I, 2) +
    r(58, 47, 30, 3, H, 2) +
    r(106, 36, 28, 18, P, 9),
}
for (const [k, v] of Object.entries(OWN)) ART[k] ??= v

export const ART_SPRITE = Object.entries(ART)
  .map(([k, body]) => `<symbol id="${artId(k)}" viewBox="0 0 160 90">${body}</symbol>`)
  .join('')

export function artId(key: string) {
  return `art-${key.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}

/** The symbol a card draws: its own if it is a flagship, else its category's. */
export function artFor(name: string, category: string) {
  return artId(name in ART ? name : category in ART ? category : 'More')
}

export const NEW = new Set([
  'HeroBackdrop',
  'SpotlightCard',
  'BentoGrid',
  'BentoCell',
  'BorderBeam',
  'AnimatedBeam',
  'TiltCard',
  'Dock',
  'Sparkline',
  'LineChart',
  'ChatMessage',
  'ChatThread',
  'PromptInput',
  'PricingCard',
])

/** A few words under each card: what the part is, as a tooltip. */
export const HINT: Record<string, string> = {
  ActivityGrid: 'Year of days, heatmap',
  AnimatedBeam: 'Beam travelling between nodes',
  AnnounceHost: 'Screen-reader announcements',
  AuthForm: 'Sign-in and sign-up form',
  AuthShell: 'Full-screen auth layout',
  AvatarStack: 'Overlapping avatars with overflow',
  BarChart: 'Accessible bars from zero',
  BaseAccordion: 'Stacked panels, one open',
  BaseAlert: 'Inline status message',
  BaseAvatar: 'Photo or initials',
  BaseBadge: 'Standing status label',
  BaseBreadcrumb: 'Where you are, trail',
  BaseButton: 'Every role, every size',
  BaseCalendar: 'One month, keyboard-ready',
  BaseCard: 'Surface that follows materials',
  BaseCheckbox: 'Tick with indeterminate state',
  BaseCheckboxGroup: 'Several ticks, one question',
  BaseChip: 'Removable or selectable tag',
  BaseCombobox: 'Type to filter, pick many',
  BaseContextMenu: 'Right-click, Shift+F10 too',
  BaseDatePicker: 'Date field with calendar',
  BaseDisclosure: 'Single show-and-hide',
  BaseDrawer: 'Side panel for wide screens',
  BaseHoverCard: 'Rich preview on hover',
  BaseInput: 'Text field with addons',
  BaseKbd: 'Keyboard key cap',
  BaseLink: 'Router-aware link',
  BaseListbox: 'Long list, many answers',
  BaseMarquee: 'Endless scrolling row',
  BaseMenu: 'Actions with arrow keys',
  BaseModal: 'Focus-trapping dialog',
  BasePagination: 'Page numbers and arrows',
  BasePopconfirm: 'Ask beside the button',
  BasePopover: 'Anchored floating panel',
  BaseRadioGroup: 'One choice, all visible',
  BaseRating: 'Star rating input',
  BaseReveal: 'Fades in on scroll',
  BaseSelect: 'Native select, styled',
  BaseSeparator: 'Divider, optionally labelled',
  BaseSheet: 'Bottom sheet for thumbs',
  BaseSkeleton: 'Placeholder while loading',
  BaseSlider: 'Native range, painted',
  BaseSpinner: 'Indeterminate loading ring',
  BaseSplitter: 'Draggable resizable panes',
  BaseStepper: 'Steps through a process',
  BaseSwitch: 'Instant on/off toggle',
  BaseTable: 'Plain accessible table',
  BaseTabs: 'Switch panels in place',
  BaseTextarea: 'Multi-line text field',
  BaseTimeline: 'Record of what happened',
  BaseToolbar: 'One Tab stop for controls',
  BaseTooltip: 'Short hint on hover',
  BaseTree: 'Nested, arrow-key tree',
  BentoCell: 'One tile in a bento',
  BentoGrid: 'Asymmetric tile layout',
  BorderBeam: 'Light running round the edge',
  ChatMessage: 'One chat bubble',
  ChatThread: 'Scrolling message list',
  CircularProgress: 'Progress or spinner ring',
  CodeBlock: 'Code as written, focusable',
  ColorPicker: 'Native colour, named swatches',
  CommandMenu: 'Find any action by typing',
  CopyButton: 'Copies and announces it',
  CountUp: 'Counts up when visible',
  DataTable: 'Sortable, selectable, loading',
  DescriptionList: 'Label and value pairs',
  Dock: 'Magnifying icon dock',
  DonutChart: 'Slices that add up',
  EmptyState: 'Nothing here, and what next',
  ErrorBoundary: 'Catches errors, offers retry',
  ErrorSummary: 'Did the submit work?',
  FabButton: 'Floating action button',
  FileDrop: 'Drop or browse files',
  FormField: 'Label, hint and error',
  GoogleButton: 'Sign in with Google',
  HeroBackdrop: 'Glowing hero background',
  InstallPrompt: 'Add to home screen',
  InstallSettings: 'Install control for settings',
  LineChart: 'Trend over time',
  LocaleLinks: 'Language links row',
  LocaleSheet: 'Pick a language',
  MegaMenu: 'Nav with panels of columns',
  NavLinks: 'Row of navigation links',
  NumberInput: 'Typed or stepped number',
  NumberTicker: 'Rolls digits like an odometer',
  OfflineBanner: 'Shown while offline',
  PageContainer: 'Centred page width',
  PageHeader: 'Title, back and actions',
  PasswordInput: 'Password with reveal toggle',
  PinInput: 'One box per digit',
  PriceCard: 'Plan and price',
  PricingCard: 'Full pricing tier card',
  ProgressBar: 'Known amount of progress',
  PromptInput: 'Chat prompt box',
  ResponsiveDialog: 'Modal wide, sheet narrow',
  ScrollArea: 'Scroll with edge fades',
  SectionHeading: 'Eyebrow, title and lead',
  SegmentedControl: 'Exactly one of a few',
  SettingsGroup: 'Grouped settings card',
  SettingsRow: 'One settings line',
  SkeletonList: 'Loading rows',
  SkipLink: 'Jump past the header',
  PageContents: 'Contents rail that follows',
  BackToTop: 'Scroll ring, back to top',
  SliderField: 'Slide or type a value',
  Sparkline: 'Tiny inline trend',
  SpotlightCard: 'Glow follows the pointer',
  StatCard: 'Figure with its delta',
  TabBar: 'Bottom navigation bar',
  TabShell: 'Phone shell with tabs',
  TagsInput: 'Type to create tags',
  TextRotate: 'Cycling words',
  TextShimmer: 'Colour sweeps across text',
  TiltCard: 'Card tilts toward pointer',
  TimePicker: 'Time of day field',
  ToastHost: 'Where toasts appear',
  ToggleGroup: 'Buttons that stay pressed',
  ToneDot: 'Role-coloured status dot',
  TourShell: 'Guided product tour',
  TransferList: 'Move items between lists',
  TypeWriter: 'Types text with a caret',
  UpdatePrompt: 'New version available',
  VirtualList: 'Renders only visible rows',
}
