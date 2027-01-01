import { PageSection } from '@/components/page-section'
import { TrailBadge } from '@/components/trail-badge'
import { Mail, Phone, MessagesSquare } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MUZZLE_PRICING, SITE_DATA } from '@/lib/site-data'

export function MuzzlePrices() {
  const { consultation, muzzleFrom, adjustments } = MUZZLE_PRICING
  const { contact } = SITE_DATA
  return (
    <PageSection
      id="preise"
      headingId="muzzle-prices"
      tone="sage"
      title={<span>Preise</span>}
      intro="Zur Beratung und Anprobe treffen wir uns in Gevelsberg."
    >
      <div className="grid items-start gap-(--block-gap) @2xl/section:grid-cols-2 @2xl/section:gap-x-[7%]">
        <dl className="text-base font-semibold sm:text-lg">
          <div className="flex items-center justify-between gap-4 border-b border-foreground/20 py-4">
            <dt className="flex items-center gap-3">
              <span className="trail-marker size-10 bg-sunshine max-[370px]:hidden">
                <MessagesSquare aria-hidden="true" className="size-5" />
              </span>
              Individuelle Beratung
            </dt>
            <dd className="subheading whitespace-nowrap text-fern">ab {consultation} €</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-foreground/20 py-4">
            <dt className="flex items-center gap-3">
              <span className="trail-marker size-10 bg-sage max-[370px]:hidden">
                {/* Keep the backpack motif inside the price marker's own stitching. */}
                <TrailBadge
                  type="muzzle"
                  className="static size-full border-0 drop-shadow-none [--patch-olive:var(--sage)] [clip-path:circle(36%)]"
                />
              </span>
              Maulkorb
            </dt>
            <dd className="subheading whitespace-nowrap text-fern">ab {muzzleFrom} €</dd>
          </div>
        </dl>
        <div className="paper-card relative mt-4 rounded-xl bg-card px-6 pt-10 pb-7 sm:px-8 @2xl/section:col-start-2 @2xl/section:row-span-2 @2xl/section:row-start-1 @2xl/section:mt-0">
          <span
            aria-hidden="true"
            className="tape tape-check pointer-events-none -top-4 left-[33%] h-9 w-[34%] rotate-3"
          />
          <h3 className="subheading">Anpassungen</h3>
          <dl className="mt-3 divide-y divide-foreground/15 font-medium">
            {adjustments.map(({ name, price }) => (
              <div key={name} className="flex items-baseline justify-between gap-3 py-3 last:pb-0">
                <dt>{name}</dt>
                <dd className="shrink-0 font-bold tabular-nums">ab {price} €</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 @2xl/section:col-start-1 @2xl/section:row-start-2">
          <Button asChild size="lg">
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
    </PageSection>
  )
}
