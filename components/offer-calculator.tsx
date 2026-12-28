'use client'

import dynamic from 'next/dynamic'
import { ChevronDown } from 'lucide-react'
import { type ReactNode, useState } from 'react'

const PriceCalculator = dynamic(
  () => import('@/components/price-calculator').then(module => module.PriceCalculatorContent),
  {
    loading: () => (
      <p role="status" className="py-6 text-center">
        Preisrechner wird geladen …
      </p>
    ),
  },
)

interface OfferCalculatorProps {
  children: ReactNode
}

export function OfferCalculator({ children }: OfferCalculatorProps) {
  const [dogs, setDogs] = useState(1)
  // Mount on first expansion so the calendar loads on demand and keeps the selected dates.
  const [loaded, setLoaded] = useState(false)
  return (
    <details
      onToggle={event => {
        if (event.currentTarget.open) setLoaded(true)
      }}
      id="preisvergleich"
      className="group/prices mx-auto mt-(--block-gap) max-w-5xl border-y border-foreground/20"
    >
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-center gap-3 py-4 text-center font-semibold text-fern hover:underline [&::-webkit-details-marker]:hidden">
        Preise &amp; Preisrechner
        <ChevronDown
          aria-hidden="true"
          className="size-5 group-open/prices:rotate-180 motion-safe:transition-transform"
        />
      </summary>
      {children}
      <div className="mt-8 border-t border-foreground/15 py-8">
        <h3 className="text-center font-gluten text-2xl font-bold text-fern sm:text-3xl">
          Gesamtpreis berechnen
        </h3>
        <p className="mx-auto mt-2 mb-7 max-w-[54ch] text-center leading-relaxed text-balance">
          Wähle den Zeitraum für die Betreuung. Feiertagszuschläge werden automatisch
          berücksichtigt.
        </p>
        {loaded && <PriceCalculator numberOfDogs={dogs} onNumberOfDogsChange={setDogs} />}
      </div>
    </details>
  )
}
