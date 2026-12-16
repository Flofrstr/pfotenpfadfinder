'use client'

import { Camera, Plus, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

import { contactFields, type ContactFormField } from '@/components/contact-form-fields'
import { SITE_DATA } from '@/lib/site-data'

const views = contactFields('maulkorbberatung').filter(field => field.type === 'file')
const formats = ['image/jpeg', 'image/png', 'image/webp']

// Leave room for all three files and the text within Netlify's 8 MB request limit.
async function preparePhoto(file: File, name: string) {
  const image = document.createElement('img')
  const url = URL.createObjectURL(file)
  try {
    image.src = url
    await image.decode()
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(image.naturalWidth * scale)
    canvas.height = Math.round(image.naturalHeight * scale)
    const context = canvas.getContext('2d')
    if (!context) return null
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>(resolve =>
      canvas.toBlob(resolve, 'image/jpeg', 0.83),
    )
    if (!blob || blob.size > 2_400_000) return null
    return new File([blob], name + '.jpg', { type: 'image/jpeg' })
  } finally {
    URL.revokeObjectURL(url)
  }
}

interface PhotoFieldProps {
  field: ContactFormField
}

function PhotoField({ field }: PhotoFieldProps) {
  const ref = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const [missing, setMissing] = useState(false)
  const id = 'maulkorbberatung-' + field.name

  useEffect(
    () => () => {
      if (preview) URL.revokeObjectURL(preview)
    },
    [preview],
  )

  function clearPhoto() {
    if (ref.current) {
      ref.current.value = ''
      ref.current.setCustomValidity('')
      ref.current.focus()
    }
    setError('')
    setPreview('')
    ref.current?.dispatchEvent(new Event('input', { bubbles: true }))
  }

  async function selectPhoto(input: HTMLInputElement) {
    const file = input.files?.[0]
    setMissing(false)
    setError('')
    setPreview('')
    if (!file) {
      input.setCustomValidity('')
      setPending(false)
      return
    }

    input.setCustomValidity('Bitte warte, bis dein Foto bereit ist.')
    setPending(true)
    const photo = formats.includes(file.type)
      ? await preparePhoto(file, field.name).catch(() => null)
      : null
    if (!input.isConnected || input.files?.[0] !== file) return
    setPending(false)
    try {
      if (!photo) throw new Error('Das Foto konnte nicht vorbereitet werden.')
      const transfer = new DataTransfer()
      transfer.items.add(photo)
      input.files = transfer.files
      setPreview(URL.createObjectURL(photo))
      input.setCustomValidity('')
    } catch {
      const message = 'Bild unlesbar. Bitte JPG, PNG oder WebP wählen oder Foto entfernen.'
      input.value = ''
      input.setCustomValidity(message)
      setError(message)
    }
  }

  return (
    <div className="relative min-w-0">
      <input
        ref={ref}
        type="file"
        required={field.required}
        onInvalid={() => {
          if (!pending && !error) setMissing(true)
        }}
        id={id}
        className="peer sr-only"
        aria-label={field.label}
        name={field.name}
        autoComplete={field.autoComplete}
        accept={formats.join(',')}
        aria-invalid={Boolean(error || missing)}
        aria-describedby={error || missing ? id + '-error' : id + '-angle'}
        onChange={event => void selectPhoto(event.currentTarget)}
      />
      <label
        htmlFor={id}
        className="flex min-h-19 cursor-pointer items-center gap-3 rounded-md border border-dashed border-input bg-background px-3 py-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-wait peer-aria-invalid:border-destructive hover:border-fern @min-[27rem]:min-h-35 @min-[27rem]:flex-col @min-[27rem]:justify-center @min-[27rem]:gap-1 @min-[27rem]:px-1"
      >
        <span className="relative grid size-12 shrink-0 place-items-center rounded-sm bg-grass text-fern @min-[27rem]:h-14 @min-[27rem]:w-16">
          {preview ? (
            <Image
              unoptimized
              src={preview}
              width={84}
              height={56}
              className="absolute inset-0 size-full rounded-sm object-contain"
              alt=""
            />
          ) : (
            <>
              <Camera className="size-6" aria-hidden="true" />
              <Plus
                className="absolute right-1 bottom-1 size-4 rounded-full bg-grass stroke-[3]"
                aria-hidden="true"
              />
            </>
          )}
        </span>
        <span className="pr-7 @min-[27rem]:pr-0 @min-[27rem]:text-center">
          <span className="block text-sm font-semibold">{field.label}</span>
          <span id={id + '-angle'} className="block text-xs leading-relaxed text-muted-foreground">
            {pending
              ? 'Wird vorbereitet …'
              : field.name === 'foto_oben'
                ? 'Auf den Nasenrücken'
                : 'Auf Augenhöhe'}
          </span>
        </span>
      </label>
      {(preview || error) && (
        <button
          type="button"
          className="absolute top-4 right-0 grid size-11 cursor-pointer place-items-center rounded-full text-fern hover:bg-grass motion-safe:active:scale-95 @min-[27rem]:top-0"
          aria-label={'Foto entfernen – ' + field.label}
          onClick={clearPhoto}
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      )}
      {(error || missing) && (
        <p id={id + '-error'} className="mt-2 text-sm text-destructive" role="alert">
          {error || 'Bitte füge dieses Foto hinzu.'}
        </p>
      )}
    </div>
  )
}

interface MuzzlePhotosProps {
  disabled: boolean
}

export function MuzzlePhotos({ disabled }: MuzzlePhotosProps) {
  return (
    <fieldset disabled={disabled} className="@container mt-2 min-w-0 border-t pt-5 sm:col-span-2">
      <legend className="sr-only">Fotos deines Hundes (Pflichtfelder)</legend>
      <h3 className="font-gluten text-2xl font-semibold">Fotos deines Hundes</h3>
      <p className="mt-2 text-sm leading-relaxed">
        Für die Beratung brauche ich alle drei Fotos. Zeig mir bei Tageslicht den ganzen Kopf deines
        Hundes. Achte darauf, dass Nase und Ohren gut zu sehen sind.
      </p>
      <div className="my-4 grid gap-2 @min-[27rem]:grid-cols-3 @min-[27rem]:gap-3">
        {views.map(field => (
          <PhotoField key={field.name} field={field} />
        ))}
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        JPG, PNG oder WebP. Bitte ohne Personen im Bild. Bei Fragen zum Messen erreichst du mich per{' '}
        <a
          href={'https://wa.me/' + SITE_DATA.contact.phone.slice(1)}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-fern underline underline-offset-2"
        >
          WhatsApp
        </a>
        .
      </p>
    </fieldset>
  )
}
