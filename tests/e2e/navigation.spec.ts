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

const labels = ['Startseite', 'Hundebetreuung', 'Maulkorbberatung']

for (const mobile of [false, true]) {
  test.describe(mobile ? 'Mobilmenü' : 'Desktopmenü', () => {
    test.use({
      viewport: mobile ? { width: 375, height: 760 } : { width: 1366, height: 820 },
      hasTouch: mobile,
      isMobile: mobile,
      reducedMotion: 'reduce',
    })

    test('Beide Leistungen sind ohne Untermenü direkt erreichbar', async ({ page }) => {
      await page.goto('/')
      const nav = page.getByRole('navigation', {
        name: mobile ? 'Mobile Hauptnavigation' : 'Hauptnavigation',
        exact: true,
      })
      const care = nav.getByRole('link', { name: 'Hundebetreuung', exact: true })
      const muzzle = nav.getByRole('link', { name: 'Maulkorbberatung', exact: true })
      const openMenu = page.getByRole('button', { name: 'Mobiles Menü öffnen' })
      if (mobile) await openMenu.tap()
      await expect(nav.getByText(/^(Alle )?Angebote$/)).toHaveCount(0)
      await expect(nav.locator('.section-link')).toHaveText(labels)
      await expect(nav.locator('details[open]')).toHaveCount(0)
      await expect(care).toHaveAttribute('href', '/hundebetreuung')
      await expect(muzzle).toHaveAttribute('href', '/maulkorbberatung')
      if (mobile) await care.tap()
      else await care.press('Enter')
      await expect(page).toHaveURL('/hundebetreuung')
      if (mobile) await openMenu.tap()
      await expect(care).toHaveAttribute('aria-current', 'page')
      if (mobile) await muzzle.tap()
      else await muzzle.click()
      await expect(page).toHaveURL('/maulkorbberatung')
      await expect(page.getByRole('dialog')).toBeHidden()
    })

    test('Die drei Seiten und ihre Abschnitte bleiben nach einem Seitenwechsel erreichbar', async ({
      page,
    }) => {
      await page.goto('/hundebetreuung#preise')
      const nav = page.getByRole('navigation', {
        name: mobile ? 'Mobile Hauptnavigation' : 'Hauptnavigation',
        exact: true,
      })
      for (const [label, href] of [
        ['Maulkorbberatung', '/maulkorbberatung#messanleitung'],
        ['Startseite', '/#einblicke'],
        ['Hundebetreuung', '/hundebetreuung#faq'],
        ['Maulkorbberatung', '/maulkorbberatung#faq'],
        ['Startseite', '/#angebot'],
      ] as const) {
        if (mobile) await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).tap()
        await expect(nav.locator('.section-link')).toHaveText(labels)
        const sections = nav.getByLabel(label + ' – Abschnitte')
        const link = nav.locator('a[href="' + href + '"]')
        if (mobile) {
          await sections.tap()
          await link.tap()
        } else {
          await sections.press('Enter')
          await link.press('Enter')
        }
        await expect(page).toHaveURL(href)
        await expect(page.getByRole('dialog')).toBeHidden()
        await expect(page.locator('header details[open]')).toHaveCount(0)
        await expectSectionAtTop(page, href.split('#')[1])
        await expect(page.locator('header nav [aria-current=page]')).toHaveText(label)
      }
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
      await expect(page.locator('header a[href="/maulkorbberatung"]')).toHaveCount(1)
      await page.locator('#hero').getByRole('link', { name: 'Mein Angebot' }).click()
      await expect(page).toHaveURL('/#angebot')
      await expect(title).toBeInViewport()
      await expect(page.locator('header a[href="/#about"]')).not.toHaveAttribute(
        'aria-current',
        'location',
      )
      await expect(offer.getByRole('link')).toHaveCount(2)
      await expect(
        offer.getByRole('link', { name: 'Zur Übersicht – Hundebetreuung' }),
      ).toHaveAttribute('href', '/hundebetreuung')
      await expect(
        offer.getByRole('link', { name: 'Zur Übersicht – Hundebetreuung' }),
      ).toHaveAccessibleDescription(/Tagesbetreuung ab\s35\s€(?: ·)? Urlaubsbetreuung ab\s40\s€/)
      await expect(
        offer.getByRole('link', { name: 'Zur Übersicht – Maulkorbberatung' }),
      ).toHaveAccessibleDescription(/In Gevelsberg · ab\s35\s€/)
      await expect(offer.locator('img')).toHaveCount(2)
      for (const [path, name, subject] of [
        ['/hundebetreuung', 'Hundebetreuung', /Vier Hunde.*Wiese/],
        ['/maulkorbberatung', 'Maulkorbberatung', /Hund mit Drahtmaulkorb/],
      ] as const) {
        const link = offer.locator('a[href="' + path + '"]')
        await expect(link).toBeVisible()
        const photo = offer.getByRole('img', { name: subject })
        await photo.scrollIntoViewIfNeeded()
        await photo.evaluate((img: HTMLImageElement) => img.decode())
        await expect(photo).toBeVisible()
        if (mobile) {
          // A stretched link keeps the image tappable without swallowing the heading or description.
          const box = await photo.boundingBox()
          if (!box) throw new Error('Das Angebotsfoto fehlt')
          await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2)
        } else await link.press('Enter')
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
        const back = page.getByRole('link', { name: 'Zurück zu meinen Angeboten', exact: true })
        await expect(back).toHaveAttribute('href', '/#angebot')
        await back.click()
        await expect(page).toHaveURL('/#angebot')
        await expect(title).toBeInViewport()
      }
    })

    for (const [path, ids] of [
      ['/', ['angebot', 'about', 'qualifikationen', 'einblicke', 'stimmen', 'kontakt', 'hero']],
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
            const menu = mobile && id !== 'hero' && id !== 'angebot'
            if (menu) await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).tap()
            const navigation = page.locator(menu ? '#mobile-navigation-dialog' : 'header')
            if (id !== 'hero' && id !== 'angebot' && id !== 'kontakt') {
              const toggle = navigation.locator(
                'details:has(a[href="' + path + '#' + id + '"]) summary',
              )
              if (mobile) await toggle.tap()
              else await toggle.click()
            }
            const link =
              id === 'angebot'
                ? page.getByRole('link', { name: 'Mein Angebot', exact: true })
                : id === 'hero'
                  ? navigation.locator('.nav-brand')
                  : navigation.locator(`a[href="${path}#${id}"]`)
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

test('Desktop- und Mobilmenü zeigen dieselben Seiten und markieren den aktuellen Abschnitt', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [path, anchor, current] of [
    ['/', 'qualifikationen', 'Startseite'],
    ['/hundebetreuung', 'preise', 'Hundebetreuung'],
    ['/maulkorbberatung', 'passform', 'Maulkorbberatung'],
  ] as const) {
    await page.setViewportSize({ width: 1024, height: 768 })
    await page.goto(path + '#' + anchor)
    await page.evaluate(() => document.fonts.ready)
    const header = page.getByRole('banner')
    const desktop = header.getByRole('navigation')
    await expect(desktop.locator('.section-link:visible')).toHaveText([...labels])
    await expect(desktop.locator('[aria-current="page"]')).toHaveText(current)
    await expect(desktop.locator('[aria-current="location"]')).toHaveAttribute(
      'href',
      path + '#' + anchor,
    )
    const expected = await page
      .locator('main > section.page-section')
      .evaluateAll(nodes => nodes.map(node => '#' + node.id))
    // Account for a desktop browser with a classic scrollbar.
    await page.addStyleTag({ content: '.site-header { width: calc(100% - 15px) }' })
    for (const width of [1024, 1152, 1200, 1280, 1360, 1400, 1440, 1536, 1600, 1920, 2250]) {
      await page.setViewportSize({ width, height: 800 })
      expect(
        await header.evaluate(el => el.scrollWidth <= el.clientWidth),
        path + ' ' + width,
      ).toBe(true)
      const positions = await header
        .locator('.nav-brand, nav > ul > li, .header-theme, .header-contact')
        .evaluateAll(elements => elements.map(element => element.getBoundingClientRect()))
      const wide = width >= 1600
      const linkGap = wide ? 20 : 16
      if (width >= 1400) {
        const content = await page
          .locator(path === '/' ? '.section-profile' : '.service-intro .container > div')
          .boundingBox()
        if (!content) throw new Error('Hauptinhalt fehlt')
        const centered = await header.evaluate(el => el.getBoundingClientRect().width / 2)
        const left = centered - content.width / 2
        expect(positions[0].left).toBeCloseTo(left, 0)
        expect(positions.at(-1)!.right).toBeCloseTo(left + content.width, 0)
      }
      const controlGap = wide ? 16 : 12
      const center = positions[0].top + positions[0].height / 2
      for (let i = 1; i < positions.length; i++) {
        expect(positions[i].top + positions[i].height / 2, path + ' at ' + width).toBeCloseTo(
          center,
          0,
        )
        const gap = positions[i].left - positions[i - 1].right
        // The theme switch and contact button stay closer than the navigation links.
        expect(gap, path + ' at ' + width + ' px, gap ' + i).toBeGreaterThanOrEqual(
          i === positions.length - 1 ? controlGap : linkGap,
        )
      }
    }

    await page.setViewportSize({ width: 375, height: 760 })
    await page.goto(path + '#' + anchor)
    await expectSectionAtTop(page, anchor)
    // Use the visible button position: locator.click() can scroll a sticky header
    // away from the section under test when the root has scroll-padding-top.
    const openHere = async () => {
      const button = page.getByRole('button', { name: 'Mobiles Menü öffnen' })
      const box = await button.boundingBox()
      if (!box) throw new Error('Menübutton fehlt')
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
      await expect(page.getByRole('dialog')).toBeVisible()
    }
    await openHere()
    await expectSectionAtTop(page, anchor)
    const menu = page.getByRole('navigation', { name: 'Mobile Hauptnavigation' })
    await expect(menu.locator('.section-link:visible, .menu-contact')).toHaveText([
      ...labels,
      'Kontakt',
    ])
    await expect(menu.locator('[aria-current="page"]')).toHaveText(current)
    await menu.getByLabel(current + ' – Abschnitte').click()
    const links = await menu
      .getByRole('link')
      .evaluateAll(elements => elements.map(element => element.getAttribute('href')))
    expect(links.filter(href => href?.startsWith(path + '#') && href !== '/#hero')).toEqual(
      expected.map(hash => path + hash),
    )
    await expect(menu.locator('[aria-current="location"]')).toHaveAttribute(
      'href',
      path + '#' + anchor,
    )
    await menu.getByRole('link', { name: 'Kontakt' }).click()
    await expectSectionAtTop(page, 'kontakt')
    await openHere()
    await expectSectionAtTop(page, 'kontakt')
    await expect(menu.getByRole('link', { name: 'Kontakt' })).toHaveAttribute(
      'aria-current',
      'location',
    )
    await page.keyboard.press('Escape')
  }
})

test('Abschnitte lassen sich einzeln aufklappen, mit Escape und durch einen Klick außerhalb schließen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/impressum')
  const nav = page.locator('header nav')
  await expect(nav.locator('.section-link')).toHaveText(labels)
  const home = nav.getByLabel('Startseite – Abschnitte')
  const care = nav.getByLabel('Hundebetreuung – Abschnitte')
  await home.click()
  await expect(nav.getByRole('link', { name: 'Fotoalbum' })).toBeVisible()
  await care.click()
  await expect(nav.locator('details[open]')).toHaveCount(1)
  await expect(nav.getByRole('link', { name: 'Fotoalbum' })).toBeHidden()
  await page.keyboard.press('Tab')
  await expect(nav.getByRole('link', { name: 'Was mir wichtig ist' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(care).toBeFocused()
  await expect(nav.locator('details[open]')).toHaveCount(0)
  await home.click()
  await page.locator('h1').click()
  await expect(nav.locator('details[open]')).toHaveCount(0)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).press('Enter')
  const dialog = page.getByRole('dialog')
  const toggle = dialog.getByLabel('Startseite – Abschnitte')
  await toggle.press('Enter')
  await expect(dialog.getByRole('link', { name: 'Fotoalbum' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await expect(dialog.locator('details[open]')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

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
