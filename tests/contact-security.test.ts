import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'

import contact, { config } from '../netlify/edge-functions/contact'
import otherForms, { config as otherConfig } from '../netlify/edge-functions/form-routes'
import limits from '../lib/contact-limits.json'

const origin = 'https://site.example'
const action = origin + '/contact-form.html'
const deploy = { context: 'production', published: true, id: 'local' }
const common = {
  'form-name': 'contact',
  'bot-field': '',
  anfrageart: 'kennenlernen',
  name: 'Beispiel',
  email: 'test@example.org',
  message: 'Hundebetreuung im Mai',
  datenschutz_agb: 'gelesen',
}

function care() {
  return new URLSearchParams(common)
}

function advice() {
  const data = new FormData()
  for (const [key, value] of Object.entries(common)) data.set(key, value)
  data.set('form-name', 'maulkorbberatung')
  data.delete('anfrageart')
  data.delete('datenschutz_agb')
  data.set('datenschutz', 'gelesen')
  for (const key of ['schnauzenlaenge', 'schnauzenbreite', 'kopfbreite', 'schnauzenumfang']) {
    data.set(key, '12,5')
  }
  const image = new File([readFileSync('public/Frieda.jpeg')], 'privat.jpeg', {
    type: 'image/jpeg',
  })
  for (const key of ['foto_vorne', 'foto_oben', 'foto_seite']) data.set(key, image)
  return data
}

function request(body: BodyInit, headers: Record<string, string> = {}) {
  return new Request(action, { method: 'POST', headers: { origin, ...headers }, body })
}

async function denied(req: Request, status: number, deployment = deploy) {
  const next = vi.fn<(request: Request) => Promise<Response>>()
  const response = await contact(req, { deploy: deployment, next })
  expect(response.status).toBe(status)
  expect(next).not.toHaveBeenCalled()
  expect(await response.text()).toBe('')
}

describe('Formularannahme am Netlify-Edge', () => {
  it('beschränkt die Annahme auf den einen Formularpfad und setzt ein IP-Limit', () => {
    expect(config).toMatchObject({
      path: '/contact-form.html',
      method: 'POST',
      onError: 'fail',
      rateLimit: { aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 6 },
    })
    expect(otherConfig.excludedPath).toContain(config.path)
    expect(otherForms(new Request(origin))).toBeUndefined()
    for (const body of [care(), new FormData()]) {
      expect(otherForms(new Request(origin, { method: 'POST', body }))?.status).toBe(405)
    }
  })

  it.each([common, { ...common, anfrageart: 'zeitraum', zeitraum: '12. bis 16. Mai' }])(
    'übergibt die Betreuung mit der Auswahl $anfrageart als URL-Formular',
    async data => {
      const req = request(new URLSearchParams(data))
      const response = await contact(req, {
        deploy,
        next: async forwarded => {
          expect(forwarded.url).toBe(action)
          expect(Object.fromEntries(await forwarded.formData())).toEqual(data)
          return new Response(null, { status: 204 })
        },
      })
      expect(response.status).toBe(204)
    },
  )

  it('verlangt eine eindeutige Auswahl und nur bei konkretem Bedarf einen Zeitraum', async () => {
    expect.hasAssertions()
    const data = care()
    data.delete('anfrageart')
    await denied(request(data), 422)
    data.set('anfrageart', 'zeitraum')
    await denied(request(data), 422)
    data.set('zeitraum', '  ')
    await denied(request(data), 422)
    data.set('zeitraum', 'Mitte Mai')
    data.append('anfrageart', 'kennenlernen')
    await denied(request(data), 422)
    data.set('anfrageart', 'kennenlernen')
    await denied(request(data), 422)
  })

  it('übergibt vier Maße und drei JPEGs mit festen Dateinamen', async () => {
    const response = await contact(request(advice()), {
      deploy,
      next: async forwarded => {
        expect(forwarded.headers.get('content-type')).toMatch(/^multipart\/form-data; boundary=/)
        const form = await forwarded.formData()
        expect(form.get('datenschutz')).toBe('gelesen')
        expect(form.get('schnauzenlaenge')).toBe('12,5')
        for (const key of ['foto_vorne', 'foto_oben', 'foto_seite']) {
          expect(form.get(key)).toMatchObject({ name: key + '.jpg', type: 'image/jpeg' })
        }
        return new Response(null, { status: 204 })
      },
    })
    expect(response.status).toBe(204)
  })

  it('unterbindet Versand in Vorschauen sowie bei fremder oder fehlender Herkunft', async () => {
    expect.hasAssertions()
    await denied(request(care()), 403, { ...deploy, context: 'deploy-preview' })
    await denied(request(care()), 403, { ...deploy, published: false })
    await denied(request(care(), { origin: 'https://other.example' }), 403)
    await denied(request(care(), { 'sec-fetch-site': 'cross-site' }), 403)
    await denied(new Request(action, { method: 'POST', body: care() }), 403)
  })

  it('begrenzt auch die tatsächlich eingelesenen Bytes', async () => {
    expect.hasAssertions()
    await denied(request(care(), { 'content-length': '80001' }), 413)
    await denied(request(new URLSearchParams({ message: 'x'.repeat(80001) })), 413)
    await denied(request('unerwarteter Inhalt'), 415)
    await denied(request('Formular', { 'content-type': 'multipart/form-data' }), 400)
  })

  it.each([
    ['name', '  '],
    ['email', 'ohne-adresse'],
    ['phone', '0123\n456'],
    ['form-name', 'anderes'],
    ['anfrageart', 'anderes'],
    ['bot-field', 'Test'],
    ['message', 'x'.repeat(5001)],
    ['extra', 'nicht vorgesehen'],
  ])('weist fehlerhafte Felder ab (%s)', async (key, value) => {
    expect.hasAssertions()
    const data = care()
    data.set(key, value)
    await denied(request(data), 422)
  })

  it.each([
    ['Betreuung', care],
    ['Maulkorbberatung', advice],
  ] as const)('prüft die Lesebestätigung bei %s vor der Weitergabe', async (_, makeBody) => {
    expect.hasAssertions()
    const body = makeBody()
    const key = body instanceof FormData ? 'datenschutz' : 'datenschutz_agb'
    body.delete(key)
    await denied(request(body), 422)
    body.set(key, 'nein')
    await denied(request(body), 422)
    body.set(key, 'gelesen')
    body.append(key, 'gelesen')
    await denied(request(body), 422)
  })

  it('weist doppelte Felder zurück', async () => {
    expect.hasAssertions()
    const data = care()
    data.append('email', common.email)
    await denied(request(data), 422)
  })

  it('verlangt vollständige und positive Maße sowie drei Fotos', async () => {
    expect.hasAssertions()
    const data = advice()
    data.set('kopfbreite', '0,0')
    await denied(request(data), 422)
    data.delete('kopfbreite')
    await denied(request(data), 422)
    data.set('kopfbreite', '8.5')
    data.delete('foto_oben')
    await denied(request(data), 422)
  })

  it('begrenzt Dateityp, Inhalt, Abmessungen und Dateigröße', async () => {
    expect.hasAssertions()
    const data = advice()
    for (const photo of [
      new File(['Keine Bilddaten'], 'foto.jpg', { type: 'image/jpeg' }),
      new File([readFileSync('public/Frieda.jpeg')], 'foto.png', { type: 'image/png' }),
      new File([readFileSync('public/Filou.jpeg')], 'foto.jpg', { type: 'image/jpeg' }),
      new File([new Uint8Array(limits.photoBytes + 1)], 'foto.jpg', { type: 'image/jpeg' }),
    ]) {
      data.set('foto_seite', photo)
      await denied(request(data), 422)
    }
  })
})
