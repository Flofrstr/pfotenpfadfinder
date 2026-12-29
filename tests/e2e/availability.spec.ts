import { expect, test, type Locator } from './fixtures'
import { CARE_AVAILABILITY } from '../../lib/site-data'

async function expectCareNotice(container: Locator) {
  const notice = container.getByRole('note').filter({ hasText: CARE_AVAILABILITY.headline })
  await expect(notice).toBeVisible()
  await expect(notice).toContainText(CARE_AVAILABILITY.detail)
  await expect(notice).not.toContainText(/Probetag|Probetermin/i)
  expect(await notice.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
}

test('Beim Erstbesuch bleibt die Startseite frei und nur das Betreuungsangebot zeigt den Hinweis', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Theme wechseln' })).toBeEnabled()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
  await page.locator('#hero a[href="#angebot"]').click()

  const offers = page.locator('#angebot')
  const care = offers.getByRole('article').filter({ hasText: 'Hundebetreuung' })
  const advice = offers.getByRole('article').filter({ hasText: 'Maulkorbberatung' })
  await expectCareNotice(care)
  await expect(care.getByRole('link')).toHaveAccessibleDescription(
    /Nur noch vereinzelt freie Termine/,
  )
  await expect(advice.getByRole('note')).toHaveCount(0)
  await page.evaluate(() => document.fonts.ready)
  const links = await offers
    .getByRole('link')
    .evaluateAll(items => items.map(el => el.getBoundingClientRect().top))
  expect(links[0]).toBeCloseTo(links[1], 0)
})

test('Auch auf kleinen Bildschirmen steht die Verfügbarkeit direkt bei der Betreuung', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('/#angebot')
  await expectCareNotice(page.locator('#angebot'))
  await page.goto('/hundebetreuung')
  await expectCareNotice(page.locator('.service-intro'))
  await expect(page.getByRole('dialog')).toHaveCount(0)
  const request = page.getByRole('link', { name: 'Anfragen', exact: true })
  await request.click()
  await expect(page).toHaveURL('/hundebetreuung#kontakt')
  // The vacation dates come before the form on small screens.
  await expect(page.locator('#contact-title')).toBeInViewport()
  const panel = page.locator('#contact-panel')
  await panel.getByRole('note').scrollIntoViewIfNeeded()
  await expect(panel.getByRole('note')).toBeInViewport({ ratio: 1 })
  await page.locator('#kontakt').getByText('Maulkorbberatung', { exact: true }).click()
  await expect(panel).toBeHidden()
  await request.click()
  await expectCareNotice(panel)
})

test('Beim Wechsel zur Maulkorbberatung verschwindet der Betreuungshinweis', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#kontakt')
  const panel = page.locator('#contact-panel')
  await expect(panel).toBeInViewport()
  await expectCareNotice(panel)
  await expect(page.locator('main')).not.toContainText(/keine Kapazitäten/i)
  await page.locator('#kontakt').getByText('Maulkorbberatung', { exact: true }).click()
  await expect(panel).toBeHidden()
  await expect(page.locator('#kontakt').getByText(CARE_AVAILABILITY.headline)).toBeHidden()
  await page.goto('/maulkorbberatung')
  await page.locator('header .header-contact').click()
  await expect(page.getByRole('form', { name: 'Maulkorbberatung' })).toBeInViewport()
  await expect(page.getByText(CARE_AVAILABILITY.headline)).toBeHidden()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
