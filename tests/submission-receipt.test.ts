import { createTransport, type SendMailOptions } from 'nodemailer'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SITE_DATA } from '@/lib/site-data'
import onSubmission from '../netlify/functions/submission-created'

const sendMail = vi.hoisted(() => vi.fn<(mail: SendMailOptions) => Promise<void>>())
vi.mock('nodemailer', () => ({
  createTransport: vi.fn<() => { sendMail: typeof sendMail }>(() => ({ sendMail })),
}))

const deploy = { id: 'test', context: 'production', published: true }
const inbox = 'post+test@example.org'
function event(
  form = 'contact',
  email = inbox,
  spam = false,
  values: Record<string, unknown> = {},
) {
  return new Request('https://example.org/.netlify/functions/submission-created', {
    method: 'POST',
    body: JSON.stringify({
      payload: {
        id: 'request-123',
        form_name: form,
        spam,
        data: {
          email,
          name: 'PRIVATE_NAME',
          message: 'PRIVATE_MESSAGE',
          zeitraum: 'PRIVATE_DATES',
          schnauzenlaenge: 'PRIVATE_VALUE',
          foto_vorne: 'https://example.org/PRIVATE_PHOTO',
          ...values,
        },
      },
    }),
  })
}

describe('Automatische Eingangsbestätigung', () => {
  beforeEach(() => {
    vi.stubEnv('PFOTEN_GMAIL_APP_PASSWORD', 'test only')
  })
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.clearAllMocks()
    vi.restoreAllMocks()
  })

  it.each([
    ['contact', 'Hundebetreuung'],
    ['maulkorbberatung', 'Maulkorbberatung'],
  ])('trennt für %s interne Daten und Kundenbestätigung', async (form, service) => {
    await onSubmission(
      event(
        form,
        inbox,
        false,
        form === 'contact' ? { datenschutz_agb: 'gelesen' } : { datenschutz: 'gelesen' },
      ),
      { deploy },
    )
    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({
        service: 'Gmail',
        auth: { user: SITE_DATA.contact.email, pass: 'testonly' },
        maxRecipients: 1,
        disableFileAccess: true,
        disableUrlAccess: true,
      }),
    )
    expect(sendMail).toHaveBeenCalledTimes(2)
    const [[mail], [internal]] = sendMail.mock.calls
    expect(internal.to).toEqual({ name: SITE_DATA.owner, address: SITE_DATA.contact.email })
    expect(internal.replyTo).toEqual({ name: '', address: inbox })
    expect(internal.subject).toBe(service + ' · PRIVATE_NAME')
    expect(internal.messageId).not.toEqual(mail.messageId)
    expect(internal.attachments).toHaveLength(1)
    expect(internal.html).toContain('PRIVATE_MESSAGE')
    expect(internal.text).toContain('PRIVATE_MESSAGE')
    expect(internal.html).not.toContain('PRIVATE_PHOTO')
    for (const body of [internal.html, internal.text]) {
      expect(body).toContain('Im Formular angekreuzt')
      expect(body).toContain(
        form === 'contact'
          ? '„Ich habe die Datenschutzerklärung und die AGB gelesen.“'
          : '„Ich habe die Datenschutzerklärung gelesen.“',
      )
    }
    for (const outgoing of [mail, internal]) {
      expect(outgoing.cc).toBeUndefined()
      expect(outgoing.bcc).toBeUndefined()
    }
    expect(mail.to).toEqual({ address: inbox, name: '' })
    expect(mail.replyTo).toBe(SITE_DATA.contact.email)
    expect(mail.subject).toContain(service)
    for (const body of [mail.text, mail.html]) {
      expect(body).toContain('Vielen Dank für deine Anfrage!')
      expect(body).not.toMatch(
        /PRIVATE_|Preisrechner|reserviert|Im Formular angekreuzt|AGB gelesen/,
      )
    }
    expect(mail.attachments).toHaveLength(1)
    const logo = mail.attachments?.[0]
    expect(logo?.contentType).toBe('image/png')
    expect(mail.html).toContain('cid:' + logo?.cid)
    if (typeof mail.html !== 'string') throw new TypeError('HTML-Text fehlt')
    expect(mail.html.match(/<img\b/g)).toHaveLength(1)
  })

  it.each([
    ['contact', {}],
    ['maulkorbberatung', { datenschutz_agb: 'gelesen' }],
    ['contact', { datenschutz_agb: 'nein' }],
    ['maulkorbberatung', { datenschutz_agb: true }],
  ] as const)(
    'zeigt bei %s ohne gültigen gemeinsamen Haken keine Lesebestätigung',
    async (form, data) => {
      await onSubmission(event(form, inbox, false, data), { deploy })
      const [internal] = sendMail.mock.calls[1]
      for (const body of [internal.html, internal.text]) {
        expect(body).not.toMatch(/Im Formular angekreuzt|AGB gelesen/)
      }
    },
  )

  it.each([
    ['zeitraum', 'im gewünschten Zeitraum', 'ohne festen Zeitraum'],
    ['offen', 'ohne festen Zeitraum', 'im gewünschten Zeitraum'],
    ['kennenlernen', 'ohne festen Zeitraum', 'im gewünschten Zeitraum'],
  ])(
    'bestätigt die Betreuung (%s) mit dem passenden nächsten Schritt',
    async (anfrageart, expected, other) => {
      await onSubmission(event('contact', inbox, false, { anfrageart }), { deploy })
      const [[confirmation], [internal]] = sendMail.mock.calls
      for (const body of [confirmation.text, confirmation.html]) {
        expect(body).toContain(expected)
        expect(body).not.toContain(other)
        expect(body).toContain(
          'Vor der ersten Betreuung lernen wir uns bei einer gemeinsamen Gassirunde kennen.',
        )
        expect(body).not.toMatch(/PRIVATE_|Anprobe|Im Formular angekreuzt|AGB gelesen/)
      }
      for (const body of [internal.html, internal.text]) {
        expect(body).toContain('Betreuungszeitraum')
        expect(body).not.toContain('Erstes Kennenlernen')
        expect(body).toContain(anfrageart === 'zeitraum' ? 'PRIVATE_DATES' : 'Noch offen')
        expect(body).not.toContain(anfrageart === 'zeitraum' ? 'Noch offen' : 'PRIVATE_DATES')
      }
    },
  )

  it.each([undefined, 'zeitraum'])(
    'erklärt die Anprobe unabhängig von der Betreuungsauswahl (%s)',
    async anfrageart => {
      await onSubmission(event('maulkorbberatung', inbox, false, { anfrageart }), { deploy })
      const [confirmation] = sendMail.mock.calls[0]
      for (const body of [confirmation.text, confirmation.html]) {
        expect(body).toContain('Maße und Fotos deines Hundes')
        expect(body).toContain('einen Termin für die Anprobe zu vereinbaren')
        expect(body).toContain('Lieblingsleckerlis')
        expect(body).toContain('Falls ihr schon einen Maulkorb habt, bring ihn mit.')
        expect(body).not.toMatch(/PRIVATE_|Gassirunde|Zeitraum|Wir melden uns/)
      }
    },
  )

  it.each([undefined, 'PRIVATE_INPUT'])(
    'bleibt bei unbekannter Betreuungsauswahl (%s) neutral',
    async anfrageart => {
      await onSubmission(event('contact', inbox, false, { anfrageart }), { deploy })
      const [confirmation] = sendMail.mock.calls[0]
      for (const body of [confirmation.text, confirmation.html]) {
        expect(body).toContain('Deine Nachricht ist bei uns angekommen.')
        expect(body).toContain('Wir melden uns so bald wie möglich bei dir.')
        expect(body).not.toMatch(/PRIVATE_|Gassirunde|Zeitraum|Anprobe/)
      }
    },
  )

  it.each([undefined, '', '  '])(
    'zeigt bei einer älteren Betreuungsanfrage ohne Zeitraum (%s) den offenen Termin an',
    async zeitraum => {
      await onSubmission(event('contact', inbox, false, { zeitraum }), { deploy })
      const [[confirmation], [internal]] = sendMail.mock.calls
      for (const body of [internal.html, internal.text]) {
        expect(body).toContain('Betreuungszeitraum')
        expect(body).toContain('Noch offen')
        expect(body).not.toContain('Nicht angegeben')
      }
      expect(confirmation.html).not.toContain('Betreuungszeitraum')
    },
  )

  it('ignoriert Vorschau, unveröffentlichte Deploys, Spam und fremde Formulare', async () => {
    await onSubmission(event(), { deploy: { ...deploy, context: 'deploy-preview' } })
    await onSubmission(event(), { deploy: { ...deploy, published: false } })
    await onSubmission(event('contact', inbox, true), { deploy })
    await onSubmission(event('anderes'), { deploy })
    await onSubmission(event('contact', inbox, false, { 'bot-field': 'nicht leer' }), { deploy })
    expect(createTransport).not.toHaveBeenCalled()
  })

  it('stellt Freitext als Text dar und übernimmt keine Steuerzeichen in den Betreff', async () => {
    await onSubmission(
      event('contact', inbox, false, {
        name: 'Lisa\r\n& Max',
        message: '<b>Hallo</b> & "Grüße"',
        anfrageart: 'zeitraum',
        zeitraum: 'Mo < Di',
        phone: '0800-TEST',
        to: 'andere@example.org',
        replyTo: 'andere@example.org',
      }),
      { deploy },
    )
    const [mail] = sendMail.mock.calls[1]
    expect(mail.subject).toBe('Hundebetreuung · Lisa & Max')
    expect(mail.replyTo).toEqual({ name: '', address: inbox })
    expect(mail.to).toEqual({ name: SITE_DATA.owner, address: SITE_DATA.contact.email })
    expect(mail.html).toContain('&lt;b&gt;Hallo&lt;/b&gt; &amp; &quot;Grüße&quot;')
    expect(mail.html).toContain('Mo &lt; Di')
    expect(mail.html).not.toContain('Noch offen')
    expect(mail.html).not.toContain('tel:')
    expect(mail.text).toContain('<b>Hallo</b> & "Grüße"')
    expect(mail.html).not.toContain('andere@example.org')
  })

  it('ordnet alle vier Maße und drei Bildlinks der internen Mail zu', async () => {
    const base = 'https://d33wubrfki0l68.cloudfront.net/uploads/'
    await onSubmission(
      event('maulkorbberatung', inbox, false, {
        phone: '+49 123 000000',
        anlass: 'Bahnfahrt',
        schnauzenlaenge: '8.5',
        schnauzenbreite: '6',
        kopfbreite: '12',
        schnauzenumfang: '22,5',
        foto_vorne: base + 'foto_vorne.jpg',
        foto_oben: { url: base + 'foto_oben.jpg' },
        foto_seite: base + 'foto_seite.jpg',
      }),
      { deploy },
    )
    const [[confirmation], [mail]] = sendMail.mock.calls
    for (const value of [
      '8,5 cm',
      '6 cm',
      '12 cm',
      '22,5 cm',
      'Bahnfahrt',
      'foto_vorne.jpg',
      'foto_oben.jpg',
      'foto_seite.jpg',
    ]) {
      expect(mail.text).toContain(value)
      expect(mail.html).toContain(value)
      expect(confirmation.text).not.toContain(value)
      expect(confirmation.html).not.toContain(value)
    }
    expect(mail.html).toContain('href="tel:+49123000000"')
    expect(mail.html).toContain('href="mailto:post%2Btest@example.org"')
    expect(mail.html).not.toContain('Netlify Forms')
    expect(mail.attachments).toHaveLength(1)
  })

  it('verweist bei unbekannten oder unsicheren Fotozielen nur auf das Netlify-Dashboard', async () => {
    await onSubmission(
      event('maulkorbberatung', inbox, false, {
        foto_vorne: 'https://d33wubrfki0l68.cloudfront.net.example.org/fremd.jpg',
        foto_seite: 'http://d33wubrfki0l68.cloudfront.net/fremd.jpg',
        foto_oben: { url: 'https://test@d33wubrfki0l68.cloudfront.net/fremd.jpg' },
      }),
      { deploy },
    )
    const [mail] = sendMail.mock.calls[1]
    for (const body of [mail.html, mail.text]) {
      expect(body).not.toContain('fremd.jpg')
      expect(body).toContain('https://app.netlify.com/projects/pfotenpfadfinder/forms')
    }
  })

  it('akzeptiert weder Empfängerlisten noch die eigene Absenderadresse', async () => {
    for (const address of [
      '',
      'kein-postfach',
      inbox + ',abc@example.org',
      inbox + '\r\nBcc: extra@example.org',
      SITE_DATA.contact.email,
    ]) {
      await onSubmission(event('contact', address), { deploy })
    }
    expect(createTransport).not.toHaveBeenCalled()
  })

  it('bleibt ohne konfiguriertes App-Passwort inaktiv', async () => {
    vi.stubEnv('PFOTEN_GMAIL_APP_PASSWORD', undefined)
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    await onSubmission(event(), { deploy })
    expect(createTransport).not.toHaveBeenCalled()
    expect(warn).toHaveBeenCalledOnce()
  })

  it('gibt keine SMTP-Fehler mit Kundendaten an die Protokolle weiter', async () => {
    sendMail.mockRejectedValueOnce(new Error(inbox))
    await expect(onSubmission(event(), { deploy })).rejects.toThrow(
      /^Eingangsbestätigung konnte nicht versendet werden\.$/,
    )
    expect(sendMail).toHaveBeenCalledTimes(2)
  })

  it('meldet den Fehler einer internen Mail getrennt von der Kundenbestätigung', async () => {
    sendMail.mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error(inbox))
    await expect(onSubmission(event(), { deploy })).rejects.toThrow(
      /^Interne Benachrichtigung konnte nicht versendet werden\.$/,
    )
    expect(sendMail).toHaveBeenCalledTimes(2)
  })
})
