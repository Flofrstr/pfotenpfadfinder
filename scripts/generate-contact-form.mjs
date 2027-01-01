import { writeFile } from 'node:fs/promises'

import fields from '../lib/contact-form-fields.json' with { type: 'json' }

function attributes(field) {
  return [
    `name="${field.name}"`,
    `autocomplete="${field.autoComplete}"`,
    field.type === 'checkbox' && `value="${field.value}"`,
    field.maxLength && `maxlength="${field.maxLength}"`,
    field.required ? 'required' : undefined,
  ]
    .filter(Boolean)
    .join(' ')
}

function control(field) {
  if (field.type === 'radio') {
    return field.options
      .map(option => `      <input type="radio" ${attributes(field)} value="${option.value}" />`)
      .join('\n')
  }

  if (field.type === 'textarea') {
    return `      <textarea ${attributes(field)}></textarea>`
  }

  return `      <input type="${field.type}" ${attributes(field)} />`
}

function form(name) {
  const controls = fields.filter(field => !field.form || field.form === name)
  const multipart = controls.some(field => field.type === 'file')
  return `    <form
      name="${name}"
      action="/contact-form.html"
      method="POST"${multipart ? '\n      enctype="multipart/form-data"' : ''}
      data-netlify="true"
      netlify-honeypot="bot-field"
      hidden
    >
      <input type="hidden" name="form-name" value="${name}" />
      <label style="position: absolute; width: 1px; height: 1px; overflow: hidden">
        Dieses Feld nicht ausfüllen:
        <input type="text" name="bot-field" tabindex="-1" autocomplete="off" />
      </label>
${controls.map(control).join('\n')}
    </form>`
}

const blueprint = `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Kontaktformular – Pfotenpfadfinder</title>
  </head>
  <body>
${
  process.env.NEXT_PUBLIC_DEPLOY_PREVIEW === 'true'
    ? '    <p>In der Vorschau ist der Formularversand deaktiviert.</p>'
    : [form('contact'), form('maulkorbberatung')].join('\n')
}
  </body>
</html>
`

await writeFile(new URL('../public/contact-form.html', import.meta.url), blueprint, 'utf8')
