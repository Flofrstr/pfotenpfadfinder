import { PageSection } from '@/components/page-section'
import { ResponsiveImage } from '@/components/responsive-image'
import type { StaticImageData } from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MUZZLE_PRICING, PRICING } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import wiese from '@/public/pfoten/wiese.webp'
import maulkorb from '@/public/pfoten/maulkorb.webp'

interface OfferProps {
  title: string
  href: string
  description: string
  action: string
  price: string
  photo: StaticImageData
  alt: string
  position?: string
}

function Offer({ title, href, description, action, price, photo, alt, position }: OfferProps) {
  const priceId = href.slice(1) + '-price'
  return (
    <article className="group min-w-0">
      <Link
        href={href}
        prefetch={false}
        aria-label={action}
        aria-describedby={priceId}
        className="flex h-full flex-col items-center rounded-sm text-center"
      >
        <div className="print w-[83%] max-w-[20rem] -rotate-2 p-2 group-even:rotate-2 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-active:translate-y-0 sm:w-[90%] sm:max-w-[clamp(17rem,40svh,25rem)] lg:p-2.5">
          <div className="relative aspect-4/3">
            <ResponsiveImage
              src={photo}
              alt={alt}
              fill
              placeholder="blur"
              sizes="auto, (min-width: 1100px) 380px, (min-width: 640px) 38vw, (min-width: 440px) 304px, 74vw"
              className={cn('object-cover', position)}
            />
          </div>
        </div>
        <h3 className="mt-6 font-gluten text-[clamp(1.65rem,7.1vw,2.1rem)] leading-tight font-bold tracking-tight sm:text-[min(3.55vw,2.4rem)]">
          {title}
        </h3>
        <p id={priceId} className="mt-2 text-sm font-bold text-fern sm:text-base">
          {price}
        </p>
        <p className="mt-3 max-w-[39ch] grow leading-relaxed font-medium text-balance text-foreground/85">
          {description}
        </p>
        <span className="text-link mt-3 text-fern group-hover:text-accent">
          {action}
          <ArrowRight
            aria-hidden="true"
            className="size-5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out motion-safe:group-hover:translate-x-1"
          />
        </span>
      </Link>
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
      <div className="mx-auto grid max-w-5xl gap-y-14 sm:grid-cols-2 sm:gap-x-[7%]">
        <Offer
          title="Hundebetreuung"
          href="/hundebetreuung"
          price={`Tag ab ${PRICING.dayCare.firstDog} € · Nacht ab ${PRICING.overnight.firstDog} €`}
          description="Ich betreue deinen Hund bei mir zu Hause, tagsüber oder auch über Nacht."
          action="Betreuung & Preisrechner"
          photo={wiese}
          alt="Vier Hunde nebeneinander auf einer Wiese."
        />
        <Offer
          title="Maulkorbberatung"
          href="/maulkorbberatung"
          price={`Beratung ab ${MUZZLE_PRICING.consultation} €`}
          description="Wir probieren verschiedene Modelle an oder ich passe euren Maulkorb an."
          action="Beratung & Preise"
          photo={maulkorb}
          alt="Ein schwarzer Hund mit Drahtmaulkorb neben einem hellbraunen Hund."
          position="object-[50%_17%]"
        />
      </div>
    </PageSection>
  )
}
