'use client'

import { useState, useMemo, useCallback, useRef, type KeyboardEvent, type ReactNode } from 'react'
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Calculator,
  Heart,
  Info,
} from 'lucide-react'
import { useScrollable } from '@/components/use-scrollable'
import { DogCount } from '@/components/dog-count'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { isNrwHoliday } from '@/lib/nrw-holidays'
import { calculatePrice, getTieredPrice, toLocalDateKey } from '@/lib/pricing'
import { PRICING } from '@/lib/site-data'
import { vacationLabel, vacationsDuring } from '@/lib/vacations'

type DepartureTime = 'vor12' | 'ab12'

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function isBeforeDay(a: Date, b: Date): boolean {
  return toLocalDateKey(a) < toLocalDateKey(b)
}

function isBetween(date: Date, start: Date, end: Date): boolean {
  return !isBeforeDay(date, start) && !isBeforeDay(end, date)
}

const dateFormatter = new Intl.DateTimeFormat('de-DE', {
  timeZone: 'UTC',
  weekday: 'short',
  day: 'numeric',
  month: 'short',
})
const monthFormatter = new Intl.DateTimeFormat('de-DE', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

// Calendar cells are local civil dates, not instants. Preserve their day in any time zone.
function calendarDate(date: Date, formatter = dateFormatter) {
  return formatter.format(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
}

const currencyFormatter = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
})
const WEEKDAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

interface PriceCalculatorContentProps {
  numberOfDogs: number
  onNumberOfDogsChange: (count: number) => void
}

export function PriceCalculatorContent({
  numberOfDogs,
  onNumberOfDogsChange,
}: PriceCalculatorContentProps) {
  const costs = useRef<HTMLDivElement>(null)
  const scrollTabIndex = useScrollable(costs)
  const [startDate, setStartDate] = useState<Date | null>(null)
  const [endDate, setEndDate] = useState<Date | null>(null)
  const [departureTime, setDepartureTime] = useState<DepartureTime>('vor12')
  const [includeNieAllein, setIncludeNieAllein] = useState(false)
  const [singleCare, setSingleCare] = useState(false)
  const [today] = useState(() => {
    const date = new Date()
    return new Date(date.getFullYear(), date.getMonth(), date.getDate())
  })
  const [viewMonth, setViewMonth] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  )

  const changeDogCount = (count: number) => {
    onNumberOfDogsChange(count)
    setSingleCare(false)
  }

  const billingDogs = singleCare && numberOfDogs === 1 ? 2 : numberOfDogs
  const overnightPrice = getTieredPrice(PRICING.overnight, billingDogs)
  const holidaySurcharge = Math.round((PRICING.holidayMultiplier - 1) * 100)
  const isDaycare = Boolean(startDate && endDate && isSameDay(startDate, endDate))
  const vacationDates = startDate
    ? vacationsDuring(toLocalDateKey(startDate), toLocalDateKey(endDate ?? startDate))
        .map(vacationLabel)
        .join(', ')
    : ''

  const period =
    startDate && endDate && !vacationDates
      ? [
          startDate.toLocaleDateString('de-DE'),
          !isDaycare && 'bis ' + endDate.toLocaleDateString('de-DE'),
        ]
          .filter(Boolean)
          .join(' ') +
        ' · ' +
        [
          numberOfDogs === 1 ? '1 Hund' : numberOfDogs + ' Hunde',
          isDaycare
            ? 'Tagesbetreuung'
            : departureTime === 'ab12'
              ? 'Abholung ab 12 Uhr'
              : 'Abholung vor 12 Uhr',
          singleCare && numberOfDogs === 1 && 'Einzelbetreuung',
          includeNieAllein && 'Nie allein',
        ]
          .filter(Boolean)
          .join(' · ')
      : ''

  const handleDayClick = useCallback(
    (date: Date) => {
      if (isBeforeDay(date, today)) return
      if (!startDate || endDate || isBeforeDay(date, startDate)) {
        setStartDate(date)
        setEndDate(null)
      } else {
        setEndDate(date)
      }
    },
    [startDate, endDate, today],
  )

  const calculation = useMemo(() => {
    if (!startDate || !endDate) return null
    return calculatePrice({
      startDate: toLocalDateKey(startDate),
      endDate: toLocalDateKey(endDate),
      numberOfDogs: billingDogs,
      departureTime: departureTime === 'ab12' ? 'fromNoon' : 'beforeNoon',
      includeNeverAlone: includeNieAllein,
    })
  }, [startDate, endDate, departureTime, billingDogs, includeNieAllein])

  const overnightItems = useMemo(() => {
    if (!startDate || !endDate) return []
    const items = []
    const date = new Date(startDate)
    while (isBeforeDay(date, endDate)) {
      const next = new Date(date)
      next.setDate(next.getDate() + 1)
      const holiday = isNrwHoliday(date)
      items.push({
        key: toLocalDateKey(date),
        label: `Übernachtung ${calendarDate(date)} → ${calendarDate(next)}`,
        holiday,
        price: overnightPrice * (holiday ? PRICING.holidayMultiplier : 1),
      })
      date.setDate(date.getDate() + 1)
    }
    return items
  }, [startDate, endDate, overnightPrice])

  const canGoPrev = viewMonth > new Date(today.getFullYear(), today.getMonth(), 1)

  return (
    <div>
      <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
        <div className="min-w-0 space-y-5">
          <CalculatorStep number={1} title="Anzahl der Hunde">
            <DogCount value={numberOfDogs} onChange={changeDogCount} className="mt-5 sm:gap-3" />
            <p className="mt-3 text-xs text-muted-foreground">
              Staffelpreise gelten für Hunde aus einem Haushalt.
            </p>
            <label
              className={cn(
                'mt-4 flex items-start gap-3 border-t border-border pt-4 text-sm',
                numberOfDogs === 1 ? 'cursor-pointer' : 'text-muted-foreground lg:hidden',
              )}
            >
              <input
                type="checkbox"
                disabled={numberOfDogs !== 1}
                checked={singleCare}
                onChange={event => setSingleCare(event.target.checked)}
                className="size-6 shrink-0 accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
              <span>
                Einzelbetreuung gewünscht
                <span className="mt-1 block text-xs text-muted-foreground">
                  Zum Preis für zwei Hunde
                </span>
              </span>
            </label>
          </CalculatorStep>

          <CalculatorStep
            number={2}
            title="Zeitraum"
            action={
              startDate && (
                <button
                  type="button"
                  onClick={() => {
                    setStartDate(null)
                    setEndDate(null)
                  }}
                  className="min-h-11 rounded-md text-xs font-medium text-foreground/70 underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Zurücksetzen
                </button>
              )
            }
          >
            <div className="mt-4 rounded-xl bg-primary p-4 text-primary-foreground sm:p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-service-accent text-service-accent-foreground">
                  <Info aria-hidden="true" className="size-5" />
                </span>
                <h4 className="text-lg leading-tight font-bold text-balance sm:text-xl">
                  Freie Termine nur auf Anfrage
                </h4>
              </div>
              <p className="mt-3 text-base leading-relaxed">
                Der Kalender zeigt die Preise. Ob der Termin noch frei ist, prüfe ich auf Anfrage.
                Auch belegte Tage sind auswählbar.
              </p>
              <a
                data-care-request={vacationDates ? undefined : period}
                href={vacationDates ? '#urlaubszeiten' : '#kontakt'}
                className="mt-2 inline-flex min-h-8 items-center gap-2 rounded-sm text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
              >
                {vacationDates
                  ? 'Meine Urlaubszeiten'
                  : period
                    ? 'Wunschtermin anfragen'
                    : 'Betreuung anfragen'}
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
            <div
              aria-live="polite"
              aria-atomic="true"
              className="mt-5 min-h-16 content-center rounded-xl bg-accent/10 px-4 py-3 text-sm font-medium"
            >
              {!startDate ? (
                <span>
                  Wähle zuerst den Anreisetag. Für einen einzelnen Tag tippe zweimal auf dasselbe
                  Datum.
                </span>
              ) : !endDate ? (
                <>
                  {calendarDate(startDate)} → Abreisetag wählen
                  <button
                    type="button"
                    className="block min-h-11 font-semibold text-fern underline underline-offset-4"
                    onClick={() => setEndDate(startDate)}
                  >
                    Nur diesen Tag betreuen
                  </button>
                </>
              ) : (
                <>
                  {calendarDate(startDate)}
                  {!isDaycare && ` → ${calendarDate(endDate)}`}
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">
                    {isDaycare
                      ? '1 Tag Tagesbetreuung'
                      : `${calculation?.overnightNights} ${calculation?.overnightNights === 1 ? 'Nacht' : 'Nächte'}`}
                  </span>
                </>
              )}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                disabled={!canGoPrev}
                onClick={() =>
                  setViewMonth(
                    previous => new Date(previous.getFullYear(), previous.getMonth() - 1, 1),
                  )
                }
                aria-label="Vorheriger Monat"
              >
                <ChevronLeft aria-hidden="true" />
              </Button>
              <p aria-live="polite" className="text-sm font-semibold">
                {calendarDate(viewMonth, monthFormatter)}
              </p>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() =>
                  setViewMonth(
                    previous => new Date(previous.getFullYear(), previous.getMonth() + 1, 1),
                  )
                }
                aria-label="Nächster Monat"
              >
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
            <div className="mt-2 grid grid-cols-7">
              {WEEKDAYS.map(day => (
                <div
                  key={day}
                  className="py-2 text-center text-xs font-medium text-muted-foreground"
                >
                  {day}
                </div>
              ))}
            </div>
            <CalendarGrid
              viewMonth={viewMonth}
              startDate={startDate}
              endDate={endDate}
              today={today}
              onDayClick={handleDayClick}
              onMonthChange={setViewMonth}
            />
            <div aria-live="polite" aria-atomic="true">
              {vacationDates && (
                <p className="mt-3 text-sm font-semibold text-berry">
                  Keine Betreuung während meines Urlaubs
                  <span className="mt-1 block font-medium text-balance">{vacationDates}</span>
                </p>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2 rounded-full bg-service-holiday" />
                Feiertag (NRW) · +{holidaySurcharge} %
              </span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="size-3 rounded-sm bg-service-accent" />
                Ankunft / Abreise
              </span>
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-3 w-4 rounded-sm bg-berry/15 text-center leading-3 text-berry"
                >
                  —
                </span>
                Mein Urlaub
              </span>
            </div>
          </CalculatorStep>

          <CalculatorStep number={3} title="Abholung und Extras">
            {isDaycare ? (
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">
                Der Tagespreis gilt für bis zu 12 Stunden.
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-2 gap-3">
                <TimeButton
                  active={departureTime === 'vor12'}
                  onClick={() => setDepartureTime('vor12')}
                  label="Vor 12 Uhr"
                  sublabel="Ohne Aufpreis"
                />
                <TimeButton
                  active={departureTime === 'ab12'}
                  onClick={() => setDepartureTime('ab12')}
                  label="Ab 12 Uhr"
                  sublabel="+ Tagesbetreuung"
                />
              </div>
            )}
            <label className="mt-5 flex cursor-pointer items-start gap-3 border-t border-border pt-5">
              <input
                type="checkbox"
                checked={includeNieAllein}
                onChange={event => setIncludeNieAllein(event.target.checked)}
                className="size-6 shrink-0 accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              />
              <span className="flex-1 text-sm font-medium">
                <Heart aria-hidden="true" className="mr-2 inline-block size-4 text-accent" />
                Nie allein Pauschale
                <span className="mt-1 block text-xs font-normal text-muted-foreground">
                  Optional · +{currencyFormatter.format(PRICING.neverAlonePerBillingUnit)} pro
                  Tag/Nacht
                </span>
              </span>
            </label>
          </CalculatorStep>
        </div>

        <aside
          aria-labelledby="calculation-heading"
          className="overflow-hidden rounded-2xl border border-accent/40 bg-secondary/35 lg:sticky lg:top-36"
        >
          <div className="flex items-center gap-3 border-b border-foreground/10 px-5 py-5 sm:px-6">
            <span className="rounded-xl bg-accent/15 p-2.5">
              <Calculator
                aria-hidden="true"
                className="size-5 text-accent dark:text-service-accent"
              />
            </span>
            <h3 id="calculation-heading" className="text-lg font-bold">
              Deine Berechnung
            </h3>
          </div>
          <div className="p-5 sm:p-6">
            {!calculation ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <span className="rounded-full bg-accent/10 p-5">
                  <CalendarDays aria-hidden="true" className="size-9 text-muted-foreground" />
                </span>
                <p className="max-w-64 text-sm leading-relaxed text-muted-foreground">
                  Wähle Ankunft und Abreise, um den Preis für deinen Wunschzeitraum zu sehen.
                </p>
              </div>
            ) : (
              <div
                role="region"
                aria-label="Kosten je Betreuungstag"
                ref={costs}
                tabIndex={scrollTabIndex}
                className="max-h-[30rem] space-y-5 overflow-y-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {overnightItems.map(item => (
                  <LineItem
                    key={item.key}
                    label={item.label}
                    detail={
                      item.holiday ? `Feiertag (NRW) · +${holidaySurcharge} %` : 'Urlaubsbetreuung'
                    }
                    price={item.price}
                    highlight={item.holiday}
                  />
                ))}
                {calculation.daycareDays > 0 && endDate && (
                  <LineItem
                    label={
                      isDaycare
                        ? `Tagesbetreuung ${calendarDate(endDate)}`
                        : `Abholung ${calendarDate(endDate)} ab 12 Uhr`
                    }
                    detail={
                      calculation.holidayDaycare
                        ? `Feiertag (NRW) · +${holidaySurcharge} %`
                        : 'Tagesbetreuung'
                    }
                    price={calculation.daycareCost}
                    highlight={calculation.holidayDaycare > 0}
                  />
                )}
                {includeNieAllein && (
                  <LineItem
                    label="Nie allein Pauschale"
                    detail={`${calculation.overnightNights + calculation.daycareDays}× ${currencyFormatter.format(PRICING.neverAlonePerBillingUnit)} pro Tag/Nacht`}
                    price={calculation.neverAloneCost}
                  />
                )}
                {calculation.holidayNames.length > 0 && (
                  <p className="sr-only">
                    Feiertage im Zeitraum: {calculation.holidayNames.join(', ')}
                  </p>
                )}
              </div>
            )}
            <div className="mt-5 border-t border-accent/20 pt-5 lg:mt-6 lg:pt-6">
              {calculation && (
                <fieldset className="mb-5 lg:hidden">
                  <legend className="sr-only">Hundeanzahl für den Gesamtpreis</legend>
                  <DogCount value={numberOfDogs} onChange={changeDogCount} comparison />
                </fieldset>
              )}
              {calculation && vacationDates && (
                <p className="mb-3 font-semibold text-berry">
                  Dein Zeitraum überschneidet sich mit meinem Urlaub.
                </p>
              )}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">
                  {vacationDates ? 'Preisbeispiel' : 'Preis für den Aufenthalt'}
                </p>
                <output
                  aria-live="polite"
                  aria-atomic="true"
                  aria-label="Gesamtpreis"
                  className="text-4xl font-bold tracking-tight tabular-nums max-[380px]:text-[1.65rem] dark:text-service-accent"
                >
                  {calculation ? currencyFormatter.format(calculation.total) : '– €'}
                </output>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Preis für {numberOfDogs} {numberOfDogs === 1 ? 'Hund' : 'Hunde'}
                {singleCare && numberOfDogs === 1 && ' · Einzelbetreuung zum Preis für 2 Hunde'}
                {' · '}
                {calculation
                  ? 'Feiertagszuschläge sind enthalten.'
                  : 'Feiertagszuschläge werden automatisch berücksichtigt.'}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Für neue Hunde kommen Kennenlernen und Probetermine hinzu.
              </p>
              {calculation &&
                (vacationDates ? (
                  <div className="mt-5 text-sm">
                    <p className="mt-1">{vacationDates}</p>
                    <a className="text-link mt-1" href="#calculator-step-2">
                      Anderen Zeitraum wählen
                    </a>
                  </div>
                ) : (
                  <>
                    <p className="mt-5 text-sm font-medium text-pretty">
                      Deine Auswahl reserviert keinen Platz. Ob ich noch einen frei habe, prüfe ich
                      persönlich.
                    </p>
                    <Button asChild size="lg" variant="sunshine" className="mt-3 w-full">
                      <a data-care-request={period} href="#kontakt">
                        Verfügbarkeit anfragen
                      </a>
                    </Button>
                  </>
                ))}
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Gemäß §19 UStG wird keine Umsatzsteuer berechnet.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

interface CalculatorStepProps {
  number: number
  title: string
  action?: ReactNode
  children: ReactNode
}

function CalculatorStep({ number, title, action, children }: CalculatorStepProps) {
  return (
    <section
      aria-labelledby={`calculator-step-${number}`}
      className="rounded-2xl border border-foreground/10 bg-secondary/35 p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <h3
          id={`calculator-step-${number}`}
          className="flex items-center gap-3 text-base font-semibold sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-service-accent text-sm text-service-accent-foreground"
          >
            {number}
          </span>
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  )
}

interface CalendarGridProps {
  viewMonth: Date
  startDate: Date | null
  endDate: Date | null
  today: Date
  onDayClick: (date: Date) => void
  onMonthChange: (date: Date) => void
}

function CalendarGrid({
  viewMonth,
  startDate,
  endDate,
  today,
  onDayClick,
  onMonthChange,
}: CalendarGridProps) {
  const year = viewMonth.getFullYear()
  const month = viewMonth.getMonth()
  const [hover, setHover] = useState<Date | null>(null)
  const [cursor, setCursor] = useState<Date | null>(null)
  const moveFocus = useRef(false)
  const inMonth = (date: Date | null) => date?.getFullYear() === year && date.getMonth() === month
  const tabStop = [cursor, endDate, startDate, today].find(inMonth) ?? viewMonth
  const choosingEnd = startDate && !endDate
  const visualEnd =
    endDate ?? (choosingEnd && hover && inMonth(hover) && hover >= startDate ? hover : null)
  const monthLabel = calendarDate(viewMonth, monthFormatter)
  const cells = useMemo(() => {
    const days = new Date(year, month + 1, 0).getDate()
    const offset = (new Date(year, month, 1).getDay() + 6) % 7
    return Array.from({ length: offset + days }, (_, i) => {
      if (i < offset) return null
      const date = new Date(year, month, i - offset + 1)
      const isPast = isBeforeDay(date, today)
      return {
        date,
        isPast,
        holiday: isNrwHoliday(date),
        vacation: !isPast && vacationsDuring(toLocalDateKey(date)).length > 0,
      }
    })
  }, [year, month, today])

  function navigate(event: KeyboardEvent<HTMLButtonElement>, date: Date) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const weekday = (date.getDay() + 6) % 7
    const offsets: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
      Home: -weekday,
      End: 6 - weekday,
    }
    let next: Date
    if (event.key === 'PageUp' || event.key === 'PageDown') {
      const destination = month + (event.key === 'PageUp' ? -1 : 1)
      const last = new Date(year, destination + 1, 0).getDate()
      next = new Date(year, destination, Math.min(last, date.getDate()))
    } else if (Object.hasOwn(offsets, event.key)) {
      next = new Date(year, month, date.getDate() + offsets[event.key])
    } else return
    event.preventDefault()
    if (next < today) next = today
    if (isSameDay(next, date)) return
    moveFocus.current = true
    if (choosingEnd) setHover(next)
    setCursor(next)
    if (!inMonth(next)) onMonthChange(new Date(next.getFullYear(), next.getMonth(), 1))
  }

  return (
    <div
      role="group"
      aria-label={monthLabel + ' – mit Pfeiltasten navigieren'}
      className="grid grid-cols-7 gap-y-1"
    >
      {cells.map((cell, index) => {
        if (!cell) return <div key={`empty-${index}`} className="h-11" />
        const { date, isPast, holiday, vacation } = cell
        const focusable = isSameDay(date, tabStop)
        const isToday = isSameDay(date, today)
        const isStart = startDate && isSameDay(date, startDate)
        const isEnd = endDate && isSameDay(date, endDate)
        const isVisualEnd = visualEnd && isSameDay(date, visualEnd)
        const inRange = startDate && visualEnd && isBetween(date, startDate, visualEnd)
        return (
          <button
            type="button"
            key={date.getTime()}
            tabIndex={focusable ? 0 : -1}
            ref={button => {
              if (button && focusable && moveFocus.current) {
                moveFocus.current = false
                button.focus()
              }
            }}
            onKeyDown={event => navigate(event, date)}
            onFocus={() => setCursor(date)}
            onClick={() => {
              setHover(null)
              onDayClick(date)
            }}
            onMouseEnter={choosingEnd ? () => setHover(date) : undefined}
            onMouseLeave={choosingEnd ? () => setHover(null) : undefined}
            disabled={isPast}
            aria-label={`${date.getDate()}. ${monthLabel}${holiday ? ' (Feiertag)' : ''}${vacation ? ' (Urlaub, keine Betreuung)' : ''}`}
            aria-pressed={Boolean(isStart || isEnd)}
            aria-current={isToday ? 'date' : undefined}
            className={cn(
              'relative flex h-11 w-full items-center justify-center rounded-sm text-sm transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
              isPast && 'cursor-not-allowed text-foreground/25',
              !isPast && !isStart && !isEnd && 'hover:bg-accent/20',
              isToday && 'ring-1 ring-accent/50 ring-inset',
              holiday && !isPast && 'ring-1 ring-service-holiday ring-inset',
              inRange && !isStart && !isEnd && 'rounded-none bg-accent/15',
              vacation && 'bg-berry/10 text-berry line-through hover:bg-berry/15',
              isVisualEnd && !isEnd && 'rounded-r-sm',
              (isStart || isEnd) &&
                'bg-service-accent font-semibold text-service-accent-foreground hover:bg-service-accent',
            )}
          >
            <span>{date.getDate()}</span>
            {holiday && (
              <span
                aria-hidden="true"
                className={cn(
                  'absolute bottom-1 size-1 rounded-full',
                  isStart || isEnd ? 'bg-service-accent-foreground' : 'bg-service-holiday',
                )}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

interface TimeButtonProps {
  active: boolean
  onClick: () => void
  label: string
  sublabel: string
}

function TimeButton({ active, onClick, label, sublabel }: TimeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'flex flex-col items-center gap-1 rounded-sm border px-2 py-4 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none motion-safe:active:scale-[0.98]',
        active
          ? 'border-accent bg-accent/15'
          : 'border-foreground/15 bg-transparent hover:border-service-accent/60',
      )}
    >
      <span className="text-sm font-semibold">{label}</span>
      <span className="text-xs text-muted-foreground">{sublabel}</span>
    </button>
  )
}

interface LineItemProps {
  label: string
  detail: string
  price: number
  highlight?: boolean
}

function LineItem({ label, detail, price, highlight }: LineItemProps) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-border/70 pb-4 max-lg:last-of-type:border-b-0 max-lg:last-of-type:pb-0 lg:gap-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p
          className={cn(
            'mt-1 text-xs leading-relaxed text-muted-foreground',
            highlight && 'font-medium text-service-holiday',
          )}
        >
          {detail}
        </p>
      </div>
      <p className="shrink-0 text-right text-base font-bold tabular-nums max-lg:min-w-[4rem]">
        {currencyFormatter.format(price)}
      </p>
    </div>
  )
}
