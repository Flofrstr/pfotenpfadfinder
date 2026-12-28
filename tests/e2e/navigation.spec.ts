import { expect, test, type Page } from './fixtures'

async function expectSectionAtTop(page: Page, id: string) {
  await expect
    .poll(() =>
      page.locator('#' + id).evaluate(section => {
        const top = section.getBoundingClientRect().top
        const header = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
        return window.scrollY === 0 && section.id === 'hero' ? 0 : Math.abs(top - header)
      }),
    )
    .toBeLessThan(2)
}

for (const mobile of [false, true]) {
  test.describe(mobile ? 'Mobilmenü' : 'Desktopmenü', () => {
    test.use({
      viewport: mobile ? { width: 375, height: 760 } : { width: 1366, height: 820 },
      hasTouch: mobile,
      isMobile: mobile,
      reducedMotion: 'reduce',
    })

    test('Das Angebot führt zu beiden Leistungen und zurück zur Auswahl', async ({ page }) => {
      await page.goto('/')
      await page.evaluate(() => document.fonts.ready)
      const offer = page.locator('section#angebot')
      const title = offer.getByRole('heading', { name: 'Meine Angebote', level: 2, exact: true })
      await expect(page.locator('main :is(#warum-ich, #preise, #faq)')).toHaveCount(0)
      await expect(
        page.locator('script[type="application/ld+json"]').filter({ hasText: 'FAQPage' }),
      ).toHaveCount(0)
      await expect(page.locator('header a[href="/maulkorbberatung"]')).toHaveCount(0)
      await page.locator('#hero').getByRole('link', { name: 'Zum Angebot' }).click()
      await expect(page).toHaveURL('/#angebot')
      await expect(title).toBeInViewport()
      await expect(offer.getByRole('link')).toHaveCount(2)
      await expect(offer.getByRole('link', { name: 'Betreuung & Preisrechner' })).toHaveAttribute(
        'href',
        '/hundebetreuung',
      )
      await expect(
        offer.getByRole('link', { name: 'Betreuung & Preisrechner' }),
      ).toHaveAccessibleDescription(/Tag ab .*Nacht ab/)
      await expect(
        offer.getByRole('link', { name: 'Beratung & Preise' }),
      ).toHaveAccessibleDescription(/Beratung ab .*€/)
      await expect(offer.locator('img')).toHaveCount(2)
      for (const [path, name, subject] of [
        ['/hundebetreuung', 'Hundebetreuung', /Vier Hunde.*Wiese/],
        ['/maulkorbberatung', 'Maulkorbberatung', /Hund mit Drahtmaulkorb/],
      ] as const) {
        const link = offer.locator('a[href="' + path + '"]')
        await expect(link).toBeVisible()
        const photo = link.getByRole('img', { name: subject })
        await photo.scrollIntoViewIfNeeded()
        await photo.evaluate((img: HTMLImageElement) => img.decode())
        await expect(photo).toBeVisible()
        if (mobile) await photo.tap()
        else await link.press('Enter')
        await expect(page).toHaveURL(path)
        await expect(page.getByRole('heading', { level: 1, name, exact: true })).toBeVisible()
        if (path === '/hundebetreuung') {
          await page.getByRole('link', { name: 'Preise & Preisrechner' }).click()
          await expect(page).toHaveURL('/hundebetreuung#preise')
          await expect(page.locator('#preise')).toBeInViewport()
        }
        await expect(page.locator('#preise')).toBeVisible()
        await expect(page.locator('#faq')).toBeVisible()
        await expect(page.locator('#kontakt')).toBeVisible()
        await expect
          .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
          .toBe(page.viewportSize()?.width)
        const back = page.getByRole('link', { name: 'Zurück zum Angebot', exact: true })
        await expect(back).toHaveAttribute('href', '/#angebot')
        await back.click()
        await expect(page).toHaveURL('/#angebot')
        await expect(title).toBeInViewport()
      }
    })

    for (const [path, ids] of [
      ['/', ['angebot', 'about', 'einblicke', 'stimmen', 'kontakt', 'hero']],
      ['/hundebetreuung', ['warum-ich', 'preise', 'faq', 'kontakt']],
      ['/maulkorbberatung', ['preise', 'messanleitung', 'passform', 'faq', 'kontakt']],
    ] as const) {
      test(`Wiederholte Ankersprünge auf ${path} behalten Formular und Seite`, async ({ page }) => {
        await page.goto(path)
        await page.evaluate(() => document.fonts.ready)
        const name = page.locator('form:visible input[name="name"]')
        await name.fill('Muster')
        const requests: string[] = []
        page.on('request', request => {
          if (request.resourceType() === 'document' || request.headers().rsc === '1') {
            requests.push(request.url())
          }
        })
        for (const id of ids) {
          for (let attempt = 0; attempt < 2; attempt++) {
            if (attempt === 1) {
              await page.evaluate(() =>
                window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }),
              )
            }
            const menu = mobile && id !== 'hero'
            if (menu) await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).tap()
            const link = page
              .locator(menu ? '#mobile-navigation-dialog' : 'header')
              .locator(`a[href="${path}#${id}"]`)
            if (mobile) await link.tap()
            else await link.click()
            await expect(page).toHaveURL(path + '#' + id)
            await expectSectionAtTop(page, id)
          }
        }
        await expect(name).toHaveValue('Muster')
        expect(requests).toEqual([])
      })
    }
  })
}

test('Der bisherige Direktlink zu den Preisen führt zur Preisübersicht der Betreuung', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#preise')
  await expect(page).toHaveURL('/hundebetreuung#preise')
  await expect(page.locator('#preise')).toBeInViewport()
  await expect(page.getByRole('button', { name: 'Gesamtpreis berechnen' })).toBeVisible()
})

test('Alte Betreuungslinks behalten Suchparameter und führen zum jeweiligen Abschnitt', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const id of ['warum-ich', 'faq']) {
    await page.goto('/?quelle=test#' + id)
    await expect(page).toHaveURL('/hundebetreuung?quelle=test#' + id)
    await expectSectionAtTop(page, id)
  }
})

test('Kontakt in Kopf- und Fußzeile behält Suchparameter und den Verlauf', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/?quelle=test')
  const contact = page.locator('header .header-contact')
  await contact.click()
  await expect(page).toHaveURL('/?quelle=test#kontakt')
  await expectSectionAtTop(page, 'kontakt')
  const count = await page.evaluate(() => history.length)
  await page.locator('footer').getByRole('link', { name: 'Kontakt', exact: true }).click()
  await expectSectionAtTop(page, 'kontakt')
  expect(await page.evaluate(() => history.length)).toBe(count)
  await page.locator('header .nav-brand').click()
  await expectSectionAtTop(page, 'hero')
  await page.goBack()
  await expect(page).toHaveURL('/?quelle=test#kontakt')
})

test('im kurzen Querformat sind alle Menüpunkte direkt erreichbar', async ({ page }) => {
  await page.setViewportSize({ width: 568, height: 320 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).press('Enter')
  const menu = page.getByRole('dialog')
  await expect(menu.getByRole('button', { name: 'Mobiles Menü schließen' })).toBeFocused()
  await expect(menu.getByRole('link', { name: 'Kontakt' })).toBeInViewport({ ratio: 1 })
  await expect(menu.getByRole('button', { name: 'Auto' })).toBeInViewport({ ratio: 1 })
})

test('die mobile Navigation berücksichtigt den Platz für die Scrollleiste', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#einblicke')
  await page.evaluate(() => document.fonts.ready)
  // Headless Chromium uses overlay scrollbars. Reserve a classic scrollbar's width.
  await page.addStyleTag({ content: '.site-header { width: calc(100% - 15px) }' })
  const header = page.getByRole('banner')
  await expect(header.locator('.header-contact')).toHaveAccessibleName('Kontakt')
  await expect(header.locator('.header-contact svg')).toBeVisible()
  await expect(header.getByRole('button', { name: 'Mobiles Menü öffnen' })).toBeVisible()
  expect(await header.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
})
