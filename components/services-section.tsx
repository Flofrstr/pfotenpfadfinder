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
import { DogCount } from '@/components/dog-count'
import { PriceDogs } from '@/components/dog-illustrations'
import dynamic from 'next/dynamic'
import { useRef, useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { AccessibleAnimatedNumber } from '@/components/ui/accessible-animated-number'
import { getTieredPrice } from '@/lib/pricing'
import { PRICING, SERVICE_AREAS } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const singleCareNote = 'Einzelbetreuung (auf Wunsch oder bei Unverträglichkeit) = Preis für 2 Hunde'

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
    <section id="preise" className="bg-background pt-10 pb-8 sm:pt-14 md:pb-16 lg:pt-24">
      <div className="container">
        <div className="mx-auto max-w-xl lg:max-w-6xl">
          {showCalculator ? (
            <>
              <button
                type="button"
                onClick={() => changeView(false)}
                className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring dark:text-service-accent"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Zur Preisübersicht
              </button>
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
              {/* On phones the two columns form a single price sheet with sticky controls. */}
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
                  <p className="copy mt-2 max-lg:text-center max-lg:leading-normal max-lg:text-balance max-sm:text-sm lg:mt-4">
                    Transparente Preise für professionelle Hundebetreuung
                  </p>
                  <div className="sticky top-(--header-height) z-20 bg-card px-4 pt-3 max-lg:order-1 max-lg:border-x max-lg:border-b sm:px-8 lg:static lg:mt-7 lg:bg-transparent lg:p-0 max-lg:short-landscape:flex max-lg:short-landscape:items-center max-lg:short-landscape:gap-4 max-lg:short-landscape:px-3 max-lg:short-landscape:py-2">
                    <fieldset className="min-w-0 max-lg:short-landscape:flex-1">
                      <legend className="mb-2 text-[.8rem] font-bold lg:mb-3 lg:text-sm max-lg:short-landscape:sr-only">
                        Anzahl Hunde aus einem Haushalt
                      </legend>
                      <DogCount
                        value={numberOfDogs}
                        onChange={setNumberOfDogs}
                        onIntent={() => void loadCompanions()}
                        className="lg:flex lg:flex-wrap lg:[&_button]:px-5"
                      />
                    </fieldset>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={showHolidayPricing}
                      aria-label="Feiertagspreise anzeigen"
                      aria-describedby="holiday-pricing-note"
                      onClick={() => setShowHolidayPricing(current => !current)}
                      className="mt-1 flex min-h-11 items-center gap-3 text-sm font-semibold max-lg:w-full max-lg:flex-row-reverse max-lg:justify-between max-sm:text-[.8rem] lg:mt-3 max-lg:short-landscape:mt-0 max-lg:short-landscape:w-auto max-lg:short-landscape:gap-2 max-lg:short-landscape:text-xs"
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
                  </div>
                  <span id="holiday-pricing-note" className="sr-only">
                    {holidaySurcharge} % Zuschlag für Hundebetreuung an Feiertagen in NRW.
                  </span>
                  <p className="hidden text-sm leading-relaxed text-muted-foreground lg:block">
                    {singleCareNote}
                  </p>
                  <div className="max-lg:order-3 max-lg:rounded-b-3xl max-lg:border max-lg:bg-secondary max-lg:px-4 max-lg:py-5 max-lg:text-center lg:mt-6 lg:border-t lg:border-foreground/20 lg:pt-6">
                    <p className="mb-3 font-semibold text-balance lg:hidden">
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
                      className="max-sm:w-full"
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
                <div className="contents lg:block lg:pt-12">
                  <div className="relative mt-14 rounded-t-3xl bg-meadow px-4 py-3 text-paper sm:px-8 lg:mt-0 lg:rounded-t-[2rem] lg:py-4">
                    <div className="pointer-events-none absolute top-0 right-[6%] w-[10.5rem] -translate-y-[77%] sm:w-52 lg:w-60">
                      <PriceDogs>
                        {numberOfDogs > 1 && <PriceCompanions count={numberOfDogs} />}
                        {mascot}
                      </PriceDogs>
                    </div>
                    <p aria-live="polite" aria-atomic="true" className="text-sm font-bold">
                      {numberOfDogs === 1
                        ? 'Preis für 1 Hund'
                        : 'Gesamtpreis für ' + numberOfDogs + ' Hunde'}
                      {showHolidayPricing && (
                        <span className="max-lg:sr-only"> · inkl. Feiertagszuschlag</span>
                      )}
                    </p>
                  </div>
                  <Card className="paper-card overflow-hidden rounded-none border-y-0 border-border max-lg:order-2 max-lg:shadow-none lg:rounded-b-[2rem] lg:border-b">
                    <ServiceCard id="care-prices" title="Hundebetreuung" icon={Home}>
                      <CardContent className="space-y-3 p-0 lg:space-y-3.5">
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
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground lg:hidden">
                        {singleCareNote}
                      </p>
                    </ServiceCard>
                    <ServiceCard id="trial-prices" title="Kennenlernen" icon={Heart}>
                      <CardContent className="flex flex-col gap-3 p-0 lg:gap-3.5">
                        <PriceItem
                          title="Kennenlernen"
                          subtitle="60 Min. inkl. Gassirunde"
                          value={getTieredPrice(PRICING.meetAndGreet, numberOfDogs)}
                          perUnit="einmalig"
                        />
                        <p className="rounded-sm bg-grass px-3 py-2 text-xs leading-relaxed font-medium text-fern max-lg:order-last sm:text-sm">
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

                    <div className="flex items-start justify-between gap-3 border-t px-4 py-4 sm:px-8 lg:items-center lg:py-6">
                      <div>
                        <h3 className="flex items-center gap-2 font-bold">
                          <MapPin aria-hidden="true" className="size-5 text-accent" /> Fahrtkosten
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {SERVICE_AREAS.join(', ')}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end">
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
              <p className="mt-5 text-xs text-muted-foreground max-lg:text-center lg:text-right">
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
    <div
      role="region"
      aria-labelledby={`${id}-heading`}
      className="border-t px-4 py-4 first:border-t-0 sm:px-8 lg:py-5"
    >
      <CardHeader className="p-0 pb-3 lg:pb-4">
        <div className="flex items-center gap-3">
          <span className="text-accent">
            <Icon aria-hidden="true" className="size-5 text-accent" />
          </span>
          <h3
            id={`${id}-heading`}
            className="font-gluten text-2xl leading-none font-bold tracking-tight max-[360px]:text-[1.375rem]"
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
