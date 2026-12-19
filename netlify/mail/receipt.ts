import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import type { FormName } from '../../components/contact-form-fields'
import { SITE_DATA } from '../../lib/site-data'

const copy = {
  contact: {
    service: 'Hundebetreuung',
    intro:
      'Danke für deine Anfrage zur Hundebetreuung! Ich schaue in meinen Kalender und melde mich persönlich bei dir.',
    note: 'Deine Anfrage reserviert noch keinen Platz. Im Preisrechner sind auch Tage auswählbar, die schon belegt sind.',
  },
  maulkorbberatung: {
    service: 'Maulkorbberatung',
    intro:
      'Danke für deine Anfrage zur Maulkorbberatung! Ich schaue mir die Maße und Fotos deines Hundes in Ruhe an und melde mich persönlich bei dir.',
    note: 'Dein Termin für die Anprobe steht erst fest, wenn wir ihn gemeinsam vereinbart haben.',
  },
} satisfies Record<FormName, { service: string; intro: string; note: string }>

const { name, url, owner, contact } = SITE_DATA
const title = 'Deine Nachricht ist\u00a0da!'
const followUp = 'Möchtest du noch etwas ergänzen? Antworte einfach auf diese E-Mail.'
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
    rose: color('berry'),
    gold: color('sunshine'),
    white: color('paper'),
  }
}

// Only trusted site copy goes into the receipt, never free text or uploaded files.
export function receipt(form: FormName) {
  const { service, intro, note } = copy[form]
  const { ink, cream, sage, green, rose, gold, white } = mailColors()
  const text = [
    title,
    intro,
    note,
    followUp,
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
  <div style="display:none;max-height:0;overflow:hidden">${intro}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${sage}">
    <tr><td align="center" style="padding:24px 10px">
      <table role="presentation" width="600" cellspacing="0" cellpadding="0" bgcolor="${cream}" style="width:100%;max-width:600px;border-radius:22px;overflow:hidden;font-family:'Trebuchet MS',Arial,sans-serif;color:${ink}">
        <tr><td>
          <img width="600" src="cid:${logoId}" alt="${name}" style="display:block;width:100%;max-width:600px;height:auto;border:0;color:${ink};font-size:24px;font-weight:bold">
        </td></tr>
        <tr><td style="padding:14px 7% 32px;font-size:16px;line-height:1.55">
          <p style="margin:0 0 8px;font-size:12px;font-weight:bold;letter-spacing:1.7px;text-transform:uppercase;color:${rose}">${service}</p>
          <h1 style="margin:0 0 18px;font-size:30px;line-height:1.15;letter-spacing:-.7px;color:${ink}">${title}</h1>
          <p style="margin:0 0 20px">${intro}</p>
          <p style="margin:0 0 20px;padding:14px 18px;background:${sage};border-radius:12px;font-size:15px;line-height:1.5;color:${ink}">${note}</p>
          <p style="margin:0 0 20px">${followUp}</p>
          <p style="margin:0">${greeting}<br><strong style="font-size:20px;color:${green}">Michelle</strong></p>
        </td></tr>
        <tr><td align="center" bgcolor="${green}" style="padding:20px;color:${white};line-height:1.7;font-size:13px">
          <strong>${owner} · ${name}</strong><br>
          <a style="color:${gold}" href="mailto:${contact.email}">${contact.email}</a><br>
          <a style="color:${white}" href="${url}/impressum">Impressum</a> &nbsp;·&nbsp;
          <a style="color:${white}" href="${url}/datenschutz">Datenschutz</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`

  return {
    subject: `${name} – Deine Anfrage zur ${service} ist angekommen`,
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
