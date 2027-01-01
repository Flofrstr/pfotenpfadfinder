import { CareAvailability } from '@/components/care-availability'
import { TrailBadge } from '@/components/trail-badge'
import { OfferPrices } from '@/components/offer-prices'
import { PageSection } from '@/components/page-section'
import { ResponsiveImage } from '@/components/responsive-image'
import type { ReactNode } from 'react'
import type { StaticImageData } from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MUZZLE_PRICING, PRICING } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import wiese from '@/public/pfoten/wiese.webp'
import maulkorb from '@/public/pfoten/maulkorb-beratung.webp'

interface OfferProps {
  badge: 'care' | 'muzzle'
  title: string
  href: string
  description: string
  price: ReactNode
  photo: StaticImageData
  alt: string
}

function Offer({ badge, title, href, description, price, photo, alt }: OfferProps) {
  const priceId = href.slice(1) + '-price'
  return (
    <article className="group relative grid min-w-0 @min-[35.5rem]/section:row-span-2 @min-[35.5rem]/section:grid-rows-subgrid">
      <div className="flex min-w-0 flex-col items-start">
        <div className="print relative aspect-[1.4] w-full rounded-xl p-[1.2%]">
          <div className="relative size-full overflow-hidden rounded-sm">
            <ResponsiveImage
              src={photo}
              alt={alt}
              fill
              placeholder="blur"
              sizes="auto, (min-width: 1600px) 580px, (min-width: 1152px) 512px, (min-width: 640px) 44vw, (min-width: 560px) 512px, 90vw"
              className={cn(
                'object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.025]',
                badge === 'muzzle' && 'object-[50%_90%]',
              )}
            />
          </div>
          <TrailBadge
            type={badge}
            className="-top-3 -right-2 w-[clamp(4rem,17%,5.5rem)] sm:-right-3 lg:-top-5"
          />
        </div>
        <h3 className="subheading mt-6 sm:max-md:text-[3vw]">{title}</h3>
        <p
          id={priceId}
          className="mt-2 text-sm leading-relaxed font-medium text-fern sm:max-[70rem]:min-h-[3.25em]"
        >
          {price}
        </p>
        <p className="mt-3 grow leading-relaxed font-medium text-pretty text-foreground/85">
          {description}
        </p>
        <Link
          href={href}
          prefetch={false}
          aria-describedby={badge === 'care' ? priceId + ' care-availability' : priceId}
          className="text-link mt-3 text-fern group-hover:text-accent after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4"
        >
          {href === '/hundebetreuung' ? 'Betreuung & Preise' : 'Zur Maulkorbberatung'}
          <ArrowRight
            aria-hidden="true"
            className="size-5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </div>
      {badge === 'care' && <CareAvailability id="care-availability" className="mt-3" />}
    </article>
  )
}

export function OfferSection() {
  return (
    <PageSection
      id="angebot"
      headingId="offer-title"
      title={
        <>
          Meine <span>Angebote</span>
        </>
      }
    >
      <div className="mx-auto grid max-w-lg @max-[35.5rem]/section:gap-y-12 @min-[35.5rem]/section:max-w-(--pair-width) @min-[35.5rem]/section:grid-cols-2 @min-[35.5rem]/section:gap-x-[5%]">
        <Offer
          badge="care"
          title="Hundebetreuung"
          href="/hundebetreuung"
          price={
            <>
              <span className="whitespace-nowrap">
                Tagesbetreuung <strong>ab {PRICING.dayCare.firstDog} €</strong>
              </span>
              <span className="hidden min-[70rem]:inline"> · </span>{' '}
              <span className="block whitespace-nowrap min-[70rem]:inline">
                Urlaubsbetreuung <strong>ab {PRICING.overnight.firstDog} €</strong>
              </span>
            </>
          }
          description="Dein Hund verbringt den Tag bei mir oder bleibt während deines Urlaubs über Nacht. Ich passe Spaziergänge und Ruhepausen an seine Bedürfnisse an."
          photo={wiese}
          alt="Vier Hunde liegen nebeneinander auf einer Wiese und schauen nach oben."
        />
        <Offer
          badge="muzzle"
          title="Maulkorbberatung"
          href="/maulkorbberatung"
          price={
            <>
              Individuelle Beratung <strong>ab {MUZZLE_PRICING.consultation} €</strong>
            </>
          }
          description="Gemeinsam finden wir einen Maulkorb, der zu deinem Hund passt und angenehm sitzt. Anschließend gestalten wir ihn ganz nach eurem Geschmack. So entsteht ein Maulkorb, der nicht nur seinen Zweck erfüllt, sondern auch richtig schön aussieht!"
          photo={maulkorb}
          alt="Drahtmaulkorb mit leuchtend roten Riemen und olivgrünem, gepolstertem Nasensteg."
        />
      </div>
      <OfferPrices />
    </PageSection>
  )
}
