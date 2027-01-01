import { readFileSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import { contactFields, formNames } from '@/components/contact-form-fields'

interface HtmlField {
  tagName: 'input' | 'textarea'
  source: string
  name: string
}

const blueprintPath = join(process.cwd(), 'public', 'contact-form.html')
const blueprint = readFileSync(blueprintPath, 'utf8')

function readAttribute(source: string, attribute: string): string | undefined {
  const match = new RegExp(`\\b${attribute}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(
    source,
  )

  return match?.[1] ?? match?.[2] ?? match?.[3]
}

function hasBooleanAttribute(source: string, attribute: string): boolean {
  return new RegExp(
    `\\b${attribute}(?:\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s>]+))?(?=\\s|/?>)`,
    'i',
  ).test(source)
}

function getFields(html: string): HtmlField[] {
  return [...html.matchAll(/<(input|textarea)\b[^>]*>/gi)]
    .map(match => {
      const tagName = match[1]?.toLowerCase()
      if (tagName !== 'input' && tagName !== 'textarea') return undefined

      const source = match[0]
      const name = readAttribute(source, 'name')
      return name ? { tagName, source, name } : undefined
    })
    .filter((field): field is HtmlField => Boolean(field))
}

describe.each(formNames)('statisches Netlify-Formular %s', name => {
  const forms = [...blueprint.matchAll(/<form\b[^>]*>[\s\S]*?<\/form>/gi)].map(match => match[0])
  const matching = forms.filter(form => readAttribute(form.split('>')[0], 'name') === name)
  const markup = matching[0] ?? ''
  const fields = getFields(markup)
  const expected = contactFields(name).flatMap(field =>
    (field.options ?? [field]).map(option => ({ ...field, value: option.value })),
  )

  it('verwendet dieselben fachlichen Felder wie das sichtbare Formular', () => {
    expect(matching).toHaveLength(1)
    const blueprintFieldNames = fields
      .map(field => field.name)
      .filter(fieldName => fieldName !== 'form-name' && fieldName !== 'bot-field')

    expect(blueprintFieldNames).toEqual(expected.map(field => field.name))
    expect(new Set(blueprintFieldNames).size).toBe(contactFields(name).length)
  })

  it.each(expected)('$name spiegelt Typ, Limits und Browser-Hinweise', field => {
    const blueprintField = fields.find(
      candidate =>
        candidate.name === field.name &&
        (field.type !== 'radio' || readAttribute(candidate.source, 'value') === field.value),
    )

    expect(blueprintField, `Feld ${field.name} fehlt in ${blueprintPath}`).toBeDefined()
    if (!blueprintField) throw new Error(`Feld ${field.name} fehlt in ${blueprintPath}`)

    expect(blueprintField.tagName).toBe(field.type === 'textarea' ? 'textarea' : 'input')
    expect(readAttribute(blueprintField.source, 'type')).toBe(
      field.type === 'textarea' ? undefined : field.type,
    )
    expect(readAttribute(blueprintField.source, 'autocomplete')).toBe(field.autoComplete)
    expect(readAttribute(blueprintField.source, 'value')).toBe(field.value)
    expect(hasBooleanAttribute(blueprintField.source, 'checked')).toBe(false)
    expect(readAttribute(blueprintField.source, 'maxlength')).toBe(field.maxLength?.toString())
    expect(hasBooleanAttribute(blueprintField.source, 'required')).toBe(field.required)
  })

  it('sendet an den statischen Netlify-Pfad statt an den Next.js-Handler', () => {
    const form = /<form\b[^>]*>/i.exec(markup)?.[0]

    expect(form).toBeDefined()
    if (!form) throw new Error(`Formular fehlt in ${blueprintPath}`)

    expect(readAttribute(form, 'name')).toBe(name)
    expect(readAttribute(form, 'action')).toBe('/contact-form.html')
    expect(readAttribute(form, 'method')?.toUpperCase()).toBe('POST')
    expect(readAttribute(form, 'enctype')).toBe(
      name === 'maulkorbberatung' ? 'multipart/form-data' : undefined,
    )
    expect(readAttribute(form, 'data-netlify')).toBe('true')
    expect(readAttribute(form, 'netlify-honeypot')).toBe('bot-field')

    const formNameFields = fields.filter(field => field.name === 'form-name')
    expect(formNameFields).toHaveLength(1)
    expect(readAttribute(formNameFields[0].source, 'type')).toBe('hidden')
    expect(readAttribute(formNameFields[0].source, 'value')).toBe(name)
  })

  it('nutzt einen textuellen Honeypot und verhindert die Indexierung', () => {
    const honeypot = fields.filter(field => field.name === 'bot-field')

    expect(honeypot).toHaveLength(1)
    expect(readAttribute(honeypot[0].source, 'type')).toBe('text')
    expect(readAttribute(honeypot[0].source, 'tabindex')).toBe('-1')
    expect(readAttribute(honeypot[0].source, 'autocomplete')).toBe('off')

    const robotsMeta = blueprint.match(/<meta\b[^>]*name=["']robots["'][^>]*>/i)?.[0]
    expect(robotsMeta).toBeDefined()
    expect(readAttribute(robotsMeta ?? '', 'content')?.toLowerCase()).toBe('noindex, nofollow')
  })
})
