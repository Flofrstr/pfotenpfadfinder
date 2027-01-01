'use client'

import { ArrowLeft, ArrowRight, Calculator, Heart, Home, type LucideIcon } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useRef, useState, type ReactNode } from 'react'
import { PageSection } from '@/components/page-section'
import { DogCount } from '@/components/dog-count'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { AccessibleAnimatedNumber } from '@/components/ui/accessible-animated-number'
import { getTieredPrice } from '@/lib/pricing'
import { PRICING } from '@/lib/site-data'
import { cn } from '@/lib/utils'

const singleCareNote = 'Für die Einzelbetreuung eines Hundes gilt der Preis für zwei Hunde.'

const loadPriceCalculator = () =>
  import('@/components/price-calculator').then(module => module.PriceCalculatorContent)
const PriceCalculatorContent = dynamic(loadPriceCalculator, {
  loading: () => (
    <p role="status" className="min-h-[65svh] py-12 text-center text-foreground/70">
      Preisrechner wird geladen …
    </p>
  ),
})

export function ServicesSection() {
  const [view, setView] = useState<'overview' | 'calculator' | 'comparison'>('overview')
  const showCalculator = view === 'calculator'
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
    setView(calculator ? 'calculator' : 'comparison')
  }
  const openCalculator = () => changeView(true)

  return (
    <PageSection
      id="preise"
      headingId="price-section-heading"
      headingRef={focusHeading}
      title={
        showCalculator ? (
          <span>Preisrechner</span>
        ) : (
          <>
            Preise &amp; <span>Services</span>
          </>
        )
      }
      intro={
        showCalculator
          ? 'Wähle den Zeitraum für die Betreuung. Feiertagszuschläge werden automatisch berücksichtigt.'
          : 'Wie viele Hunde möchtest du mir anvertrauen?'
      }
    >
      <div className="mx-auto max-w-xl @4xl/section:max-w-6xl">
        {view !== 'overview' && (
          <div hidden={!showCalculator}>
            <button
              type="button"
              onClick={() => changeView(false)}
              className="mb-5 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring dark:text-service-accent"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Zur Preisübersicht
            </button>
            <div id="price-calculator-panel">
              <PriceCalculatorContent
                numberOfDogs={numberOfDogs}
                onNumberOfDogsChange={setNumberOfDogs}
              />
            </div>
          </div>
        )}
        {!showCalculator && (
          <>
            {/* On phones the two columns form a single price sheet with sticky controls. */}
            <div className="flex flex-col @4xl/section:grid @4xl/section:grid-cols-[.8fr_1.2fr] @4xl/section:items-start @4xl/section:gap-[6%]">
              <div className="contents @4xl/section:sticky @4xl/section:top-32 @4xl/section:block">
                <div className="sticky top-(--header-height) z-20 bg-card px-4 pt-3 sm:px-8 @max-4xl/section:order-1 @max-4xl/section:border-x @max-4xl/section:border-b @4xl/section:static @4xl/section:bg-transparent @4xl/section:p-0 @max-4xl/section:short-landscape:flex @max-4xl/section:short-landscape:items-center @max-4xl/section:short-landscape:gap-4 @max-4xl/section:short-landscape:px-3 @max-4xl/section:short-landscape:py-2">
                  <fieldset className="min-w-0 @max-4xl/section:short-landscape:flex-1">
                    <legend className="mb-2 text-[.8rem] font-bold @4xl/section:mb-3 @4xl/section:text-sm @max-4xl/section:short-landscape:sr-only">
                      Hunde aus einem Haushalt
                    </legend>
                    <DogCount
                      value={numberOfDogs}
                      onChange={setNumberOfDogs}
                      className="@4xl/section:max-w-sm"
                    />
                  </fieldset>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showHolidayPricing}
                    aria-label="Feiertagspreise anzeigen"
                    aria-describedby="holiday-pricing-note"
                    onClick={() => setShowHolidayPricing(current => !current)}
                    className="mt-1 flex min-h-11 items-center gap-3 text-sm font-semibold max-sm:text-[.8rem] @max-4xl/section:w-full @max-4xl/section:flex-row-reverse @max-4xl/section:justify-between @4xl/section:mt-3 @max-4xl/section:short-landscape:mt-0 @max-4xl/section:short-landscape:w-auto @max-4xl/section:short-landscape:gap-2 @max-4xl/section:short-landscape:text-xs"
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
                <span
                  id="holiday-pricing-note"
                  className="text-sm text-muted-foreground @max-4xl/section:sr-only @4xl/section:mb-5 @4xl/section:block"
                >
                  Für die Betreuung an Feiertagen in NRW
                  <span className="sr-only"> gilt ein Zuschlag von {holidaySurcharge} %.</span>
                </span>
                <p className="hidden text-sm leading-relaxed text-muted-foreground @4xl/section:block">
                  {singleCareNote}
                </p>
                <div className="@max-4xl/section:order-3 @max-4xl/section:rounded-b-3xl @max-4xl/section:border @max-4xl/section:bg-secondary @max-4xl/section:px-4 @max-4xl/section:py-5 @max-4xl/section:text-center @4xl/section:mt-6 @4xl/section:border-t @4xl/section:border-foreground/20 @4xl/section:pt-6">
                  <h3 className="font-bold text-balance @max-4xl/section:mb-3">
                    Was kostet der Aufenthalt?
                  </h3>
                  <p className="mt-2 mb-4 hidden text-sm leading-relaxed text-muted-foreground @4xl/section:block">
                    Der Rechner berücksichtigt Übernachtungen, Feiertage und die Abholzeit.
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
              <div className="contents @4xl/section:block">
                <div className="rounded-t-2xl bg-meadow px-4 py-3 text-paper sm:px-8 @4xl/section:mt-0 @4xl/section:py-4">
                  <p aria-live="polite" aria-atomic="true" className="text-sm font-bold">
                    {numberOfDogs === 1
                      ? 'Preis für 1 Hund'
                      : 'Gesamtpreis für ' + numberOfDogs + ' Hunde'}
                    {showHolidayPricing && (
                      <span className="@max-4xl/section:sr-only"> · inkl. Feiertagszuschlag</span>
                    )}
                  </p>
                </div>
                <Card className="paper-card overflow-hidden rounded-none border-y-0 border-border @max-4xl/section:order-2 @max-4xl/section:shadow-none @4xl/section:rounded-b-3xl @4xl/section:border-b">
                  <ServiceCard id="care-prices" title="Hundebetreuung" icon={Home}>
                    <CardContent className="space-y-4 p-0 @4xl/section:space-y-5">
                      <PriceItem
                        title="Tagesbetreuung"
                        subtitle="Bis zu 12 Stunden"
                        value={getTieredPrice(PRICING.dayCare, numberOfDogs) * holidayMultiplier}
                      />
                      <PriceItem
                        title="Urlaubsbetreuung"
                        subtitle="Mit Übernachtung"
                        perUnit="pro Nacht"
                        value={getTieredPrice(PRICING.overnight, numberOfDogs) * holidayMultiplier}
                      />
                    </CardContent>
                    <CardFooter className="mt-4 justify-between gap-3 p-0">
                      <span className="text-sm font-medium">
                        „Nie allein“-Pauschale
                        <span className="mt-1 block text-xs text-muted-foreground">
                          Optional, pro Tag oder Nacht
                        </span>
                      </span>
                      <span className="text-lg font-bold whitespace-nowrap text-accent">
                        +{PRICING.neverAlonePerBillingUnit} €
                      </span>
                    </CardFooter>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground @4xl/section:hidden">
                      {singleCareNote}
                    </p>
                  </ServiceCard>
                  <ServiceCard id="trial-prices" title="Onboarding" icon={Heart}>
                    <CardContent className="flex flex-col gap-4 p-0 @4xl/section:gap-5">
                      <PriceItem
                        title="Kennenlernen"
                        subtitle="60 Minuten mit Gassirunde"
                        value={getTieredPrice(PRICING.meetAndGreet, numberOfDogs)}
                        perUnit="einmalig"
                      />
                      <PriceItem
                        title="Probetag"
                        subtitle="Bis zu 12 Stunden"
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
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      Vor der ersten Tagesbetreuung lernen wir uns bei einer Gassirunde kennen und
                      vereinbaren einen Probetag. Für die Urlaubsbetreuung kommt eine
                      Probeübernachtung dazu. Jeder Termin wird einmalig berechnet.
                    </p>
                  </ServiceCard>
                </Card>
              </div>
            </div>
            <p className="mt-5 text-xs text-muted-foreground @max-4xl/section:text-center @4xl/section:text-right">
              Gemäß §19 UStG wird keine Umsatzsteuer berechnet.
            </p>
          </>
        )}
      </div>
    </PageSection>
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
          <span
            className={cn('trail-marker size-9', id === 'care-prices' ? 'bg-sage' : 'bg-petal')}
          >
            <Icon aria-hidden="true" className="size-[1.1rem]" />
          </span>
          <h3 id={`${id}-heading`} className="subheading">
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

function PriceItem({ title, subtitle, value, perUnit = 'pro Tag' }: PriceItemProps) {
  return (
    <div className="flex items-start justify-between gap-1">
      <div className="flex-1 space-y-1">
        <p className="text-sm leading-tight font-semibold sm:text-base">{title}</p>
        <p className="text-xs leading-tight text-muted-foreground">{subtitle}</p>
      </div>
      <div className="flex min-w-[75px] shrink-0 flex-col items-end">
        <span className="inline-flex items-baseline gap-1 whitespace-nowrap">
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
