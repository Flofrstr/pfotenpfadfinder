import type { Context } from '@netlify/functions'
import { createTransport } from 'nodemailer'

import { SITE_DATA } from '../../lib/site-data'
import { notification } from '../mail/notification'
import { receipt } from '../mail/receipt'

interface Submission {
  form_name?: unknown
  id?: unknown
  spam?: unknown
  data?: Record<string, unknown>
}

// Only a single bare mailbox can be the recipient. Never parse an address list.
function isMailbox(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 254) return false
  const [user, domain, extra] = value.split('@')
  return (
    extra === undefined &&
    !!user &&
    user.length <= 64 &&
    /^[a-z0-9_+.'%-]+$/i.test(user) &&
    !user.startsWith('.') &&
    !user.endsWith('.') &&
    !user.includes('..') &&
    !!domain &&
    domain.includes('.') &&
    domain.split('.').every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))
  )
}

// Netlify verifies the event signature. The filename-based trigger provides the
// form name and submission ID in addition to the submitted fields.
export default async function onSubmission(request: Request, { deploy }: Pick<Context, 'deploy'>) {
  if (deploy.context !== 'production' || !deploy.published || request.method !== 'POST') return

  const { payload }: { payload?: Submission } = await request.json()
  const form = payload?.form_name
  if (!payload || payload.spam || (form !== 'contact' && form !== 'maulkorbberatung')) return
  const { data, id } = payload
  if (!data || data['bot-field'] || !isMailbox(data.email)) return
  const email = data.email

  const sender = SITE_DATA.contact.email
  if (email.toLowerCase() === sender.toLowerCase()) return
  const pass = process.env.PFOTEN_GMAIL_APP_PASSWORD?.replaceAll(' ', '')
  if (!pass) {
    console.warn('Formularmails inaktiv. Gmail-Zugang fehlt.')
    return
  }

  const transport = createTransport({
    service: 'Gmail',
    auth: { user: sender, pass },
    maxRecipients: 1,
    disableFileAccess: true,
    disableUrlAccess: true,
    connectionTimeout: 8000,
    greetingTimeout: 5000,
    socketTimeout: 15000,
  })
  const messageId = (kind: 'receipt' | 'notification') =>
    typeof id === 'string' && /^[a-z0-9-]{1,80}$/i.test(id)
      ? `<${kind}.${id}@${new URL(SITE_DATA.url).hostname}>`
      : undefined

  // Send separately: private form details must never reach the receipt recipient.
  const sendReceipt = async () =>
    transport.sendMail({
      ...receipt(form, data.anfrageart),
      messageId: messageId('receipt'),
      to: { name: '', address: email },
    })
  const sendNotification = async () =>
    transport.sendMail({
      ...notification({ form, data, email }),
      messageId: messageId('notification'),
    })
  const [customer, owner] = await Promise.allSettled([sendReceipt(), sendNotification()])
  // SMTP errors may contain private addresses. Only log which delivery failed.
  if (owner.status === 'rejected')
    throw new Error('Interne Benachrichtigung konnte nicht versendet werden.')
  if (customer.status === 'rejected')
    throw new Error('Eingangsbestätigung konnte nicht versendet werden.')
}
