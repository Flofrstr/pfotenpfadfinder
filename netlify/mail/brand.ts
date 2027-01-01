import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import type { FormName } from '../../components/contact-form-fields'

export const services = {
  contact: 'Hundebetreuung',
  maulkorbberatung: 'Maulkorbberatung',
} satisfies Record<FormName, string>

export const logoId = 'pfotenpost@pfotenpfadfinder-hundebetreuung.de'

// Mail clients need inline colours. Resolve the same light-theme tokens as the website.
export function mailColors() {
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
    paper: color('paper'),
    taupe: color('taupe'),
    fern: color('fern'),
  }
}

export function logoAttachments() {
  return [
    {
      filename: 'pfotenpost.png',
      content: readFileSync(join(process.cwd(), 'netlify/mail/pfotenpost.png')),
      contentType: 'image/png',
      cid: logoId,
    },
  ]
}
