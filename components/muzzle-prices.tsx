import { Mail, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MUZZLE_PRICING, SITE_DATA } from '@/lib/site-data'

export function MuzzlePrices() {
  const { consultation, muzzleFrom, adjustments } = MUZZLE_PRICING
  const { contact } = SITE_DATA
  return (
    <section
      id="preise"
      aria-labelledby="muzzle-prices"
      className="-mt-px bg-grass pt-4 pb-14 md:pt-6 md:pb-22"
    >
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <h2 id="muzzle-prices" className="section-title">
            Preise
          </h2>
          <div className="mt-6 grid items-start gap-8 md:mt-8 md:grid-cols-2 md:gap-x-[7%]">
            <dl className="text-base font-semibold sm:text-lg">
              <div className="flex items-baseline justify-between gap-4 border-b border-foreground/20 py-4">
                <dt>Individuelle Beratung</dt>
                <dd className="font-gluten text-2xl font-bold whitespace-nowrap text-fern sm:text-3xl">
                  ab {consultation} €
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-foreground/20 py-4">
                <dt>Hochwertiger Maulkorb</dt>
                <dd className="font-gluten text-2xl font-bold whitespace-nowrap text-fern sm:text-3xl">
                  ab {muzzleFrom} €
                </dd>
              </div>
            </dl>
            <div className="paper-card relative mt-4 rounded-3xl bg-card px-6 pt-10 pb-7 sm:px-8 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0">
              <span
                aria-hidden="true"
                className="tape tape-check pointer-events-none -top-4 left-[33%] h-9 w-[34%] rotate-3"
              />
              <h3 className="font-gluten text-2xl font-bold sm:text-3xl">Anpassungen</h3>
              <dl className="mt-3 divide-y divide-foreground/15 font-medium">
                {adjustments.map(({ name, price }) => (
                  <div
                    key={name}
                    className="flex items-baseline justify-between gap-3 py-3 last:pb-0"
                  >
                    <dt>{name}</dt>
                    <dd className="shrink-0 font-bold tabular-nums">ab {price} €</dd>
                  </div>
                ))}
              </dl>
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
