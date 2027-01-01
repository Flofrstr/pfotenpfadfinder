import fields from '@/lib/contact-form-fields.json'

export const formNames = ['contact', 'maulkorbberatung'] as const
export type FormName = (typeof formNames)[number]

interface ContactFormFieldBase {
  name: string
  label: string
  placeholder?: string
  measurement?: string
  autoComplete: string
  maxLength?: number
  value?: string
  options?: readonly { value: string; label: string }[]
  required: boolean
  optionalLabel?: string
}

export type ContactFormField = ContactFormFieldBase & {
  type: 'text' | 'email' | 'tel' | 'textarea' | 'file' | 'checkbox' | 'radio'
}

function isContactFormField(
  field: (typeof fields)[number],
): field is (typeof fields)[number] & ContactFormField {
  return (
    field.type === 'text' ||
    field.type === 'email' ||
    field.type === 'tel' ||
    field.type === 'textarea' ||
    field.type === 'file' ||
    field.type === 'checkbox' ||
    (field.type === 'radio' && Boolean(field.options?.length))
  )
}

if (!fields.every(isContactFormField)) {
  throw new TypeError('Die Kontaktformular-Konfiguration enthält einen unbekannten Feldtyp.')
}

const validatedFields = fields

export function contactFields(name: FormName): readonly ContactFormField[] {
  return validatedFields.filter(field => !field.form || field.form === name)
}
