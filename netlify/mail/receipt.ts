import type { FormName } from '../../components/contact-form-fields'
import { CARE_FIRST_MEETING, SITE_DATA } from '../../lib/site-data'
import { logoAttachments, logoId, mailColors, services } from './brand'

const { name, url, owner, contact } = SITE_DATA
const title = 'Vielen Dank für deine Anfrage!'
const defaultMessage =
  'Deine Nachricht ist bei uns angekommen. Wir melden uns so bald wie möglich bei dir.'
const greeting = 'Liebe Grüße aus Gevelsberg'

// The selection only chooses fixed copy. Never echo any submitted content.
function paragraphsFor(form: FormName, requestType: unknown) {
  if (form === 'maulkorbberatung') {
    return [
      'Ich schaue mir die Maße und Fotos deines Hundes in Ruhe an. Dann melde ich mich bei dir, um einen Termin für die Anprobe zu vereinbaren.',
      'Pack gern ein paar Lieblingsleckerlis ein. Falls ihr schon einen Maulkorb habt, bring ihn mit. Wir schauen gemeinsam, wie er sitzt.',
    ]
  }
  if (requestType === 'zeitraum') {
    return [
      'Ich schaue nach, ob ich deinen Hund im gewünschten Zeitraum betreuen kann. Du hörst so bald wie möglich von mir.',
      CARE_FIRST_MEETING,
    ]
  }
  if (requestType === 'offen' || requestType === 'kennenlernen') {
    return [
      'Auch ohne festen Zeitraum können wir schon besprechen, welche Betreuung zu euch passt. Ich melde mich so bald wie möglich bei dir.',
      CARE_FIRST_MEETING,
    ]
  }
  return [defaultMessage]
}

export function receipt(form: FormName, requestType: unknown) {
  const { ink, cream, sage, green, border } = mailColors()
  const paragraphs = paragraphsFor(form, requestType)
  const text = [
    title,
    ...paragraphs,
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
          ${paragraphs.map(message => `<p style="margin:0 auto 22px;max-width:370px;text-wrap:balance">${message}</p>`).join('\n          ')}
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
    attachments: logoAttachments(),
  }
}
