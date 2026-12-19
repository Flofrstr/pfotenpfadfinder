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
function event(form = 'contact', email = inbox, spam = false) {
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
  ])('schickt für %s genau eine Bestätigung ohne Formulardetails', async (form, service) => {
    await onSubmission(event(form), { deploy })
    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({
        service: 'Gmail',
        auth: { user: SITE_DATA.contact.email, pass: 'testonly' },
        maxRecipients: 1,
        disableFileAccess: true,
        disableUrlAccess: true,
      }),
    )
    expect(sendMail).toHaveBeenCalledTimes(1)
    const [mail] = sendMail.mock.calls[0]
    expect(mail.to).toEqual({ address: inbox, name: '' })
    expect(mail.replyTo).toBe(SITE_DATA.contact.email)
    expect(mail.subject).toContain(service)
    for (const body of [mail.text, mail.html]) {
      expect(body).toContain('Vielen Dank für deine Anfrage!')
      expect(body).toContain('Deine Nachricht ist bei uns angekommen.')
      expect(body).toContain('Wir melden uns so bald wie möglich bei dir.')
      expect(body).not.toMatch(/PRIVATE_|Preisrechner|Anprobe|reserviert/)
    }
    expect(mail.attachments).toHaveLength(1)
    const logo = mail.attachments?.[0]
    expect(logo?.contentType).toBe('image/png')
    expect(mail.html).toContain('cid:' + logo?.cid)
    if (typeof mail.html !== 'string') throw new TypeError('HTML-Text fehlt')
    expect(mail.html.match(/<img\b/g)).toHaveLength(1)
  })

  it('ignoriert Vorschau, unveröffentlichte Deploys, Spam und fremde Formulare', async () => {
    await onSubmission(event(), { deploy: { ...deploy, context: 'deploy-preview' } })
    await onSubmission(event(), { deploy: { ...deploy, published: false } })
    await onSubmission(event('contact', inbox, true), { deploy })
    await onSubmission(event('anderes'), { deploy })
    expect(createTransport).not.toHaveBeenCalled()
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
  })
})
