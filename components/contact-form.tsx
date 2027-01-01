'use client'

import { CheckCircle2, Info, Send, TriangleAlert } from 'lucide-react'
import { useEffectEvent, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

import {
  contactFields,
  formNames,
  type ContactFormField,
  type FormName,
} from '@/components/contact-form-fields'
import { useContactDraft } from '@/components/contact-drafts'
import { useHydrated } from '@/components/use-hydrated'
import { CARE_FIRST_MEETING, CONTACT_PHONE } from '@/lib/site-data'
import { MuzzleMeasurements } from '@/components/muzzle-measurements'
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
  ready: boolean
}

function useContactSubmission(isMuzzleForm: boolean) {
  const [status, setStatus] = useState<SubmissionStatus>('idle')
  const inFlight = useRef(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (inFlight.current) return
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
    } catch {
      setStatus('error')
    } finally {
      inFlight.current = false
    }
  }

  return { status, handleSubmit, setStatus }
}

function CareChoice({ field, disabled }: { field: ContactFormField; disabled: boolean }) {
  const draft = useContactDraft('contact')
  return (
    <fieldset
      disabled={disabled}
      aria-describedby="kennenlernen-hinweis"
      className="min-w-0 sm:col-span-2"
    >
      <legend className="mb-2 text-sm font-semibold">{field.label}</legend>
      <div className="grid gap-2">
        {field.options?.map(option => (
          <label
            key={option.value}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-input bg-background px-3 py-2 text-sm font-medium hover:border-fern has-checked:border-fern has-checked:bg-grass has-checked:text-fern has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2"
          >
            <input
              type="radio"
              name={field.name}
              value={option.value}
              required={field.required}
              autoComplete={field.autoComplete}
              checked={draft.values[field.name] === option.value}
              onChange={() => draft.setField(field.name, option.value)}
              className="size-5 shrink-0 cursor-pointer accent-fern"
            />
            {option.label}
          </label>
        ))}
      </div>
      <p id="kennenlernen-hinweis" className="mt-2 text-sm text-pretty text-muted-foreground">
        {CARE_FIRST_MEETING}
      </p>
    </fieldset>
  )
}

function ContactForm({ name, ready }: ContactFormProps) {
  const draft = useContactDraft(name)
  const [resetCount, setResetCount] = useState(0)
  const fields = contactFields(name)
  const isMuzzleForm = name === 'maulkorbberatung'
  const { status, handleSubmit, setStatus } = useContactSubmission(isMuzzleForm)
  const isSubmitting = status === 'submitting'
  // A controlled field edited before hydration can lose its value when React takes over.
  const disabled = !ready || isSubmitting

  return (
    <>
      <form
        name={name}
        aria-labelledby={name + '-label'}
        action={isDeployPreview ? undefined : '/contact-form.html'}
        method={isDeployPreview ? 'dialog' : 'POST'}
        encType={isMuzzleForm && !isDeployPreview ? 'multipart/form-data' : undefined}
        onReset={() => {
          draft.clear()
          setResetCount(count => count + 1)
        }}
        data-netlify={isDeployPreview ? undefined : 'true'}
        netlify-honeypot={isDeployPreview ? undefined : 'bot-field'}
        onSubmit={handleSubmit}
        onInput={() => {
          if (status !== 'submitting') setStatus('idle')
        }}
        aria-busy={disabled}
        className="grid gap-5 sm:grid-cols-2 sm:gap-y-6"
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
          .map(field => {
            if (field.type === 'radio')
              return <CareChoice key={field.name} field={field} disabled={disabled} />
            if (field.name === 'zeitraum' && draft.values.anfrageart !== 'zeitraum') return null
            return (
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
                    aria-describedby={field.name === 'zeitraum' ? 'zeitraum-hinweis' : undefined}
                    rows={field.name === 'zeitraum' ? 4 : undefined}
                    disabled={disabled}
                    id={name + '-' + field.name}
                    name={field.name}
                    placeholder={
                      name === 'maulkorbberatung'
                        ? 'Habt ihr schon einen Korb ausprobiert? Was sollte ich vor der Anprobe über deinen Hund wissen?'
                        : field.placeholder
                    }
                    value={draft.values[field.name] ?? ''}
                    onChange={event => {
                      const value = event.target.value
                      draft.setField(
                        field.name,
                        field.name === 'zeitraum' ? value.trimStart() : value,
                      )
                    }}
                    autoComplete={field.autoComplete}
                    maxLength={field.maxLength}
                    required={field.required || field.name === 'zeitraum'}
                    className={cn(
                      'resize-y border-input focus:border-accent',
                      field.name === 'zeitraum' ? 'min-h-12 py-3' : 'min-h-32',
                    )}
                  />
                ) : (
                  <Input
                    disabled={disabled}
                    id={name + '-' + field.name}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={draft.values[field.name] ?? ''}
                    onChange={event => draft.setField(field.name, event.target.value)}
                    autoComplete={field.autoComplete}
                    maxLength={field.maxLength}
                    required={field.required}
                    className="h-12 focus:border-accent"
                  />
                )}
                {field.name === 'zeitraum' && (
                  <>
                    {draft.proposed && draft.proposed !== draft.values.zeitraum && (
                      <div className="rounded-md bg-grass p-3 text-sm">
                        <p>Aus dem Preisrechner · {draft.proposed}</p>
                        <button
                          className="min-h-11 font-semibold text-fern underline underline-offset-4"
                          type="button"
                          onClick={() => draft.suggest(draft.proposed ?? '', true)}
                        >
                          Auswahl übernehmen
                        </button>
                      </div>
                    )}
                    <p id="zeitraum-hinweis" className="text-sm text-pretty text-muted-foreground">
                      Ob ein Platz frei ist, prüfe ich persönlich.
                    </p>
                  </>
                )}
              </div>
            )
          })}

        {isMuzzleForm && (
          <>
            <MuzzleMeasurements key={'measures-' + resetCount} disabled={disabled} />
            <MuzzlePhotos key={'photos-' + resetCount} disabled={disabled} />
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
                disabled={disabled}
                className="size-6 shrink-0 cursor-pointer accent-fern focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-wait"
              />
              <label
                htmlFor={name + '-' + field.name}
                className="min-w-0 cursor-pointer text-sm leading-6 text-pretty wrap-anywhere [&_a]:font-semibold [&_a]:text-fern [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-accent"
              >
                Ich habe die{' '}
                <a href="/datenschutz" target="_blank" rel="noopener noreferrer">
                  Datenschutzerklärung
                </a>{' '}
                {!isMuzzleForm && (
                  <>
                    und die{' '}
                    <a href="/agb" target="_blank" rel="noopener noreferrer">
                      AGB
                    </a>{' '}
                  </>
                )}
                gelesen.
              </label>
            </div>
          ))}

        {isDeployPreview && (
          <p className="text-sm font-semibold text-fern sm:col-span-2">
            {isMuzzleForm
              ? 'In dieser Vorschau bleiben deine Eingaben und Fotos auf deinem Gerät.'
              : 'In dieser Vorschau wird deine Anfrage nicht versendet.'}
          </p>
        )}
        <Button
          type="submit"
          disabled={disabled}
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
  careNotice: ReactNode
}

export function ContactForms({ initialForm, careNotice }: ContactFormsProps) {
  const ready = useHydrated()
  const { suggest } = useContactDraft('contact')
  const [activeForm, setActiveForm] = useState(initialForm)

  const applyPeriod = useEffectEvent(suggest)
  // Reveal the right form before the browser follows a service-specific anchor.
  useEffect(() => {
    const selectService = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return
      const request = event.target.closest<HTMLAnchorElement>('a[data-care-request]')
      if (request) {
        setActiveForm('contact')
        if (request.dataset.careRequest) applyPeriod(request.dataset.careRequest)
      } else if (event.target.closest('a[href="#masse"]')) {
        setActiveForm('maulkorbberatung')
      } else if (event.target.closest(':is(.service-intro, #preise) a[href="#kontakt"]')) {
        setActiveForm(initialForm)
      }
    }
    document.addEventListener('click', selectService)
    return () => document.removeEventListener('click', selectService)
  }, [initialForm])

  return (
    <>
      <fieldset
        disabled={!ready}
        className="mb-4 flex min-w-0 flex-wrap justify-center gap-x-4 border-b border-border sm:gap-x-8"
      >
        <legend className="sr-only">Worum geht es in deiner Anfrage?</legend>
        {formNames.map(name => (
          <label
            className="relative flex min-h-11 cursor-pointer items-center text-sm font-bold sm:text-base"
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
            careNotice
          ) : (
            <div className="mb-5 flex items-start gap-3 rounded-md bg-grass p-3 text-sm">
              <Info aria-hidden="true" className="size-5 shrink-0 text-fern" />
              <p>
                <strong className="block">Für deine Anfrage</strong>Halte die vier Maße und drei
                Fotos deines Hundes bereit. Zur Anprobe bring gern ein paar Lieblingsleckerlis und
                euren bisherigen Maulkorb mit, falls ihr schon einen habt.
                <a
                  className="mt-1 block py-2 font-semibold underline underline-offset-4"
                  href={'https://wa.me/' + CONTACT_PHONE.slice(1)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Nur eine kurze Frage? Schreib mir per WhatsApp.
                </a>
              </p>
            </div>
          )}
          <ContactForm name={name} ready={ready} />
        </div>
      ))}
    </>
  )
}
