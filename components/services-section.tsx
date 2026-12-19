'use client'

import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Heart,
  Home,
  MapPin,
  type LucideIcon,
} from 'lucide-react'
import { PriceDogs } from '@/components/dog-illustrations'
import dynamic from 'next/dynamic'
import { useRef, useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { AccessibleAnimatedNumber } from '@/components/ui/accessible-animated-number'
import { getTieredPrice } from '@/lib/pricing'
import { PRICING, SERVICE_AREAS } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const loadCompanions = () => import('@/components/price-companions')
const PriceCompanions = dynamic(loadCompanions)

const loadPriceCalculator = () =>
  import('@/components/price-calculator').then(module => module.PriceCalculatorContent)
const PriceCalculatorContent = dynamic(loadPriceCalculator, {
  loading: () => (
    <p role="status" className="py-12 text-center text-foreground/70">
      Preisrechner wird geladen …
    </p>
  ),
})

interface ServicesSectionProps {
  mascot: ReactNode
}

export function ServicesSection({ mascot }: ServicesSectionProps) {
  const [showCalculator, setShowCalculator] = useState(false)
  const [numberOfDogs, setNumberOfDogs] = useState(1)
  const [showHolidayPricing, setShowHolidayPricing] = useState(false)
  const holidayMultiplier = showHolidayPricing ? PRICING.holidayMultiplier : 1
  const holidaySurcharge = Math.round((PRICING.holidayMultiplier - 1) * 100)
  const needsFocus = useRef(false)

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
  const openCalculator = () => changeView(true)

  return (
    <section id="preise" className="bg-background pt-16 pb-10 md:pt-24 md:pb-16">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          {showCalculator ? (
            <>
              <a
                href="#preise"
                onClick={event => {
                  event.preventDefault()
                  changeView(false)
                }}
                className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring dark:text-service-accent"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Zur Preisübersicht
              </a>
              <h2
                ref={focusHeading}
                id="price-section-heading"
                tabIndex={-1}
                className="section-title scroll-mt-20 focus:outline-none"
              >
                Preisrechner
              </h2>
              <p className="mt-4 mb-8 text-sm leading-relaxed text-foreground/70 md:mb-10 md:text-lg">
                Urlaubsbetreuung mit Übernachtung – in drei Schritten zum Gesamtpreis.
              </p>
              <div id="price-calculator-panel" role="region" aria-label="Preisrechner">
                <PriceCalculatorContent
                  numberOfDogs={numberOfDogs}
                  onNumberOfDogsChange={setNumberOfDogs}
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid items-start gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-[6%]">
                <div className="lg:sticky lg:top-32">
                  <h2
                    ref={focusHeading}
                    id="price-section-heading"
                    tabIndex={-1}
                    className="section-title scroll-mt-5 focus:outline-none"
                  >
                    Preise &amp; <span className="text-fern">Services</span>
                  </h2>
                  <p className="copy mt-4">Transparente Preise für professionelle Hundebetreuung</p>
                  <fieldset className="mt-7">
                    <legend className="mb-3 text-sm font-bold">
                      Anzahl Hunde aus einem Haushalt
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3].map(count => {
                        const label = count === 1 ? '1 Hund' : count + ' Hunde'
                        return (
                          <Button
                            key={count}
                            variant="choice"
                            type="button"
                            aria-label={label + ' auswählen'}
                            aria-pressed={count === numberOfDogs}
                            onClick={() => setNumberOfDogs(count)}
                            onFocus={() => void loadCompanions()}
                            onPointerEnter={() => void loadCompanions()}
                            className="px-3 sm:px-5"
                          >
                            {label}
                          </Button>
                        )
                      })}
                    </div>
                  </fieldset>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showHolidayPricing}
                    aria-label="Feiertagspreise anzeigen"
                    aria-describedby="holiday-pricing-note"
                    onClick={() => setShowHolidayPricing(current => !current)}
                    className="mt-3 flex min-h-11 items-center gap-3 text-sm font-semibold"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex w-11 rounded-full p-1 transition-colors',
                        showHolidayPricing ? 'bg-primary' : 'bg-foreground/55',
                      )}
                    >
                      <span
                        className={cn(
                          'size-4 rounded-full bg-paper transition-transform',
                          showHolidayPricing && 'translate-x-5 dark:bg-ink',
                        )}
                      />
                    </span>
                    Feiertagspreise (+{holidaySurcharge} %)
                  </button>
                  <p
                    id="holiday-pricing-note"
                    className="text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="sr-only">
                      {holidaySurcharge} % Zuschlag für Hundebetreuung an Feiertagen in NRW.
                    </span>
                    Einzelbetreuung (auf Wunsch oder bei Unverträglichkeit) = Preis für 2 Hunde
                  </p>
                  <div className="mt-6 border-t border-foreground/20 pt-6">
                    <p className="mb-4 font-semibold lg:hidden">
                      Urlaub geplant? Gesamtpreis in 3 Schritten.
                    </p>
                    <h3 className="hidden font-bold lg:block">
                      Urlaub geplant? Sieh sofort deinen Gesamtpreis.
                    </h3>
                    <p className="mt-2 mb-4 hidden text-sm leading-relaxed text-muted-foreground lg:block">
                      Zeitraum wählen – Übernachtungen, Feiertage und Abholzeit rechnen wir
                      automatisch zusammen.
                    </p>
                    <Button
                      type="button"
                      onClick={openCalculator}
                      onPointerEnter={() => void loadPriceCalculator()}
                      onFocus={() => void loadPriceCalculator()}
                      size="lg"
                      variant="sunshine"
                    >
                      <Calculator aria-hidden="true" />
                      Gesamtpreis berechnen
                      <ArrowRight aria-hidden="true" />
                    </Button>
                  </div>
                </div>
                <div className="relative pt-10 lg:pt-12">
                  <div className="pointer-events-none absolute top-10 right-[7%] z-10 w-[min(74%,15rem)] -translate-y-[77%] lg:top-12">
                    <PriceDogs>
                      {numberOfDogs > 1 && <PriceCompanions count={numberOfDogs} />}
                      {mascot}
                    </PriceDogs>
                  </div>
                  <Card className="paper-card overflow-hidden rounded-[2rem] border-border">
                    <p
                      aria-live="polite"
                      className="bg-meadow px-5 py-4 text-sm font-bold text-paper sm:px-8"
                    >
                      {numberOfDogs === 1
                        ? 'Preis für 1 Hund'
                        : 'Gesamtpreis für ' + numberOfDogs + ' Hunde'}
                      {showHolidayPricing && ' · inkl. Feiertagszuschlag'}
                    </p>
                    <ServiceCard id="care-prices" title="Hundebetreuung" icon={Home}>
                      <CardContent className="space-y-3.5 p-0">
                        <PriceItem
                          title="Tagesbetreuung"
                          subtitle="Max. 12 Stunden"
                          value={getTieredPrice(PRICING.dayCare, numberOfDogs) * holidayMultiplier}
                        />
                        <PriceItem
                          title="Urlaubsbetreuung"
                          subtitle="Mit Übernachtung"
                          value={
                            getTieredPrice(PRICING.overnight, numberOfDogs) * holidayMultiplier
                          }
                        />
                      </CardContent>
                      <CardFooter className="mt-4 justify-between gap-3 p-0">
                        <span className="text-sm font-medium text-foreground/70">
                          Nie allein Pauschale
                        </span>
                        <span className="text-lg font-bold text-accent">
                          +{PRICING.neverAlonePerBillingUnit}€
                        </span>
                      </CardFooter>
                    </ServiceCard>
                    <ServiceCard id="trial-prices" title="Kennenlernen" icon={Heart}>
                      <CardContent className="space-y-3.5 p-0">
                        <PriceItem
                          title="Kennenlernen"
                          subtitle="60 Min. inkl. Gassirunde"
                          value={getTieredPrice(PRICING.meetAndGreet, numberOfDogs)}
                          perUnit="einmalig"
                        />
                        <p className="rounded-sm bg-grass px-3 py-2 text-sm font-medium text-fern">
                          Den Kennenlerntermin bestätige ich dir nach Zahlungseingang.
                        </p>
                        <PriceItem
                          title="Probetag"
                          subtitle="Max. 12 Stunden"
                          value={getTieredPrice(PRICING.trialDay, numberOfDogs)}
                          perUnit="einmalig"
                        />
                        <PriceItem
                          title="Probeübernachtung"
                          subtitle="Mit Übernachtung"
                          value={getTieredPrice(PRICING.trialOvernight, numberOfDogs)}
                          perUnit="einmalig"
                        />
                      </CardContent>
                    </ServiceCard>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-6 sm:px-8">
                      <div>
                        <h3 className="flex items-center gap-2 font-bold">
                          <MapPin aria-hidden="true" className="size-5 text-accent" /> Fahrtkosten
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {SERVICE_AREAS.join(', ')}
                        </p>
                      </div>
                      <div className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:gap-0">
                        <span className="text-lg font-bold">
                          {PRICING.travelPerKilometer.toLocaleString('de-DE', {
                            minimumFractionDigits: 2,
                          })}{' '}
                          €
                        </span>
                        <span className="text-xs text-muted-foreground">pro Kilometer</span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
              <p className="mt-5 text-right text-xs text-muted-foreground">
                Gemäß §19 UStG wird keine Umsatzsteuer berechnet.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

interface ServiceCardProps {
  id: string
  title: string
  icon: LucideIcon
  children: ReactNode
}

function ServiceCard({ id, title, icon: Icon, children }: ServiceCardProps) {
  return (
    <div role="region" aria-labelledby={`${id}-heading`} className="border-t px-5 py-5 sm:px-8">
      <CardHeader className="p-0 pb-4">
        <div className="flex items-center gap-3">
          <span className="text-accent">
            <Icon aria-hidden="true" className="size-5 text-accent" />
          </span>
          <h3
            id={`${id}-heading`}
            className="font-gluten text-2xl leading-none font-bold tracking-tight"
          >
            {title}
          </h3>
        </div>
      </CardHeader>
      {children}
    </div>
  )
}

interface PriceItemProps {
  title: string
  subtitle: string
  value: number
  perUnit?: string
}

function PriceItem({ title, subtitle, value, perUnit = '/Tag' }: PriceItemProps) {
  return (
    <div className="flex items-start justify-between gap-1">
      <div className="flex-1 space-y-1">
        <p className="text-sm leading-tight font-semibold sm:text-base">{title}</p>
        <p className="text-xs leading-tight text-muted-foreground">{subtitle}</p>
      </div>
      <div className="flex min-w-[75px] shrink-0 flex-col items-end">
        <span className="inline-flex items-baseline gap-0.5 whitespace-nowrap">
          <AccessibleAnimatedNumber
            value={value}
            className="text-lg font-bold tabular-nums sm:text-xl"
          />
          <span aria-hidden="true" className="text-lg font-bold sm:text-xl">
            €
          </span>
          <span className="sr-only"> Euro</span>
        </span>
        <p className="text-xs text-muted-foreground">{perUnit}</p>
      </div>
    </div>
  )
}
