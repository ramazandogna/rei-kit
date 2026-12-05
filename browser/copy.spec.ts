import { expect, test } from '@playwright/test'

/**
 * The copy buttons on this site say that they copied.
 *
 * All three were written by hand — a pill in a code block's bar, another in
 * the install card, the install command itself in the hero — and all three
 * lost the live region on the way, so the tick appeared and a reader who
 * could not see it was told nothing. That is what `CopyButton` exists to
 * carry and what `variant="unstyled"` now lets a different shape keep.
 *
 * Checked here rather than in jsdom because what is being asserted is that
 * the region is in the page the reader gets, not that a component renders
 * one when mounted alone.
 */
test('every copy button on the page owns a live region', async ({ page }) => {
  /* The home install command, the docs install card, the kit's own
     CopyButton preview and a code block's bar: the four places a copy button
     lives now that the page is split into routes. */
  const silent: string[] = []
  let count = 0
  for (const path of ['/', '/docs/install', '/c/CopyButton', '/c/CodeBlock']) {
    await page.goto(path)
    await page.locator('button:has-text("Copy"), button[aria-label*="opy"]').first().waitFor()
    const buttons = page.locator('button:has-text("Copy"), button[aria-label*="opy"]')
    const here = await buttons.count()
    count += here

    for (let i = 0; i < here; i += 1) {
      const button = buttons.nth(i)
      if ((await button.locator('[role="status"][aria-live]').count()) === 0) {
        silent.push(`${path}: ${(await button.getAttribute('class')) ?? `button ${i}`}`)
      }
    }
  }

  /* If the selector ever stops matching, this would pass by checking
     nothing. */
  expect(count).toBeGreaterThan(2)

  expect(silent).toEqual([])
})
