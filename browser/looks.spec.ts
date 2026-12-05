import { expect, test } from '@playwright/test'

/**
 * The check that used to be a person opening three apps and comparing.
 *
 * A lost focus ring, a heading that stopped growing, a chip whose padding
 * collapsed — none of it fails a type-check, a behaviour test, an axe audit
 * or a size budget, so the release notes for this kit have said "look at
 * the three apps before and after" since it had three apps. That is slow,
 * it is done under time pressure, and it is done by the person least likely
 * to notice a five-pixel change because they have been staring at it.
 *
 * The showcase renders every component in every material and palette, so it
 * is a superset of what those three apps put on screen. A handful of its
 * cards, compared against a stored picture, catches the same class of
 * regression without anybody opening anything.
 *
 * ## Deliberately small, and deliberately not in CI
 *
 * A baseline per component would be a hundred pictures to regenerate every
 * time a padding changes on purpose, and a wall of noise is ignored like
 * any other wall. These are the shapes that carry the most layout: a row of
 * buttons, a field with its label and error, a chip, a stack, a table.
 *
 * Not in CI because font rendering differs between this machine and a Linux
 * runner, so the baselines would fail on arrival for a reason that has
 * nothing to do with the change. Run it before a release:
 *
 *   pnpm test:browser                    # compare
 *   pnpm test:browser -u                 # accept the new look
 */
const SHOTS = [
  { id: 'action', path: '/c/BaseButton', what: 'a row of buttons' },
  { id: 'form-input', path: '/c/BaseInput', what: 'a field with its label and hint' },
  { id: 'form-password', path: '/c/PasswordInput', what: 'a field with a control inside it' },
  { id: 'basics-chip', path: '/c/BaseChip', what: 'chips, which carry the tinted tones' },
  { id: 'basics-avatars', path: '/c/AvatarStack', what: 'a stack, which overlaps by margin' },
  /* Added when its selected segment turned out to be wearing `bg-surface`
     rather than `control`, so it never grew `brutal`'s edge — a component can
     change how it looks and be in none of these, which is how that went
     unseen. */
  {
    id: 'form-segmented',
    path: '/c/SegmentedControl',
    what: 'a segmented control, whose choice is a surface',
  },
]

/* Two materials, because a material redefines depth, edges and press — the
   two furthest apart catch what one alone would not. */
const MATERIALS = ['quiet', 'brutal'] as const

for (const material of MATERIALS) {
  for (const shot of SHOTS) {
    test(`${material}: ${shot.what}`, async ({ page }) => {
      await page.goto(shot.path)
      /* The preview's own material buttons, not an attribute on <html>:
         the page's appearance dock owns that one and resets it on mount. */
      await page.locator('.stage-mat', { hasText: material }).click()
      /* The dock floats over the bottom of the stage; it is chrome, not the
         component, so it stays out of the picture. */
      await page.addStyleTag({ content: '.dock-wrap { display: none !important }' })

      const target = page.locator('.stage-body')
      await expect(target).toBeVisible()
      await page.evaluate(() => document.fonts.ready)

      await expect(target).toHaveScreenshot(`${shot.id}-${material}.png`, {
        animations: 'disabled',
        /* A hair of tolerance: sub-pixel text rendering moves by a shade
           between runs on the same machine, and a check that cries wolf is
           a check nobody runs twice. */
        maxDiffPixelRatio: 0.01,
      })
    })
  }
}
