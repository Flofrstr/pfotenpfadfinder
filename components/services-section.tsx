'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useRef, useState, type ReactNode } from 'react'
import { DogCount } from '@/components/dog-count'
import { PriceRow, PriceSheet } from '@/components/price-list'
import { Button } from '@/components/ui/button'
import { AccessibleAnimatedNumber } from '@/components/ui/accessible-animated-number'
import { getTieredPrice } from '@/lib/pricing'
import { PRICING } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const loadPriceCalculator = () =>
  import('@/components/price-calculator').then(module => module.PriceCalculatorContent)
const PriceCalculatorContent = dynamic(loadPriceCalculator, {
  // The calendar starts on the visitor's local date, never the build date.
  ssr: false,
  loading: () => (
    <p role="status" className="min-h-[65svh] py-12 text-center text-foreground/70">
      Preisrechner wird geladen …
    </p>
  ),
})

const holidaySurcharge = Math.round((PRICING.holidayMultiplier - 1) * 100)

interface PriceItemProps {
  title: string
  detail: string
  value: number
}

function PriceItem({ title, detail, value }: PriceItemProps) {
  return (
    <PriceRow title={title} detail={detail}>
      <AccessibleAnimatedNumber value={value} />
      <span aria-hidden="true"> €</span>
      <span className="sr-only"> Euro</span>
    </PriceRow>
  )
}

interface CareRatesProps {
  dogs: number
  holidays: boolean
  overview: boolean
}

function CareRates({ dogs, holidays, overview }: CareRatesProps) {
  const multiplier = holidays ? PRICING.holidayMultiplier : 1
  return (
    <>
      <div
        role="region"
        aria-labelledby={overview ? 'preise-betreuung-heading' : 'care-prices-heading'}
      >
        {!overview && (
          <h3 id="care-prices-heading" className="mb-1 text-lg font-bold sm:text-xl">
            Hundebetreuung
          </h3>
        )}
        <p
          aria-live="polite"
          aria-atomic="true"
          className="text-sm font-medium text-muted-foreground"
        >
          {dogs === 1 ? 'Preis für 1 Hund' : 'Gesamtpreis für ' + dogs + ' Hunde'}
          {holidays && <span className="max-lg:sr-only"> · inkl. Feiertagszuschlag</span>}
        </p>
        <dl>
          <PriceItem
            title="Tagesbetreuung"
            detail="Pro Tag, bis zu 12 Stunden"
            value={getTieredPrice(PRICING.dayCare, dogs) * multiplier}
          />
          <PriceItem
            title="Urlaubsbetreuung"
            detail="Pro Nacht"
            value={getTieredPrice(PRICING.overnight, dogs) * multiplier}
          />
          <PriceRow title="„Nie allein“-Pauschale" detail="Optional, pro Tag oder Nacht">
            +{PRICING.neverAlonePerBillingUnit}€
          </PriceRow>
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Für die Einzelbetreuung eines Hundes gilt der Preis für zwei Hunde.
        </p>
      </div>
      <div role="region" aria-labelledby="trial-prices-heading" className="mt-6">
        <h3 id="trial-prices-heading" className="mb-1 text-lg font-bold sm:text-xl">
          Kennenlernen
        </h3>
        <dl>
          <PriceItem
            title="Kennenlernen"
            detail="60 Minuten mit Gassirunde"
            value={getTieredPrice(PRICING.meetAndGreet, dogs)}
          />
          <PriceItem
            title="Probetag"
            detail="Bis zu 12 Stunden"
            value={getTieredPrice(PRICING.trialDay, dogs)}
          />
          <PriceItem
            title="Probeübernachtung"
            detail="Mit Übernachtung"
            value={getTieredPrice(PRICING.trialOvernight, dogs)}
          />
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Jeder Kennenlern- und Probetermin wird einmalig berechnet.
        </p>
      </div>
    </>
  )
}

interface ServicesSectionProps {
  muzzlePrices?: ReactNode
}

export function ServicesSection({ muzzlePrices }: ServicesSectionProps) {
  const overview = Boolean(muzzlePrices)
  const [showCalculator, setShowCalculator] = useState(false)
  const [dogs, setDogs] = useState(1)
  const [singleCare, setSingleCare] = useState(false)
  const [holidays, setHolidays] = useState(false)
  const needsFocus = useRef(false)

  function changeDogs(value: number) {
    setDogs(value)
    setSingleCare(false)
  }

  const focusHeading = (heading: HTMLHeadingElement | null) => {
    if (!needsFocus.current || !heading) return
    needsFocus.current = false
    heading.focus({ preventScroll: true })
    heading.scrollIntoView({ behavior: 'instant', block: 'start' })
  }

  const changeView = (calculator: boolean) => {
    needsFocus.current = true
    setShowCalculator(calculator)
  }

  const controls = (
    <div
      className={cn(
        'sticky top-(--header-height) z-20 bg-card py-2',
        overview
          ? 'mb-3 md:static'
          : 'max-lg:mt-6 max-lg:rounded-t-2xl max-lg:border-b max-lg:px-4 sm:max-lg:px-8 lg:static lg:mt-6 lg:bg-transparent max-lg:short-landscape:flex max-lg:short-landscape:items-center max-lg:short-landscape:gap-4',
      )}
    >
      <fieldset className="min-w-0 max-lg:short-landscape:flex-1">
        <legend
          className={cn(
            'mb-2 text-[.8rem] font-bold lg:text-sm',
            !overview && 'max-lg:short-landscape:sr-only',
          )}
        >
          Hunde aus einem Haushalt
        </legend>
        <DogCount value={dogs} onChange={changeDogs} />
      </fieldset>
      <button
        type="button"
        role="switch"
        aria-checked={holidays}
        aria-label="Feiertagspreise anzeigen"
        aria-describedby="holiday-pricing-note"
        onClick={() => setHolidays(current => !current)}
        className="mt-1 flex min-h-11 items-center gap-3 text-sm font-semibold max-sm:text-[.8rem] max-lg:short-landscape:mt-0 max-lg:short-landscape:gap-2 max-lg:short-landscape:text-xs"
      >
        <span
          aria-hidden="true"
          className={cn(
            'flex w-11 shrink-0 rounded-full p-1 transition-colors',
            holidays ? 'bg-primary' : 'bg-foreground/55',
          )}
        >
          <span
            className={cn(
              'size-4 rounded-full bg-paper transition-transform',
              holidays && 'translate-x-5 dark:bg-ink',
            )}
          />
        </span>
        Feiertagspreise (+{holidaySurcharge} %)
      </button>
      <span id="holiday-pricing-note" className="sr-only">
        {holidaySurcharge} % Zuschlag für Hundebetreuung an Feiertagen in NRW.
      </span>
    </div>
  )
  const rates = <CareRates dogs={dogs} holidays={holidays} overview={overview} />
  const calculator = (
    <section
      id="preisrechner"
      aria-labelledby="price-section-heading"
      tabIndex={-1}
      className="scroll-mt-5 focus:outline-none"
    >
      <h2
        ref={focusHeading}
        id="price-section-heading"
        tabIndex={-1}
        className="section-title scroll-mt-5 focus:outline-none max-sm:text-[min(7.5vw,2.4rem)]"
      >
        {overview ? 'Gesamtpreisrechner' : 'Preisrechner'}
      </h2>
      <p className="mt-3 mb-8 text-sm leading-relaxed text-foreground/80 md:text-base">
        Wähle den Zeitraum für die Betreuung. Feiertagszuschläge werden automatisch berücksichtigt.
      </p>
      <div
        id="price-calculator-panel"
        role={overview ? 'region' : undefined}
        aria-label={overview ? 'Preisrechner' : undefined}
      >
        <PriceCalculatorContent
          numberOfDogs={dogs}
          onNumberOfDogsChange={changeDogs}
          singleCare={singleCare}
          onSingleCareChange={setSingleCare}
          contactHref={overview ? '/hundebetreuung#kontakt' : undefined}
          vacationHref={overview ? '/hundebetreuung#urlaubszeiten' : undefined}
        />
      </div>
    </section>
  )

  const taxNote = (
    <p className="mt-5 text-xs text-muted-foreground max-lg:text-center lg:text-right">
      Gemäß §19 UStG wird keine Umsatzsteuer berechnet.
    </p>
  )

  if (overview)
    return (
      <>
        <section id="preise" aria-labelledby="price-title" className="bg-grass py-8 md:py-12">
          <div className="container">
            <div className="mx-auto max-w-xl md:max-w-6xl">
              <div className="grid gap-6 md:grid-cols-2">
                <PriceSheet id="preise-betreuung" title="Hundebetreuung" href="/hundebetreuung">
                  {controls}
                  {rates}
                </PriceSheet>
                {muzzlePrices}
              </div>
              {taxNote}
            </div>
          </div>
        </section>
        <div className="container py-12 lg:py-16">
          <div className="mx-auto max-w-6xl">{calculator}</div>
        </div>
      </>
    )

  return (
    <section id="preise" className="bg-grass py-10 md:py-16">
      <div className="container">
        <div className="mx-auto max-w-xl lg:max-w-6xl">
          {showCalculator ? (
            <>
              <button
                type="button"
                onClick={() => changeView(false)}
                className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold underline-offset-4 hover:underline"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Zur Preisübersicht
              </button>
              {calculator}
            </>
          ) : (
            <>
              <div className="flex flex-col lg:grid lg:grid-cols-[.8fr_1.2fr] lg:items-start lg:gap-[6%]">
                <div className="contents lg:sticky lg:top-32 lg:block">
                  <h2
                    ref={focusHeading}
                    id="price-section-heading"
                    tabIndex={-1}
                    className="section-title scroll-mt-5 focus:outline-none max-lg:text-center max-sm:text-[min(8.9vw,2.4rem)]"
                  >
                    Preise &amp; <span className="text-fern">Services</span>
                  </h2>
                  {controls}
                  <div className="mt-6 max-lg:order-3 max-lg:text-center lg:border-t lg:border-foreground/20 lg:pt-6">
                    <p className="mb-4 text-sm leading-relaxed">
                      Mit dem Rechner kannst du den Preis für einen Tag oder den gesamten Aufenthalt
                      ermitteln.
                    </p>
                    <Button
                      type="button"
                      className="max-sm:w-full"
                      onClick={() => changeView(true)}
                      onPointerEnter={() => void loadPriceCalculator()}
                      onFocus={() => void loadPriceCalculator()}
                      size="lg"
                      variant="sunshine"
                    >
                      Gesamtpreis berechnen <ArrowRight aria-hidden="true" />
                    </Button>
                  </div>
                </div>
                <div className="rounded-b-2xl bg-card p-4 sm:p-8 lg:rounded-2xl">{rates}</div>
              </div>
              {taxNote}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
