import { Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import { PriceRow, PriceSheet } from '@/components/price-list'
import { Button } from '@/components/ui/button'
import { MUZZLE_PRICING, SITE_DATA } from '@/lib/site-data'

function MuzzleRates() {
  const { consultation, muzzleFrom } = MUZZLE_PRICING
  return (
    <dl>
      <PriceRow title="Individuelle Beratung">ab {consultation} €</PriceRow>
      <PriceRow title="Hochwertiger Maulkorb">ab {muzzleFrom} €</PriceRow>
    </dl>
  )
}

function Adjustments() {
  return (
    <div>
      <h3 className="mb-1 text-lg font-bold sm:text-xl">Anpassungen</h3>
      <dl>
        {MUZZLE_PRICING.adjustments.map(({ name, price }) => (
          <PriceRow key={name} title={name}>
            ab {price} €
          </PriceRow>
        ))}
      </dl>
    </div>
  )
}

export function MuzzlePriceSheet() {
  return (
    <PriceSheet id="preise-maulkorb" title="Maulkorbberatung" href="/maulkorbberatung">
      <p className="mb-2 text-sm leading-relaxed sm:text-base">
        Wir probieren verschiedene Modelle an oder schauen gemeinsam, wie sich euer bisheriger
        Maulkorb anpassen lässt.
      </p>
      <MuzzleRates />
      <div className="mt-6">
        <Adjustments />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        Für die Anprobe brauche ich vier Maße und drei Fotos deines Hundes.
      </p>
      <Link
        prefetch={false}
        className="text-link mt-1 self-start text-sm text-fern"
        href="/maulkorbberatung#messanleitung"
      >
        Zur Messanleitung
      </Link>
    </PriceSheet>
  )
}

export function MuzzlePrices() {
  const { contact } = SITE_DATA
  return (
    <section id="preise" aria-labelledby="muzzle-prices" className="bg-grass py-14 md:py-20">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <h2 id="muzzle-prices" className="section-title">
            Preise
          </h2>
          <div className="mt-6 grid items-start gap-8 md:mt-8 md:grid-cols-2 md:gap-x-[7%]">
            <MuzzleRates />
            <div className="rounded-2xl bg-card p-5 sm:p-8 md:col-start-2 md:row-span-2 md:row-start-1">
              <Adjustments />
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:col-start-1 md:row-start-2">
              <Button asChild variant="sunshine" size="lg">
                <a href="#kontakt">
                  <Mail aria-hidden="true" />
                  Termin anfragen
                </a>
              </Button>
              <a className="text-link" href={'tel:' + contact.phone}>
                <Phone className="size-4" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
