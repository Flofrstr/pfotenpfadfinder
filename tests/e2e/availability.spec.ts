import { expect, test } from '@playwright/test'

test('der Betreuungshinweis erscheint einmal pro Sitzung und lässt sich mit Escape schließen', async ({
  page,
}) => {
  await page.goto('/')
  const notice = page.getByRole('dialog', { name: /Hundebetreuung.*vereinzelt freie Termine/ })
  await expect(notice).toBeVisible()
  await expect(notice).toHaveAccessibleDescription(
    'Kurzfristige Anfragen und Notfallaufnahmen sind nicht möglich.',
  )
  await expect(notice).not.toContainText(/Probetag|Probetermin/i)
  await expect(notice.getByRole('button', { name: 'Hinweis schließen' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(notice.getByRole('button', { name: 'Alles klar' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(notice).toBeHidden()
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')

  await page.reload()
  await expect(page.getByRole('button', { name: 'Theme wechseln' })).toBeEnabled()
  await expect(notice).toBeHidden()
  await page.locator('header .header-contact').click()
  await expect(page).toHaveURL('/#kontakt')
})

test('der Hinweis passt auch auf kleine dunkle Bildschirme mit reduzierter Bewegung', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/')
  const notice = page.getByRole('dialog', { name: /Hundebetreuung/ })
  await expect(notice).toBeVisible()
  await expect(notice).toHaveCSS('animation-name', 'none')
  await page.evaluate(() => document.fonts.ready)
  for (const [width, height] of [
    [320, 568],
    [568, 320],
  ]) {
    await page.setViewportSize({ width, height })
    await expect(notice).toBeInViewport({ ratio: 1 })
    expect(await notice.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
    await expect(notice.getByRole('button', { name: 'Hinweis schließen' })).toBeInViewport()
  }
  await notice.getByRole('button', { name: 'Alles klar' }).click()
  await expect(notice).toBeHidden()
})

test('Direkteinstiege zu Kontakt und Maulkorbberatung bleiben ohne Popup', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#kontakt')
  const panel = page.locator('#contact-panel')
  await expect(panel).toBeInViewport()
  await expect(panel).toContainText(
    'Kurzfristige Anfragen und Notfallaufnahmen sind nicht möglich.',
  )
  await expect(page.locator('main')).not.toContainText(/keine Kapazitäten/i)
  await page.locator('#kontakt').getByText('Maulkorbberatung', { exact: true }).click()
  await expect(panel).toBeHidden()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.goto('/maulkorbberatung')
  await page.locator('header .header-contact').click()
  await expect(page.getByRole('form', { name: 'Maulkorbberatung' })).toBeInViewport()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
