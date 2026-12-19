import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import type { FormName } from '../../components/contact-form-fields'
import { SITE_DATA } from '../../lib/site-data'

const services = {
  contact: 'Hundebetreuung',
  maulkorbberatung: 'Maulkorbberatung',
} satisfies Record<FormName, string>

const { name, url, owner, contact } = SITE_DATA
const title = 'Vielen Dank für deine Anfrage!'
const message =
  'Deine Nachricht ist bei uns angekommen. Wir melden uns so bald wie möglich bei dir.'
const greeting = 'Liebe Grüße aus Gevelsberg'
const logoId = 'pfotenpost@pfotenpfadfinder-hundebetreuung.de'

// Mail clients need inline colours. Resolve the same light-theme tokens as the website.
function mailColors() {
  const css = readFileSync(join(process.cwd(), 'app/globals.css'), 'utf8')
  const theme = css.match(/:root\s*\{([^}]+)\}/)?.[1] ?? ''
  const color = (key: string) => {
    const value = theme.match(new RegExp(`--${key}:\\s*(#[a-f0-9]{6});`))?.[1]
    if (!value) throw new Error(`Missing mail colour: ${key}`)
    return value
  }
  return {
    ink: color('ink'),
    cream: color('background'),
    sage: color('grass'),
    green: color('meadow'),
    border: color('border'),
  }
}

// Only the subject varies between forms. The receipt never echoes customer details.
export function receipt(form: FormName) {
  const { ink, cream, sage, green, border } = mailColors()
  const text = [
    title,
    message,
    greeting + '\nMichelle',
    `${owner} · ${name}\n${contact.email}\n${url}`,
  ].join('\n\n')
  const html = `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:${sage};color:${ink}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${sage}">
    <tr><td align="center" style="padding:24px 12px">
      <table role="presentation" width="560" cellspacing="0" cellpadding="0" bgcolor="${cream}" style="width:100%;max-width:560px;border-radius:20px;font-family:'Trebuchet MS',Arial,sans-serif;color:${ink}">
        <tr><td align="center" style="padding:30px 20px 24px">
          <img width="192" height="60" src="cid:${logoId}" alt="${name}" style="display:block;width:192px;height:60px;border:0;color:${ink};font-size:20px;font-weight:bold">
        </td></tr>
        <tr><td align="center" style="padding:0 7% 26px;font-size:16px;line-height:1.55">
          <h1 style="margin:0 0 14px;font-size:26px;line-height:1.2;letter-spacing:-.5px;text-wrap:balance;color:${ink}">${title}</h1>
          <p style="margin:0 auto 22px;max-width:370px;text-wrap:balance">${message}</p>
          <p style="margin:0;color:${green}">${greeting}<br><strong>Michelle</strong></p>
        </td></tr>
        <tr><td align="center" style="border-top:1px solid ${border};padding:16px 10px 20px;line-height:1.65;font-size:13px;color:${green}">
          ${owner} · ${name}<br>
          <a style="color:${green}" href="mailto:${contact.email}">${contact.email}</a><br>
          <a style="color:${green}" href="${url}/impressum">Impressum</a> &nbsp;·&nbsp;
          <a style="color:${green}" href="${url}/datenschutz">Datenschutz</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`

  return {
    subject: `${name} – Deine Anfrage zur ${services[form]} ist angekommen`,
    from: { name: 'Michelle · ' + name, address: contact.email },
    replyTo: contact.email,
    headers: { 'Auto-Submitted': 'auto-replied', 'X-Auto-Response-Suppress': 'All' },
    text,
    html,
    attachments: [
      {
        filename: 'pfotenpost.png',
        content: readFileSync(join(process.cwd(), 'netlify/mail/pfotenpost.png')),
        contentType: 'image/png',
        cid: logoId,
      },
    ],
  }
}
