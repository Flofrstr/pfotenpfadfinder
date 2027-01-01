import sharp from 'sharp'
import { expect, test, type Page } from './fixtures'

import { FAQ_CATEGORIES, MUZZLE_PRICING, SITE_DATA } from '../../lib/site-data'

const travelFee = /Fahrtkosten|Anfahrt|pro Kilometer|1,60\s*€/i

const canonicalPages = [
  {
    path: '/',
    canonical: SITE_DATA.url,
    title: 'Hundebetreuung und Maulkorbberatung in Gevelsberg | Pfotenpfadfinder',
  },
  {
    path: '/hundebetreuung',
    canonical: `${SITE_DATA.url}/hundebetreuung`,
    title: 'Hundebetreuung in Gevelsberg | Pfotenpfadfinder',
  },
  {
    path: '/maulkorbberatung',
    canonical: `${SITE_DATA.url}/maulkorbberatung`,
    title: 'Maulkorbberatung in Gevelsberg | Pfotenpfadfinder',
  },
  {
    path: '/impressum',
    canonical: `${SITE_DATA.url}/impressum`,
    title: 'Impressum | Pfotenpfadfinder',
  },
  {
    path: '/datenschutz',
    canonical: `${SITE_DATA.url}/datenschutz`,
    title: 'Datenschutzerklärung | Pfotenpfadfinder',
  },
  {
    path: '/agb',
    canonical: `${SITE_DATA.url}/agb`,
    title: 'AGB für die Hundebetreuung | Pfotenpfadfinder',
  },
] as const

function monitorBrowserErrors(page: Page) {
  const errors: string[] = []

  page.on('console', message => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`)
  })
  page.on('pageerror', error => errors.push(`pageerror: ${error.message}`))

  return () => expect(errors, 'Die Route erzeugt Browser- oder Hydration-Fehler').toEqual([])
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&#(\d+);/g, (_match, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_match, code: string) =>
      String.fromCodePoint(Number.parseInt(code, 16)),
    )
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
}

function htmlToText(value: string): string {
  return decodeHtmlEntities(
    value
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim()
}

function normalizeText(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

function sectionFromInitialHtml(html: string, id: string): string {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const section = new RegExp(
    `<section\\b[^>]*\\bid=["']${escapedId}["'][^>]*>[\\s\\S]*?<\\/section>`,
    'i',
  ).exec(html)?.[0]

  expect(section, `SSR-HTML enthält keine <section id="${id}">`).toBeDefined()
  return section ?? ''
}

test('der Ort steht im Seitentitel und einmal im sichtbaren Inhalt der Angebotsseiten', async ({
  page,
}) => {
  for (const [path, section] of [
    ['/', '#about'],
    ['/hundebetreuung', '#warum-ich'],
    ['/maulkorbberatung', '#preise'],
  ]) {
    await page.goto(path)
    await expect(page).toHaveTitle(/in Gevelsberg/)
    await expect(page.locator(section)).toContainText('Gevelsberg')
    expect((await page.locator('main').innerText()).match(/\bGevelsberg\b/g)).toHaveLength(1)
    await expect(page.locator('#hero, .service-intro')).not.toContainText('Gevelsberg')
  }
})

test.describe('kanonische Seiten', () => {
  for (const route of canonicalPages) {
    test(`${route.path} besitzt eindeutige vollständige Metadaten`, async ({ page }) => {
      const assertNoBrowserErrors = monitorBrowserErrors(page)
      const response = await page.goto(route.path, { waitUntil: 'load' })

      expect(response?.status()).toBe(200)
      await expect(page.locator('head title')).toHaveCount(1)
      await expect(page).toHaveTitle(route.title)
      await expect(page.locator('head meta[name="description"]')).toHaveCount(1)
      await expect(page.locator('head link[rel="canonical"]')).toHaveCount(1)
      await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute(
        'href',
        route.canonical,
      )

      const openGraph = {
        title: page.locator('head meta[property="og:title"]'),
        description: page.locator('head meta[property="og:description"]'),
        url: page.locator('head meta[property="og:url"]'),
        image: page.locator('head meta[property="og:image"]'),
        imageAlt: page.locator('head meta[property="og:image:alt"]'),
      }

      for (const tag of Object.values(openGraph)) await expect(tag).toHaveCount(1)
      await expect(openGraph.title).toHaveAttribute('content', route.title)
      await expect(openGraph.url).toHaveAttribute('content', route.canonical)
      await expect(openGraph.image).toHaveAttribute('content', /^https:\/\/.+/)
      await expect(openGraph.imageAlt).not.toHaveAttribute('content', '')
      const image = new URL((await openGraph.image.getAttribute('content')) ?? '')
      expect(image.pathname).toBe((route.path === '/' ? '' : route.path) + '/opengraph-image')
      expect(image.searchParams.get('v')).toBeTruthy()
      await expect(page.locator('head meta[name="twitter:image"]')).toHaveAttribute(
        'content',
        image.href,
      )
      await expect(page.locator('head meta[name="twitter:image:alt"]')).toHaveAttribute(
        'content',
        (await openGraph.imageAlt.getAttribute('content')) ?? '',
      )
      const png = await page.request.get(image.pathname + image.search)
      expect(png.status()).toBe(200)
      expect(png.headers()['content-type']).toContain('image/png')
      const body = await png.body()
      expect([body.readUInt32BE(16), body.readUInt32BE(20)]).toEqual([1200, 630])
      // The title can render normally even when the photo has fallen outside the frame.
      const photo = await sharp(body)
        .extract({ left: 720, top: 150, width: 340, height: 265 })
        .resize(32, 32)
        .greyscale()
        .raw()
        .toBuffer()
      expect(new Set(photo).size, 'Foto in der rechten Bildhälfte').toBeGreaterThan(50)

      await expect(page.locator('head meta[name="twitter:card"]')).toHaveAttribute(
        'content',
        'summary_large_image',
      )
      await expect(page.locator('head meta[name="twitter:title"]')).toHaveAttribute(
        'content',
        route.title,
      )

      const footer = page.getByRole('contentinfo')
      const offers = footer.getByRole('navigation', { name: 'Angebote und Kontakt' })
      for (const [label, path] of [
        ['Hundebetreuung', '/hundebetreuung'],
        ['Maulkorbberatung', '/maulkorbberatung'],
      ]) {
        const link = offers.getByRole('link', { name: label, exact: true })
        await expect(link).toBeVisible()
        await expect(link).toHaveAttribute('href', route.path === path ? '#main-content' : path)
        if (route.path === path) await expect(link).toHaveAttribute('aria-current', 'page')
      }
      const credit = footer.getByRole('link', { name: /^perfux/ })
      await expect(footer).toContainText('Website von perfux')
      await expect(credit).toHaveAttribute(
        'href',
        'https://www.perfux.de/webseiten?utm_source=pfotenpfadfinder-hundebetreuung.de&utm_medium=footer_link&utm_campaign=footer_attribution',
      )
      await expect(credit).toHaveAttribute('target', '_blank')
      await expect(credit).toHaveAttribute('rel', /noopener/)
      const footerContact = footer.getByRole('link', { name: 'Kontakt' })
      await expect(footerContact).toHaveAttribute(
        'href',
        route.path === '/maulkorbberatung' || route.path === '/hundebetreuung'
          ? route.path + '#kontakt'
          : '/#kontakt',
      )
      assertNoBrowserErrors()
    })
  }

  test('eine unbekannte Route ist eine saubere noindex-404', async ({ page }) => {
    const response = await page.goto('/nicht-vorhanden-playwright-smoke', { waitUntil: 'load' })

    expect(response?.status()).toBe(404)
    await expect(page.locator('head title')).toHaveCount(1)
    await expect(page.locator('head meta[name="robots"]')).toHaveCount(1)
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute('content', /noindex/i)
    await expect(page.locator('head link[rel="canonical"]')).toHaveCount(0)
    await expect(page.locator('head meta[property="og:url"]')).toHaveCount(0)
    await expect(page).not.toHaveTitle(canonicalPages[0].title)
  })
})

test.describe('agentenlesbares initiales HTML', () => {
  test('die Startseite enthält Einstiegspreise, Geschichte und Qualifikationen direkt im Inhalt', async ({
    request,
  }) => {
    const response = await request.get('/')
    expect(response.status()).toBe(200)
    const html = await response.text()
    const ids = [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(match => match[1])
    const sections = [
      'hero',
      'about',
      'angebot',
      'qualifikationen',
      'einblicke',
      'stimmen',
      'kontakt',
    ]
    expect(ids.filter(id => sections.includes(id))).toEqual(sections)
    expect(ids).not.toContain('preise')
    expect(ids).not.toContain('faq')
    expect(htmlToText(sectionFromInitialHtml(html, 'hero'))).toContain(
      'Der familiäre Wohlfühlort für deinen Hund',
    )
    const offer = htmlToText(sectionFromInitialHtml(html, 'angebot'))
    expect(offer).toContain(`Tagesbetreuung ab ${SITE_DATA.pricing.dayCare.firstDog} €`)
    expect(offer).toContain(`Urlaubsbetreuung ab ${SITE_DATA.pricing.overnight.firstDog} €`)
    expect(offer).toContain(`Individuelle Beratung ab ${MUZZLE_PRICING.consultation} €`)
    expect(offer).toContain('Anschließend gestalten wir ihn ganz nach eurem Geschmack.')
    expect(offer).not.toMatch(travelFee)
    const about = sectionFromInitialHtml(html, 'about')
    expect(htmlToText(about)).toContain('bis zu drei Hunde gleichzeitig')
    expect(about).toContain('id="geschichte"')
    expect(about).toContain('Schon seit meiner Kindheit begleiten mich Hunde durchs Leben.')
    expect(about).toContain('href="#qualifikationen"')
    expect(htmlToText(sectionFromInitialHtml(html, 'stimmen'))).toContain('Das sagen meine Kunden')
  })

  test('zeigt die Qualifikationen chronologisch und ohne Originaldokumente', async ({
    request,
  }) => {
    const response = await request.get('/')
    expect(response.status()).toBe(200)
    const markup = sectionFromInitialHtml(await response.text(), 'qualifikationen')
    const text = htmlToText(markup)

    const entries = Array.from(markup.matchAll(/<li\b[^>]*>[\s\S]*?<\/li>/g), match =>
      htmlToText(match[0]),
    )
    expect(text).toContain('Erlaubnis & Weiteres')
    expect(text).not.toMatch(/Nachweis/i)
    expect(entries).toEqual([
      expect.stringMatching(/Erste Hilfe am Hund.*Thomas Grethe.*Oktober 2024/),
      expect.stringMatching(/Landeshundegesetz NRW.*Yvonne Hehlke.*Januar 2025/),
      expect.stringMatching(/Theoretische Prüfung bestanden.*Susanne Ronneberg.*März 2025/),
      expect.stringMatching(
        /Erlaubnis zum Betrieb einer Hundepension.*Ennepe-Ruhr-Kreis.*Bescheid aus August 2025/,
      ),
      'Laufende Ausbildung zur Hundepsychologin und Hundetrainerin Seit Januar 2026',
      expect.stringMatching(/Mehrhundehaltung.*Sarah Kopmann.*September 2025/),
      expect.stringMatching(
        /Frustrationstoleranz.*Webinar-Aufzeichnung mit Maren Grote.*Februar 2026/,
      ),
      expect.stringMatching(/Angsthunden.*Jörg Ziemer.*Februar 2026/),
      'Dogwalking Details Webinar mit Theresa Möhn und Marielle Mertins Let the Dogs Out & Mittehunde · Februar 2026',
      expect.stringMatching(/Hundepension führen.*Marion Lindhof.*Juli 2026/),
      'How to Maulkorb Online-Workshop mit Tina Werner Dog around the Blog · August 2026',
      expect.stringMatching(
        /Von Hund zu Hund.*Workshop und Webinar mit Theresa Möhn und Clara Wolf.*Oktober 2026/,
      ),
      expect.stringMatching(
        /^Dogwalking Details Praxisworkshop \(12 Stunden\) mit Theresa Möhn und Marielle Mertins Let the Dogs Out & Mittehunde · Oktober\s*\/\s*November 2026$/,
      ),
      'Hundekontakt planvoll zusammenstellen Online-Seminar mit Alexander Schillack Underdogs · November 2026',
    ])
    const images = markup.match(/<image\b[^>]*>/gi) ?? []
    expect(images).toHaveLength(1)
    expect(images[0]).toContain('href="/illustrationen/rucksack.webp"')
    expect(markup).not.toMatch(/\.pdf|<(?:iframe|object|embed|img)\b|data:application/i)
    expect(text).not.toMatch(
      /Geburtsdatum|geboren|IBAN|Aktenzeichen|Gewerbeummeldung|zertifiziert/i,
    )
  })

  test('enthält die echten Preise bereits ohne Hydration', async ({ request }) => {
    const response = await request.get('/hundebetreuung')
    expect(response.status()).toBe(200)

    const initialHtml = await response.text()
    const priceMarkup = sectionFromInitialHtml(initialHtml, 'preise')
    const priceText = htmlToText(priceMarkup)
    const requiredPrices = [
      SITE_DATA.pricing.dayCare.firstDog,
      SITE_DATA.pricing.overnight.firstDog,
      SITE_DATA.pricing.meetAndGreet.firstDog,
      SITE_DATA.pricing.trialDay.firstDog,
      SITE_DATA.pricing.trialOvernight.firstDog,
    ]

    for (const amount of requiredPrices) {
      expect(priceText).toMatch(new RegExp(`(?:^|\\D)${amount}(?:[,.]00)?\\s*€`))
    }

    expect(priceText).not.toMatch(travelFee)

    for (const amount of new Set(requiredPrices)) {
      expect(priceMarkup).toMatch(new RegExp(`<data\\b[^>]*\\bvalue=["']${amount}["']`, 'i'))
    }
  })

  test('enthält sämtliche FAQ-Fragen und Antworten in semantischen Details', async ({
    request,
  }) => {
    const response = await request.get('/hundebetreuung')
    expect(response.status()).toBe(200)

    const initialHtml = await response.text()
    expect(initialHtml).toContain('"@type":"FAQPage"')
    const faqMarkup = sectionFromInitialHtml(initialHtml, 'faq')
    expect(faqMarkup).toContain('href="/#qualifikationen"')
    expect(faqMarkup).toContain('href="#preise"')
    const faqText = htmlToText(faqMarkup)
    expect(faqText).not.toMatch(travelFee)
    const faqItems = FAQ_CATEGORIES.reduce<Array<{ question: string; answer: string }>>(
      (items, category) => {
        items.push(...category.items)
        return items
      },
      [],
    )

    expect(faqMarkup.match(/<details\b/gi)?.length).toBeGreaterThanOrEqual(faqItems.length)
    expect(faqMarkup.match(/<summary\b/gi)?.length).toBeGreaterThanOrEqual(faqItems.length)

    for (const item of faqItems) {
      expect(faqText).toContain(normalizeText(item.question))
      expect(faqText).toContain(normalizeText(item.answer))
    }
  })
})

test('ein Direktlink führt zum Anfang von Michelles sichtbarer Geschichte', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#geschichte')
  const story = page.locator('#about #geschichte')
  await expect(page).toHaveURL('/#geschichte')
  await expect(story.getByRole('heading', { level: 3 }).first()).toBeInViewport()
  await expect(story.getByRole('heading', { level: 3 })).toHaveText([
    'Meine Geschichte mit Hunden',
    'Der Weg zur Selbstständigkeit',
    'Meine Vision',
  ])
  await expect(story.locator('p').last()).toBeVisible()
  expect(await story.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
})

test('Über mich und die FAQ führen zur Übersicht der Qualifikationen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#about')
  await expect(page.locator('#about')).toContainText(
    'Ich bin Michelle, Gründerin von Pfotenpfadfinder.',
  )
  const section = page.getByRole('region', { name: 'Meine Qualifikationen' })
  await page.getByRole('link', { name: 'Zu meinen Qualifikationen' }).click()
  await expect(page).toHaveURL('/#qualifikationen')
  await expect(section.getByRole('heading', { level: 2 })).toBeInViewport()
  await expect(section.getByRole('listitem')).toHaveCount(14)
  expect(await section.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)

  await page.goto('/hundebetreuung#faq')
  await expect(page.locator('#faq')).not.toContainText('Noch Fragen?')
  await page.getByText('Qualifikation & Erfahrung', { exact: true }).click()
  await page.getByText('Welche Qualifikationen hast du als Hundesitter?', { exact: true }).click()
  await page.getByRole('link', { name: 'Meine Lehrgänge und Seminare ansehen' }).click()
  await expect(page).toHaveURL('/#qualifikationen')
  await expect(section.getByRole('heading', { level: 2 })).toBeInViewport()
})

test.describe('Crawler- und Agenten-Routen', () => {
  test('robots.txt trennt Such-/User-Agenten von Trainingscrawlern', async ({ request }) => {
    const response = await request.get('/robots.txt')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('text/plain')
    const body = await response.text()

    for (const allowedAgent of [
      'OAI-SearchBot',
      'ChatGPT-User',
      'Claude-SearchBot',
      'Claude-User',
    ]) {
      const block = body
        .split(/\r?\n\s*\r?\n/)
        .find(candidate => new RegExp(`^User-Agent: ${allowedAgent}$`, 'im').test(candidate))
      expect(block, `robots.txt enthält keinen Block für ${allowedAgent}`).toBeDefined()
      expect(block).toMatch(/^Allow: \/$/im)
      expect(block).not.toMatch(/^Disallow: \/$/im)
    }

    for (const blockedAgent of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot']) {
      const block = body
        .split(/\r?\n\s*\r?\n/)
        .find(candidate => new RegExp(`^User-Agent: ${blockedAgent}$`, 'im').test(candidate))
      expect(block, `robots.txt enthält keinen Block für ${blockedAgent}`).toBeDefined()
      expect(block).toMatch(/^Disallow: \/$/im)
    }

    expect(body).toContain(`Sitemap: ${SITE_DATA.url}/sitemap.xml`)
  })

  test('sitemap.xml enthält ausschließlich die kanonischen Seiten', async ({ request }) => {
    const response = await request.get('/sitemap.xml')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('xml')
    const body = await response.text()
    const urlEntries = [...body.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(match => match[1])
    const urls = urlEntries.map(entry => {
      const location = entry.match(/<loc>(.*?)<\/loc>/)?.[1]
      expect(location).toBeDefined()
      return decodeHtmlEntities(location ?? '')
    })

    expect(urls).toEqual(canonicalPages.map(route => route.canonical))
    expect(urlEntries.map(entry => entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1])).toEqual([
      '2027-01-01',
      '2027-01-01',
      '2027-01-01',
      '2026-12-30',
      '2027-01-01',
      '2026-12-20',
    ])
    expect(body).not.toMatch(/<(?:changefreq|priority)>/i)

    const homepageImages = [...urlEntries[0].matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(
      match => decodeHtmlEntities(match[1]),
    )

    expect(homepageImages).toEqual([
      SITE_DATA.url + '/album/panorama.webp',
      `${SITE_DATA.url}/pfoten/wiese.webp`,
      `${SITE_DATA.url}/pfoten/maulkorb-beratung.webp`,
      `${SITE_DATA.url}/pfoten/schlappohren.webp`,
      `${SITE_DATA.url}/pfoten/wald.webp`,
      `${SITE_DATA.url}/pfoten/tag.webp`,
      `${SITE_DATA.url}/ueber_mich_michelle-plus-hunde.jpeg`,
      `${SITE_DATA.url}/pfoten/michelle-waldweg.webp`,
      `${SITE_DATA.url}/pfoten/michelle-gassirunde.webp`,
      `${SITE_DATA.url}/Wilma.jpeg`,
      `${SITE_DATA.url}/Pino.jpeg`,
      `${SITE_DATA.url}/Filou.jpeg`,
      `${SITE_DATA.url}/Bea_u._G%C3%BCnni.jpeg`,
      `${SITE_DATA.url}/Orca.jpeg`,
      `${SITE_DATA.url}/Fiebi.jpeg`,
      `${SITE_DATA.url}/Frieda.jpeg`,
    ])
    expect(
      [...urlEntries[1].matchAll(/<image:loc>(.*?)<\/image:loc>/g)].map(match => match[1]),
    ).toEqual(
      ['pause', 'sonne', 'waldtrio', 'wiesenfreunde', 'wiesenlauf'].map(
        name => `${SITE_DATA.url}/pfoten/${name}.webp`,
      ),
    )
    expect(urlEntries[2]).toContain(
      `<image:loc>${SITE_DATA.url}/album/drahtmaulkorb.jpg</image:loc>`,
    )
    expect(urlEntries.slice(3).join('')).not.toContain('<image:image>')
  })

  test('llms.txt beschreibt Fakten, Preise, Voraussetzungen und direkte Links', async ({
    request,
  }) => {
    const response = await request.get('/llms.txt')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('text/plain')
    const body = normalizeText(await response.text())

    for (const area of SITE_DATA.serviceAreas) expect(body).toContain(area)
    for (const requirement of SITE_DATA.requirements) expect(body).toContain(requirement)
    for (const link of [
      '/#about',
      '/#geschichte',
      '/#angebot',
      '/#kontakt',
      '/hundebetreuung',
      '/hundebetreuung#preise',
      '/hundebetreuung#faq',
      '/maulkorbberatung',
      '/maulkorbberatung#messanleitung',
      '/maulkorbberatung#preise',
      '/maulkorbberatung#faq',
    ])
      expect(body).toContain(`(${SITE_DATA.url}${link})`)
    expect(body).not.toContain('/#preise')
    expect(body).not.toContain('/#faq')
    expect(body).not.toMatch(/\/(geschichte|qualifikationen|preise)[#)]/)

    expect(body).toMatch(/35,00\s*€/)
    expect(body).toMatch(/40,00\s*€/)
    expect(body).toMatch(/Kennenlernen mit Gassirunde: 25,00\s*€/)
    expect(body).not.toMatch(/Zahlungseingang|Terminbestätigung/)
    expect(body).toContain(SITE_DATA.availability.detail)
    expect(body).not.toMatch(/keine Kapazitäten/i)
    expect(body).not.toMatch(travelFee)
    expect(body).toContain(SITE_DATA.contact.email)
    expect(body).not.toContain('PetCareService')
  })

  test('contact-form.html bleibt ein noindex-Blueprint mit identischen Feldnamen', async ({
    request,
  }) => {
    const response = await request.get('/contact-form.html')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('text/html')
    const body = await response.text()

    expect(body).toMatch(/<meta\b[^>]*name=["']robots["'][^>]*content=["']noindex, nofollow["']/i)
    expect(body).toMatch(/<form\b[^>]*action=["']\/contact-form\.html["'][^>]*method=["']POST["']/i)
    for (const field of ['form-name', 'bot-field', 'name', 'email', 'phone', 'message']) {
      expect(body).toMatch(new RegExp(`\\bname=["']${field}["']`))
    }
  })
})

test('Next liefert die Schutz-Header auf allen öffentlichen Seiten aus', async ({ request }) => {
  for (const { path } of canonicalPages) {
    const response = await request.get(path)
    expect(response.status()).toBe(200)
    expect(response.headers()).toMatchObject({
      'content-security-policy': expect.stringContaining(
        "base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
      ),
      'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'DENY',
    })
    const policy = response.headers()['content-security-policy']
    expect(policy).toContain("script-src-attr 'none'")
    if (process.env.CI) {
      expect(policy).toContain("connect-src 'self'")
      expect(policy).toContain("frame-src 'none'")
      expect(policy).not.toContain('app.netlify.com')
    }
    expect(response.headers()['x-robots-tag']).toBeUndefined()
  }
})

test('AGB sind per Footer erreichbar, verlinken alle Abschnitte und bieten das PDF an', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('footer').getByRole('link', { name: 'AGB', exact: true }).click()
  await expect(page).toHaveURL('/agb')
  const main = page.getByRole('main')
  await expect(main.getByRole('heading', { level: 2 })).toHaveCount(9)
  const links = main.getByRole('navigation').getByRole('link')
  await expect(links).toHaveCount(9)
  for (const [i, link] of (await links.all()).entries()) {
    await expect(link).toHaveAttribute('href', '#paragraf-' + (i + 1))
  }
  await links.nth(7).click()
  await expect(page.locator('#paragraf-8 h2')).toBeInViewport()
  await expect(main.getByRole('table')).toHaveCount(2)
  await expect(main.getByRole('cell', { name: 'Kostenfrei' })).toHaveCount(2)
  const downloading = page.waitForEvent('download')
  await main.getByRole('link', { name: 'AGB als PDF herunterladen' }).click()
  const file = await downloading
  expect(file.suggestedFilename()).toBe('AGB Pfotenpfadfinder.pdf')
  expect(await file.failure()).toBeNull()
})

for (const [service, url] of [
  ['Betreuung', '/#kontakt'],
  ['Maulkorbberatung', '/maulkorbberatung#kontakt'],
] as const) {
  test(`Leselinks bei ${service} erhalten die Eingaben und bestätigen das Pflichtfeld nicht`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(url)
    const form = page.getByRole('form', { name: service, exact: true })
    const terms = form.getByRole('link', { name: 'AGB', exact: true })
    if (service === 'Betreuung') await expect(terms).toHaveAttribute('href', '/agb')
    else await expect(terms).toHaveCount(0)
    const name = form.getByRole('textbox', { name: 'Name', exact: true })
    await name.fill('Muster')
    for (const path of service === 'Betreuung' ? ['/datenschutz', '/agb'] : ['/datenschutz']) {
      const popup = page.waitForEvent('popup')
      await form.locator('a[href="' + path + '"]').click()
      const info = await popup
      await expect(info).toHaveURL(new URL(path, page.url()).href)
      await info.close()
      await expect(form.getByRole('checkbox')).not.toBeChecked()
      await expect(name).toHaveValue('Muster')
    }
  })
}

test('Rechtstexte bleiben bei 320 Pixeln ohne seitliches Scrollen lesbar', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  for (const route of ['/datenschutz', '/impressum', '/agb']) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  }
})

test('die Verfügbarkeit bleibt auch nach dem Jahreswechsel beim Betreuungsformular sichtbar', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2027-01-01T10:00:00+01:00'))
  await page.goto('/#kontakt')
  const panel = page.locator('#contact-panel')
  for (const text of Object.values(SITE_DATA.availability)) {
    await expect(panel.getByText(text, { exact: false })).toBeVisible()
  }
  await expect(page.getByRole('form', { name: 'Betreuung', exact: true })).toBeVisible()
})
