/* oxlint-disable next/no-head-element, next/no-img-element -- Standalone MIME email with an embedded CID logo, outside the Next.js renderer. */
import type { CSSProperties } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import type { FormName } from '../../components/contact-form-fields'
import fields from '../../lib/contact-form-fields.json'
import limits from '../../lib/contact-limits.json'
import { SITE_DATA } from '../../lib/site-data'
import { logoAttachments, logoId, mailColors, services } from './brand'

const measurements = fields.filter(field => field.measurement)
const photos = fields.filter(field => field.type === 'file')
const cm = new RegExp(limits.measurement)
const dashboard = 'https://app.netlify.com/projects/pfotenpfadfinder/forms'

function plain(value: unknown, limit: number) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : ''
}

function singleLine(value: unknown, limit: number) {
  return plain(value, limit)
    .replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ')
    .trim()
}

// Only link to files on the expected upload host. Unknown formats fall back to
// the authenticated Netlify dashboard. Never fetch user URLs or embed uploads.
function photoUrl(value: unknown) {
  const raw = typeof value === 'object' && value && 'url' in value ? value.url : value
  if (typeof raw !== 'string' || raw.length > 2048 || !URL.canParse(raw)) return undefined
  const url = new URL(raw)
  if (
    url.protocol !== 'https:' ||
    url.host !== 'd33wubrfki0l68.cloudfront.net' ||
    url.username ||
    url.password
  )
    return undefined
  if (!/\.jpe?g$/i.test(url.pathname)) return undefined
  return url.href
}

function dialNumber(phone: string) {
  const number = phone.replace(/[\s/().-]/g, '')
  return /^\+?[0-9]{5,15}$/.test(number) ? number : undefined
}

interface Entry {
  form: FormName
  email: string
  data: Record<string, unknown>
}

// All free text is rendered as React text nodes, never interpreted as markup.
export function notification({ form, email, data }: Entry) {
  const { ink, cream, sage, paper, fern, taupe, border } = mailColors()
  const name = singleLine(data.name, 100) || 'Ohne Namensangabe'
  const phone = singleLine(data.phone, 30)
  const number = dialNumber(phone)
  const message = plain(data.message, 5000)
  const muzzle = form === 'maulkorbberatung'
  const readingConfirmation = muzzle
    ? data.datenschutz === 'gelesen'
      ? '„Ich habe die Datenschutzerklärung gelesen.“'
      : undefined
    : data.datenschutz_agb === 'gelesen'
      ? '„Ich habe die Datenschutzerklärung und die AGB gelesen.“'
      : undefined
  const introduction = !muzzle && data.anfrageart === 'kennenlernen'
  const topic = muzzle ? 'Anlass' : introduction ? 'Anliegen' : 'Betreuungszeitraum'
  const value = muzzle
    ? singleLine(data.anlass, 150) || 'Nicht angegeben'
    : introduction
      ? 'Erstes Kennenlernen'
      : singleLine(data.zeitraum, 150) || 'Noch offen'
  const sizes = muzzle
    ? measurements.map(field => {
        const raw = plain(data[field.name], 6)
        return { label: field.label, value: cm.test(raw) ? raw.replace('.', ',') + ' cm' : '–' }
      })
    : []
  const links = muzzle
    ? photos.map(field => ({
        label: field.label,
        href: photoUrl(data[field.name]),
      }))
    : []
  const missingLinks = links.some(link => !link.href)
  const heading: CSSProperties = {
    margin: '18px 0 7px',
    font: 'bold 12px/1.35 Arial, sans-serif',
    color: taupe,
    letterSpacing: '1px',
    textTransform: 'uppercase',
  }
  const linkStyle: CSSProperties = { color: fern, textDecoration: 'underline', fontWeight: 600 }
  const html =
    '<!doctype html>' +
    renderToStaticMarkup(
      <html lang="de">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{services[form]}</title>
          <style>
            {
              '@media screen and (min-width:540px){.measure-label{float:left}.measure-value{text-align:right}}'
            }
          </style>
        </head>
        <body style={{ backgroundColor: sage, margin: 0, padding: '20px 10px' }}>
          <table
            role="presentation"
            width="100%"
            cellPadding={0}
            cellSpacing={0}
            style={{
              margin: 'auto',
              maxWidth: 560,
              backgroundColor: cream,
              color: ink,
              borderRadius: 18,
              fontFamily: "'Trebuchet MS',Arial,sans-serif",
              fontSize: 15,
              lineHeight: 1.5,
            }}
          >
            <tbody>
              <tr>
                <td
                  style={{
                    padding: '20px 5% 26px',
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  <table role="presentation" width="100%" cellPadding={0} cellSpacing={0}>
                    <tbody>
                      <tr>
                        <td>
                          <img
                            width={142}
                            height={44}
                            alt={SITE_DATA.name}
                            src={'cid:' + logoId}
                            style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
                          />
                        </td>
                        <td
                          style={{ textAlign: 'right', fontSize: 12, fontWeight: 700, color: fern }}
                        >
                          {services[form]}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <h1 style={{ margin: '16px 0 3px', fontSize: 24, lineHeight: 1.2 }}>{name}</h1>
                  <div style={{ fontSize: 14 }}>
                    <a
                      style={{ ...linkStyle, marginRight: 16 }}
                      href={'mailto:' + encodeURIComponent(email).replace('%40', '@')}
                    >
                      {email}
                    </a>
                    {number ? (
                      <a style={{ ...linkStyle, whiteSpace: 'nowrap' }} href={'tel:' + number}>
                        {phone}
                      </a>
                    ) : (
                      phone
                    )}
                  </div>
                  <div
                    style={{
                      borderRadius: 12,
                      marginTop: 18,
                      padding: '12px 15px',
                      backgroundColor: sage,
                    }}
                  >
                    <h2 style={{ ...heading, margin: '0 0 3px', color: fern }}>{topic}</h2>
                    <strong style={{ fontSize: 17 }}>{value}</strong>
                  </div>
                  {muzzle && (
                    <>
                      <h2 style={heading}>Messwerte</h2>
                      <table
                        aria-label="Messwerte in Zentimetern"
                        width="100%"
                        cellSpacing={0}
                        cellPadding={0}
                        style={{
                          backgroundColor: paper,
                          border: '1px solid ' + border,
                          borderRadius: 10,
                          tableLayout: 'fixed',
                        }}
                      >
                        <tbody>
                          {[sizes.slice(0, 2), sizes.slice(2)].map((row, i) => (
                            <tr key={row[0].label}>
                              {row.map((size, j) => (
                                <td
                                  key={size.label}
                                  width="50%"
                                  style={{
                                    padding: '8px 10px',
                                    borderLeft: j ? '1px solid ' + border : undefined,
                                    borderTop: i ? '1px solid ' + border : undefined,
                                  }}
                                >
                                  <span
                                    className="measure-label"
                                    style={{
                                      display: 'block',
                                      color: taupe,
                                      fontSize: 13,
                                      lineHeight: '22px',
                                    }}
                                  >
                                    {size.label}
                                  </span>
                                  <strong
                                    className="measure-value"
                                    style={{ display: 'block', whiteSpace: 'nowrap' }}
                                  >
                                    {size.value}
                                  </strong>
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <h2 style={heading}>Fotos</h2>
                      {links.map(
                        ({ label, href }) =>
                          href && (
                            <a
                              key={label}
                              href={href}
                              style={{
                                ...linkStyle,
                                display: 'inline-block',
                                fontSize: 13,
                                backgroundColor: paper,
                                border: '1px solid ' + border,
                                borderRadius: 8,
                                padding: '8px 10px',
                                margin: '0 6px 6px 0',
                                textDecoration: 'none',
                              }}
                            >
                              {label} ↗
                            </a>
                          ),
                      )}
                      {missingLinks && (
                        <p style={{ margin: 0, fontSize: 14 }}>
                          Weitere Fotos in{' '}
                          <a style={linkStyle} href={dashboard}>
                            Netlify Forms
                          </a>{' '}
                          prüfen.
                        </p>
                      )}
                    </>
                  )}
                  <h2 style={heading}>Nachricht</h2>
                  <div style={{ whiteSpace: 'pre-wrap' }}>{message}</div>
                  {readingConfirmation && (
                    <div
                      style={{ marginTop: 20, paddingTop: 14, borderTop: '1px solid ' + border }}
                    >
                      <h2 style={{ ...heading, margin: '0 0 4px', color: fern }}>
                        <span aria-hidden="true">✓ </span>Im Formular angekreuzt
                      </h2>
                      <p style={{ margin: 0, fontSize: 14 }}>{readingConfirmation}</p>
                    </div>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </body>
      </html>,
    )
  const text = [
    services[form],
    name,
    email,
    phone,
    '\n' + topic + ' · ' + value,
    ...sizes.map(size => size.label + ' · ' + size.value),
    ...links.map(photo => photo.label + ' · ' + (photo.href ?? dashboard)),
    '\nNachricht\n' + message,
    readingConfirmation && '\nIm Formular angekreuzt\n' + readingConfirmation,
  ]
    .filter(Boolean)
    .join('\n')
  return {
    subject: services[form] + ' · ' + name,
    from: { name: SITE_DATA.name, address: SITE_DATA.contact.email },
    to: { name: SITE_DATA.owner, address: SITE_DATA.contact.email },
    replyTo: { name: '', address: email },
    headers: { 'Auto-Submitted': 'auto-generated', 'X-Auto-Response-Suppress': 'All' },
    html,
    text,
    attachments: logoAttachments(),
  }
}
