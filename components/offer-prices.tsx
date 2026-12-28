import { MUZZLE_PRICING, PRICING } from '@/lib/site-data'
import { OfferCalculator } from '@/components/offer-calculator'

interface PriceListProps {
  title: string
  rows: [string, string][]
}

function PriceList({ title, rows }: PriceListProps) {
  return (
    <div>
      <h3 className="font-gluten text-2xl font-bold text-fern sm:text-3xl">{title}</h3>
      <dl className="mt-3 divide-y divide-foreground/15 text-sm font-medium sm:text-base">
        {rows.map(([label, price]) => (
          <div className="flex items-baseline justify-between gap-3 py-3" key={label}>
            <dt>{label}</dt>
            <dd className="font-bold whitespace-nowrap tabular-nums">{price} €</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function OfferPrices() {
  const { consultation, muzzleFrom, adjustments } = MUZZLE_PRICING
  return (
    <OfferCalculator>
      <div className="grid gap-(--block-gap) pt-4 pb-6 md:grid-cols-2 md:gap-x-[7%]">
        <div>
          <PriceList
            title="Hundebetreuung"
            rows={[
              ['Tagesbetreuung (bis zu 12 Stunden)', 'ab ' + PRICING.dayCare.firstDog],
              ['Urlaubsbetreuung pro Nacht', 'ab ' + PRICING.overnight.firstDog],
              ['„Nie allein“ pro Tag oder Nacht', '+' + PRICING.neverAlonePerBillingUnit],
              ['Kennenlernen mit Gassirunde', String(PRICING.meetAndGreet.firstDog)],
              ['Probetag', String(PRICING.trialDay.firstDog)],
              ['Probeübernachtung', String(PRICING.trialOvernight.firstDog)],
            ]}
          />
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Die Preise gelten für einen Hund. An Feiertagen in NRW kommen für die Betreuung{' '}
            {Math.round((PRICING.holidayMultiplier - 1) * 100)} % dazu.
          </p>
        </div>
        <PriceList
          title="Maulkorbberatung"
          rows={[
            ['Individuelle Beratung', 'ab ' + consultation],
            ['Maulkorb', 'ab ' + muzzleFrom],
            ...adjustments.map(({ name, price }): [string, string] => [name, 'ab ' + price]),
          ]}
        />
      </div>
      <p className="text-center text-xs text-muted-foreground">
        Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.
      </p>
    </OfferCalculator>
  )
}
