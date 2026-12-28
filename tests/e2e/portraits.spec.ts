import { expect, test } from './fixtures'
import { portraits } from '../../lib/dog-portraits'

test('Jede der 20 Zeichnungen lädt erst beim Öffnen ihr eigenes Foto statt eines Panorama-Ausschnitts.', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const originals: string[] = []
  page.on('request', req => {
    const url = new URL(req.url())
    if (url.pathname.startsWith('/album/portraits/')) originals.push(url.pathname)
  })
  const seen = new Set<string>()
  for (const [path, count] of [
    ['/', 11],
    ['/hundebetreuung', 9],
    ['/maulkorbberatung', 2],
  ] as const) {
    originals.length = 0
    await page.goto(path)
    if (path === '/') {
      await expect(page.locator('#angebot [data-dog]')).toHaveCount(0)
      await expect(page.locator('#about [data-dog]')).toHaveAttribute('data-dog', 'langhaar')
      await expect(page.locator('#einblicke [data-dog="cane-corso"]')).toBeVisible()
    } else if (path === '/hundebetreuung') {
      await page.getByRole('button', { name: '3 Hunde auswählen' }).click()
      await expect(page.locator('#preise [data-dog]')).toHaveCount(2)
      await expect(page.locator('#faq [data-dog]')).toHaveCount(4)
      await expect(page.locator('#faq [data-dog="rauchhaar"]')).toBeVisible()
      await expect(page.locator('main [data-dog="schlappohren"]')).toBeVisible()
    }
    const modal = page.getByRole('dialog', { name: 'Foto und Zeichnung' })
    const buttons = page.locator('main [data-dog]')
    await expect(buttons).toHaveCount(count)
    expect(originals).toEqual([])
    for (const button of await buttons.all()) {
      const id = await button.getAttribute('data-dog')
      const entry = Object.entries(portraits).find(([key]) => key === id)
      if (!entry) throw new Error('Unbekannter Hund')
      const [key, dog] = entry
      await button.evaluate(n => n.scrollIntoView({ block: 'center', behavior: 'instant' }))
      await button.click()
      await expect(modal.getByRole('heading')).toHaveCount(0)
      await expect(modal).not.toContainText('Aus dem Rudel')
      await expect(modal).not.toContainText(dog.description)
      await expect(modal.getByRole('img', { name: 'Zeichnung – ' + dog.description })).toBeVisible()
      const photo = modal.getByRole('img', { name: 'Originalfoto – ' + dog.photo })
      const src = '/album/portraits/' + key + '.webp'
      await expect(photo).toHaveAttribute('src', src)
      await photo.evaluate((img: HTMLImageElement) => img.decode())
      expect(originals).toContain(src)
      expect(
        await photo.evaluate((img: HTMLImageElement) => img.naturalWidth === img.naturalHeight),
      ).toBe(true)
      await expect(modal.locator('use')).toHaveAttribute(
        'href',
        '#' + (await button.locator(':scope > g').getAttribute('id')),
      )
      if (key === 'weiss' || key === 'stehohren' || key === 'blaue-augen') {
        // The portrait needs to work as a self-contained drawing inside the dialog.
        await expect(button.locator('image, pattern, [fill^="url("]')).toHaveCount(0)
        await expect(button.locator('path.fill-paper').first()).toBeVisible()
      }
      await expect
        .poll(() => modal.locator('use').evaluate((n: SVGUseElement) => n.getBBox().width))
        .toBeGreaterThan(0)
      await page.keyboard.press('Escape')
      await expect(modal).toBeHidden()
      await expect(button).toBeFocused()
      seen.add(key)
    }
  }
  expect(seen).toEqual(new Set(Object.keys(portraits)))
})

test('Mit Tastatur, Wischen und Schließen zurück zur gewählten Zeichnung', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.goto('/hundebetreuung#faq')
  await expect(page.getByRole('switch', { name: 'Dunkelmodus' })).toBeChecked()
  const dog = page.getByRole('button', { name: /Australian Shepherd – Originalfoto/ })
  await expect(dog).toBeInViewport()
  await dog.press('Enter')
  const modal = page.getByRole('dialog', { name: 'Foto und Zeichnung' })
  await expect(modal).toBeVisible()
  await page.keyboard.press('ArrowRight')
  const photo = modal.getByRole('img', { name: /Originalfoto/ })
  await expect(photo).toHaveAttribute('src', '/album/portraits/locken.webp')
  await photo.dispatchEvent('touchstart', {
    touches: [{ identifier: 0, clientX: 42, clientY: 106 }],
  })
  await photo.dispatchEvent('touchend', {
    changedTouches: [{ identifier: 0, clientX: 195, clientY: 112 }],
  })
  await expect(photo).toHaveAttribute('src', '/album/portraits/blaue-augen.webp')
  expect(await modal.evaluate(e => e.scrollWidth <= e.clientWidth)).toBe(true)
  await modal.getByLabel('Porträt schließen').click()
  await expect(dog).toBeFocused()
  await dog.press('Space')
  await expect(modal).toBeVisible()
  await page.mouse.click(2, 2)
  await expect(modal).toBeHidden()
})

test('Der Pfadfinderhund reagiert auf Klicks und respektiert reduzierte Bewegung', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#about')
  const dog = page.locator('#about').getByRole('button', { name: 'Pfadfinderhund begrüßen' })
  const hat = dog.locator('.scout-hat')
  await hat.hover()
  await hat.click()
  await expect(dog).toHaveAttribute('data-greeting', 'peek')
  const names = await dog.evaluate(el =>
    el
      .getAnimations({ subtree: true })
      .map(a => (a instanceof CSSAnimation ? a.animationName : '')),
  )
  expect(names).toEqual(expect.arrayContaining(['scout-tip', 'scout-peek', 'tail-wag']))
  await expect(dog).not.toHaveAttribute('data-greeting')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await hat.hover()
  expect(await dog.evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0)
  await dog.press('Enter')
  await expect(dog.locator('.scout-eyes')).toHaveCSS('opacity', '1')
  expect(await dog.evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0)
  await expect(dog.locator('.scout-eyes')).toHaveCSS('opacity', '0')
  await expect(page.locator('header .nav-brand')).toHaveAttribute('href', '/#hero')
})
