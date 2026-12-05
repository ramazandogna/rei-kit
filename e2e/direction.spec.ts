import { expect, test } from '@playwright/test'

/**
 * The page's own controls read the arrow keys the way the kit's do.
 *
 * `ArrowRight` means "next" only where the writing runs left to right. The
 * kit fixed this in ten of its own controls in 2.23.0 and `AGENTS.md` asks
 * anything written beside them to read the key through `horizontalStep` —
 * and then this site's palette picker, a file that imports the kit, did not.
 * Under the direction toggle at the top of the same page, its arrows walked
 * backwards through the row.
 *
 * Nothing else catches it: the code type-checks, the styles are already
 * logical, and the keys are the same keys. It takes a browser with `dir` set
 * and a press.
 */
test("the site's looks matrix mirrors its arrows under RTL", async ({ page }) => {
  /* The palette picker this once drove is gone; the home page's looks matrix
     is the site's own arrow-key grid now, and reads the direction the same
     way, so it is the one that can regress. */
  await page.goto('/')
  const matrix = page.locator('.looks-matrix')
  await matrix.scrollIntoViewIfNeeded()

  const column = () => page.evaluate(() => Number(document.activeElement?.getAttribute('data-c')))
  const pressRight = async () => {
    await page.locator('.looks-tile[data-r="0"][data-c="3"]').focus()
    await page.keyboard.press('ArrowRight')
    return column()
  }

  expect(await pressRight()).toBe(4)

  await page.evaluate(() => {
    document.documentElement.dir = 'rtl'
  })
  expect(await page.evaluate(() => document.documentElement.dir)).toBe('rtl')

  /* Right is the other way now, so the same press lands behind it. */
  expect(await pressRight()).toBe(2)
})
