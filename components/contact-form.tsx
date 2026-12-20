'use client'

import { CalendarDays, CheckCircle2, Info, Send, TriangleAlert } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import { contactFields, formNames, type FormName } from '@/components/contact-form-fields'
import { MuzzleMeasurements } from '@/components/muzzle-measurements'
import { useScene } from '@/components/scene-clock'
import { MuzzlePhotos } from '@/components/muzzle-photos'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { isDeployPreview } from '@/lib/deploy-preview'
import { cn } from '@/lib/utils'

type SubmissionStatus = 'idle' | 'preview' | 'submitting' | 'success' | 'limited' | 'error'

function submitContact(form: HTMLFormElement, isMuzzleForm: boolean) {
  const formData = new FormData(form)
  // Omit empty file controls and let fetch set the multipart boundary for photos.
  const body = isMuzzleForm ? new FormData() : new URLSearchParams()
  for (const [key, value] of formData) {
    if (typeof value === 'string') body.append(key, value)
    else if (value.size && body instanceof FormData) body.append(key, value)
  }

  return fetch('/contact-form.html', {
    method: 'POST',
    mode: 'same-origin',
    body,
  })
}

interface ContactFormProps {
  name: FormName
}

function useContactSubmission(isMuzzleForm: boolean) {
  const [status, setStatus] = useState<SubmissionStatus>('idle')
  const inFlight = useRef(false)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    },
    [],
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (inFlight.current) return
    if (resetTimer.current) clearTimeout(resetTimer.current)
    if (isDeployPreview || ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) {
      setStatus('preview')
      return
    }
    const form = event.currentTarget
    inFlight.current = true
    setStatus('submitting')
    try {
      const response = await submitContact(form, isMuzzleForm)
      if (!response.ok) {
        setStatus(response.status === 429 ? 'limited' : 'error')
        return
      }
      setStatus('success')
      form.reset()
      resetTimer.current = setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
    } finally {
      inFlight.current = false
    }
  }

  return { status, handleSubmit, setStatus }
}

function ContactForm({ name }: ContactFormProps) {
  const [resetCount, setResetCount] = useState(0)
  const fields = contactFields(name)
  const isMuzzleForm = name === 'maulkorbberatung'
  const { status, handleSubmit, setStatus } = useContactSubmission(isMuzzleForm)
  const isSubmitting = status === 'submitting'

  return (
    <>
      <form
        name={name}
        aria-labelledby={name + '-label'}
        action={isDeployPreview ? undefined : '/contact-form.html'}
        method={isDeployPreview ? 'dialog' : 'POST'}
        encType={isMuzzleForm && !isDeployPreview ? 'multipart/form-data' : undefined}
        onReset={() => setResetCount(count => count + 1)}
        data-netlify={isDeployPreview ? undefined : 'true'}
        netlify-honeypot={isDeployPreview ? undefined : 'bot-field'}
        onSubmit={handleSubmit}
        onInput={() => {
          if (status !== 'submitting') setStatus('idle')
        }}
        aria-busy={isSubmitting}
        className="grid gap-x-4 gap-y-4 sm:grid-cols-2"
      >
        {!isDeployPreview && <input type="hidden" name="form-name" value={name} />}
        <p
          aria-hidden="true"
          className="absolute h-px w-px overflow-hidden whitespace-nowrap [clip-path:inset(50%)] [clip:rect(0,0,0,0)]"
        >
          <label htmlFor={name + '-bot-field'}>
            Dieses Feld nicht ausfüllen
            <input
              id={name + '-bot-field'}
              name="bot-field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </p>

        {fields
          .filter(field => !field.measurement && field.type !== 'file' && field.type !== 'checkbox')
          .map(field => (
            <div
              key={field.name}
              className={cn(
                'min-w-0 space-y-2',
                field.name !== 'name' && field.name !== 'email' && 'sm:col-span-2',
              )}
            >
              <label htmlFor={name + '-' + field.name} className="block text-sm font-semibold">
                {field.label}{' '}
                {'optionalLabel' in field && (
                  <span className="font-normal text-muted-foreground">{field.optionalLabel}</span>
                )}
              </label>
              {field.type === 'textarea' ? (
                <Textarea
                  disabled={isSubmitting}
                  id={name + '-' + field.name}
                  name={field.name}
                  placeholder={
                    name === 'maulkorbberatung'
                      ? 'Habt ihr schon einen Korb ausprobiert? Was sollte ich vor der Anprobe über deinen Hund wissen?'
                      : field.placeholder
                  }
                  autoComplete={field.autoComplete}
                  maxLength={field.maxLength}
                  required={field.required}
                  className="min-h-32 resize-y border-input focus:border-accent"
                />
              ) : (
                <Input
                  disabled={isSubmitting}
                  id={name + '-' + field.name}
                  aria-describedby={field.name === 'zeitraum' ? 'zeitraum-hinweis' : undefined}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  autoComplete={field.autoComplete}
                  maxLength={field.maxLength}
                  required={field.required}
                  className="h-12 focus:border-accent"
                />
              )}
              {field.name === 'zeitraum' && (
                <p id="zeitraum-hinweis" className="text-sm text-pretty text-muted-foreground">
                  Hier kannst du deinen Wunschzeitraum angeben. Ob ein Platz frei ist, prüfe ich
                  persönlich.
                </p>
              )}
            </div>
          ))}

        {isMuzzleForm && (
          <>
            <MuzzleMeasurements key={'measures-' + resetCount} disabled={isSubmitting} />
            <MuzzlePhotos key={'photos-' + resetCount} disabled={isSubmitting} />
          </>
        )}

        {fields
          .filter(field => field.type === 'checkbox')
          .map(field => (
            <div key={field.name} className="flex items-start gap-3 sm:col-span-2">
              <input
                id={name + '-' + field.name}
                type="checkbox"
                name={field.name}
                value={field.value}
                autoComplete={field.autoComplete}
                required={field.required}
                disabled={isSubmitting}
                className="mt-0.5 size-5 shrink-0 cursor-pointer accent-fern focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-wait"
              />
              <label
                htmlFor={name + '-' + field.name}
                className="min-w-0 cursor-pointer text-sm leading-6 text-pretty wrap-anywhere [&_a]:font-semibold [&_a]:text-fern [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-accent"
              >
                Ich habe die{' '}
                <a href="/datenschutz" target="_blank" rel="noopener noreferrer">
                  Datenschutzerklärung
                </a>
                {!isMuzzleForm && (
                  <>
                    {' '}
                    und die{' '}
                    <a href="/agb" target="_blank" rel="noopener noreferrer">
                      AGB für die Hundebetreuung
                    </a>
                  </>
                )}{' '}
                gelesen.
              </label>
            </div>
          ))}

        {isDeployPreview && (
          <p className="text-sm font-semibold text-fern sm:col-span-2">
            In dieser Vorschau bleiben deine Eingaben und Fotos auf deinem Gerät.
          </p>
        )}
        <Button
          type="submit"
          disabled={isSubmitting}
          size="lg"
          variant="sunshine"
          className="w-full sm:col-span-2"
        >
          <Send aria-hidden="true" />
          {isDeployPreview
            ? 'Eingaben prüfen'
            : isSubmitting
              ? 'Wird gesendet...'
              : 'Nachricht senden'}
        </Button>
      </form>
      <SubmissionFeedback status={status} />
    </>
  )
}

function SubmissionFeedback({ status }: { status: SubmissionStatus }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      ref={element => {
        if (element && status !== 'idle' && status !== 'submitting')
          element.scrollIntoView({ block: 'nearest' })
      }}
    >
      {status === 'preview' && (
        <p role="status" className="mt-5 rounded-xl bg-secondary p-4 text-sm font-medium">
          {isDeployPreview ? 'Vorschau' : 'Lokale Vorschau'} – deine Eingaben sind vollständig. Es
          wurde keine Nachricht versendet.
        </p>
      )}
      {status === 'success' && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-lg bg-primary/10 p-4 text-primary"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-medium">
            Vielen Dank! Deine Nachricht wurde erfolgreich gesendet. Damit ist noch kein Termin
            reserviert.
          </p>
        </div>
      )}
      {(status === 'error' || status === 'limited') && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-lg bg-destructive/10 p-4 text-destructive"
        >
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-medium">
            {status === 'limited'
              ? 'Zu viele Anfragen. Bitte warte eine Minute und versuche es dann erneut.'
              : 'Deine Nachricht konnte nicht gesendet werden. Bitte versuche es erneut oder nutze den direkten Kontakt.'}
          </p>
        </div>
      )}
    </div>
  )
}

interface ContactFormsProps {
  initialForm: FormName
  availability: { headline: string; detail: string; bookedThrough: string }
}

export function ContactForms({ initialForm, availability }: ContactFormsProps) {
  const { today } = useScene()
  const [activeForm, setActiveForm] = useState(initialForm)

  // The price list and calculator always refer to the current page’s service.
  useEffect(() => {
    const prices = document.getElementById('preise')
    const selectService = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest('a[href="#kontakt"]')) {
        setActiveForm(initialForm)
      }
    }
    prices?.addEventListener('click', selectService)
    return () => prices?.removeEventListener('click', selectService)
  }, [initialForm])

  return (
    <>
      <fieldset className="mb-6 flex min-w-0 justify-center gap-5 border-b border-border sm:gap-8">
        <legend className="sr-only">Worum geht es in deiner Anfrage?</legend>
        {formNames.map(name => (
          <label
            className="relative flex min-h-11 cursor-pointer items-center text-[clamp(.75rem,3.55vw,1rem)] font-bold max-[365px]:text-[.7rem]"
            key={name}
          >
            <input
              type="radio"
              name="anliegen"
              value={name}
              className="peer sr-only"
              aria-controls={name + '-panel'}
              checked={name === activeForm}
              onChange={() => setActiveForm(name)}
            />
            <span
              id={name + '-label'}
              className="text-muted-foreground peer-checked:text-fern peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4"
            >
              {name === 'contact' ? 'Betreuung' : 'Maulkorbberatung'}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 160 10"
              preserveAspectRatio="none"
              className="absolute inset-x-0 bottom-0 hidden h-2 w-full fill-none stroke-berry peer-checked:block"
            >
              <path d="M3 7Q65 0 157 6M44 8Q105 4 136 7" strokeLinecap="round" strokeWidth="3" />
            </svg>
          </label>
        ))}
      </fieldset>

      {formNames.map(name => (
        <div key={name} id={name + '-panel'} hidden={activeForm !== name}>
          {name === 'contact' ? (
            today &&
            today <= availability.bookedThrough && (
              <div className="mb-5 flex items-start gap-3 rounded-md bg-grass p-3 text-sm">
                <CalendarDays aria-hidden="true" className="size-5 shrink-0 text-fern" />
                <p>
                  <strong className="block">{availability.headline}</strong>
                  {availability.detail}
                </p>
              </div>
            )
          ) : (
            <div className="mb-5 flex items-start gap-3 rounded-md bg-grass p-3 text-sm">
              <Info aria-hidden="true" className="size-5 shrink-0 text-fern" />
              <p>
                <strong className="block">Für deine Anfrage</strong>Halte die vier Maße und drei
                Fotos deines Hundes bereit. Zur Anprobe bring gern ein paar Lieblingsleckerlis und
                euren bisherigen Maulkorb mit, falls ihr schon einen habt.
              </p>
            </div>
          )}
          <ContactForm name={name} />
        </div>
      ))}
    </>
  )
}
