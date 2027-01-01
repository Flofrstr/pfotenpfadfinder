'use client'

import { ChevronLeft, ChevronRight, Download, X, ZoomIn } from 'lucide-react'
import { ResponsiveImage } from '@/components/responsive-image'
import { useRef, useState } from 'react'

import { useContactDraft } from '@/components/contact-drafts'
import { contactFields, type ContactFormField } from '@/components/contact-form-fields'
import { Button } from '@/components/ui/button'
import limits from '@/lib/contact-limits.json'
import { Input } from '@/components/ui/input'
import { prefetchPhoto } from '@/lib/photo-loading'

const measures = contactFields('maulkorbberatung').filter(field => field.measurement)

const cmPattern = new RegExp(limits.measurement)
const cmHint = 'Gib ein Maß größer als 0 in Zentimetern ein, z. B. 8,5.'

interface MeasureInputProps {
  field: ContactFormField
  value: string
  onChange: (value: string) => void
  enlarged?: boolean
}

function MeasureInput({ field, value, onChange, enlarged }: MeasureInputProps) {
  const id = enlarged ? 'measure-value' : 'maulkorbberatung-' + field.name
  const [checked, setChecked] = useState(false)
  const invalid = checked && !cmPattern.test(value)
  return (
    <div className="min-w-0">
      <div className="relative">
        <Input
          id={id}
          type="text"
          name={enlarged ? undefined : field.name}
          value={value}
          onChange={event => {
            setChecked(false)
            onChange(event.target.value)
          }}
          onBlur={() => setChecked(true)}
          onInvalid={() => setChecked(true)}
          inputMode="decimal"
          autoComplete={field.autoComplete}
          maxLength={field.maxLength}
          placeholder={enlarged ? field.placeholder?.replace('z. B. ', '') : field.placeholder}
          required={!enlarged && field.required}
          aria-required={field.required}
          pattern={enlarged ? undefined : cmPattern.source}
          title={cmHint}
          aria-label={enlarged ? field.label + ' in Zentimetern' : undefined}
          aria-describedby={
            invalid ? id + '-error' : enlarged ? 'measure-instruction' : id + '-hint'
          }
          aria-invalid={invalid}
          className="h-11 pr-11"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm font-semibold text-muted-foreground"
        >
          cm
        </span>
      </div>
      {invalid && (
        <p id={id + '-error'} className="mt-1 text-xs font-medium text-destructive">
          {value ? 'Bitte eine Zahl über 0 eingeben, z. B. 8,5.' : 'Bitte trage dieses Maß ein.'}
        </p>
      )}
    </div>
  )
}

interface MuzzleMeasurementsProps {
  disabled: boolean
}

export function MuzzleMeasurements({ disabled }: MuzzleMeasurementsProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [previews, setPreviews] = useState<Record<string, string>>({})
  const { values, setField: update } = useContactDraft('maulkorbberatung')
  const [step, setStep] = useState(0)
  const current = measures[step]

  const last = step === measures.length - 1

  function advance() {
    const value = values[current.name]
    if (value && !cmPattern.test(value)) {
      dialog.current?.querySelector('input')?.focus()
      return
    }
    if (last) dialog.current?.close()
    else changeStep(1)
  }

  function changeStep(offset: number) {
    setStep(index => (index + offset + measures.length) % measures.length)
  }

  return (
    <fieldset
      id="masse"
      disabled={disabled}
      className="@container mt-2 min-w-0 border-t pt-5 sm:col-span-2"
    >
      <legend className="sr-only">Maße deines Hundes in Zentimetern (Pflichtfelder)</legend>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="subheading">So misst du richtig</h3>
        <a
          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-fern underline underline-offset-4"
          href="/messanleitung/Pfotenpfadfinder-Messanleitung-Maulkorb.pdf"
          download
        >
          <Download aria-hidden="true" className="size-4" />
          Anleitung als PDF
        </a>
      </div>
      <p className="mt-1 text-sm leading-relaxed">
        Alle vier Maße sind für die Beratung erforderlich. Miss zweimal und trage die Werte in
        Zentimetern ohne Zugaben ein. Den Hechelraum und die Passform stimme ich mit dir ab.
      </p>
      <p className="mt-2 text-sm font-semibold text-fern">
        Tippe auf ein Bild, um Schritt für Schritt zu messen.
      </p>
      <p className="mt-1 text-sm">
        Schon gemessen? Ergänze auch oben deine{' '}
        <a className="font-semibold text-fern underline underline-offset-4" href="#anfrage">
          Kontaktdaten und Nachricht
        </a>
        .
      </p>

      <div className="mt-4 grid gap-x-4 gap-y-5 @min-[23rem]:grid-cols-2">
        {measures.map((field, index) => {
          const id = 'maulkorbberatung-' + field.name
          return (
            <div
              key={id}
              className="grid min-w-0 items-center gap-x-2 gap-y-2 @min-[15rem]:@max-[23rem]:grid-cols-[36%_1fr] @min-[17rem]:gap-x-3"
            >
              <button
                type="button"
                aria-label={'Messanleitung für ' + field.label}
                aria-haspopup="dialog"
                className="relative cursor-zoom-in overflow-hidden rounded-md border bg-paper hover:border-fern focus-visible:outline-2 focus-visible:outline-offset-2 @min-[15rem]:@max-[23rem]:row-span-2"
                onClick={() => {
                  setStep(index)
                  dialog.current?.showModal()
                }}
              >
                <ResponsiveImage
                  src={'/messanleitung/' + field.name + '.png'}
                  onLoad={({ currentTarget }) => {
                    const src = currentTarget.currentSrc
                    setPreviews(previous => ({ ...previous, [field.name]: src }))
                  }}
                  alt=""
                  width={864}
                  height={596}
                  sizes="(max-width: 640px) 48vw, 260px"
                  className="w-full mix-blend-multiply"
                />
                <ZoomIn
                  aria-hidden="true"
                  className="absolute top-1 left-1 size-3.5 text-meadow @min-[23rem]:top-2 @min-[23rem]:left-2 @min-[23rem]:size-5"
                />
              </button>
              <label
                className="flex items-center gap-1.5 text-xs font-semibold @min-[17rem]:text-[.8rem] @min-[26rem]:text-sm"
                htmlFor={id}
              >
                <span
                  aria-hidden="true"
                  className="grid size-6 shrink-0 place-items-center rounded-full bg-sunshine text-sm font-bold text-ink"
                >
                  {index + 1}
                </span>
                {field.label}
              </label>
              <p className="sr-only" id={id + '-hint'}>
                {field.measurement} Angabe in Zentimetern.
              </p>
              <MeasureInput
                field={field}
                value={values[field.name] ?? ''}
                onChange={value => update(field.name, value)}
              />
            </div>
          )
        })}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="measure-title"
        aria-describedby="measure-instruction"
        className="fixed inset-0 m-auto max-h-[94dvh] w-[min(92vw,34rem)] max-w-none overscroll-contain rounded-2xl bg-card text-foreground shadow-xl backdrop:bg-ink/70 short-landscape:w-[min(96vw,51rem)] short-landscape:grid-cols-[minmax(0,1fr)_minmax(19rem,50%)] short-landscape:open:grid"
        onKeyDown={event => {
          if (event.target instanceof HTMLInputElement) {
            if (event.key === 'Enter') {
              event.preventDefault()
              event.currentTarget.querySelector('input')?.blur()
              advance()
            }
            return
          }
          if (event.key === 'ArrowLeft') changeStep(-1)
          if (event.key === 'ArrowRight') changeStep(1)
        }}
      >
        <div className="flex items-center justify-between gap-2 py-3 pr-2 pl-4 sm:pl-5 short-landscape:col-start-2 short-landscape:pb-0">
          <div role="status">
            <p className="mb-1 text-xs font-semibold text-fern">
              Schritt {step + 1} von {measures.length}
            </p>
            <h3 id="measure-title" className="subheading">
              {current.label}
            </h3>
          </div>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label="Messanleitung schließen"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden="true" />
          </Button>
        </div>
        <div className="grid place-items-center bg-paper short-landscape:col-start-1 short-landscape:row-span-2 short-landscape:row-start-1">
          <ResponsiveImage
            src={'/messanleitung/' + current.name + '.png'}
            width={864}
            height={596}
            fullSize
            alt=""
            key={current.name}
            style={{
              backgroundImage: previews[current.name]
                ? `url("${previews[current.name]}")`
                : undefined,
            }}
            onLoad={({ currentTarget }) => {
              if (!last && dialog.current?.open)
                prefetchPhoto(currentTarget, '/messanleitung/' + measures[step + 1].name + '.png')
            }}
            className="max-h-[42dvh] w-full bg-contain bg-center bg-no-repeat object-contain mix-blend-multiply short-landscape:max-h-[88dvh]"
          />
        </div>
        <div className="flex flex-col justify-between px-4 pt-3 pb-5 sm:px-5">
          <p
            id="measure-instruction"
            className="text-sm leading-relaxed sm:text-base short-landscape:text-sm"
          >
            {current.measurement}
          </p>
          <div className="mt-4 flex items-start gap-2 sm:gap-3">
            <Button
              type="button"
              size="icon"
              variant="outline"
              aria-label="Vorheriges Maß"
              disabled={step === 0}
              onClick={() => changeStep(-1)}
            >
              <ChevronLeft aria-hidden="true" />
            </Button>
            <div className="min-w-0 flex-1">
              <MeasureInput
                key={current.name}
                field={current}
                enlarged
                value={values[current.name] ?? ''}
                onChange={value => update(current.name, value)}
              />
            </div>
            <Button type="button" className="shrink-0 gap-1 px-2.5 sm:px-4" onClick={advance}>
              {last ? 'Fertig' : 'Weiter'}
              {!last && <ChevronRight aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </dialog>
    </fieldset>
  )
}
