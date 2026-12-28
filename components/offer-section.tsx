import Image, { type StaticImageData } from 'next/image'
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
        <div className="print w-[clamp(10.5rem,50svh-13rem,19rem)] max-w-[80%] -rotate-2 p-1.5 group-even:rotate-2 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-active:translate-y-0 sm:w-full sm:max-w-[88%] sm:p-2 lg:max-w-[clamp(20rem,45svh,26rem)] lg:p-2.5">
          <div className="relative aspect-4/3">
            <Image
              src={photo}
              alt={alt}
              fill
              placeholder="blur"
              sizes="auto, (min-width: 1024px) 396px, (min-width: 640px) 37vw, (min-width: 420px) 292px, 70vw"
              className={cn('object-cover', position)}
            />
          </div>
        </div>
        <h3 className="mt-3 font-gluten text-[clamp(1.5rem,7.25vw,2.4rem)] leading-tight font-bold tracking-tight sm:mt-6 sm:text-[min(4.05vw,3rem)]">
          {title}
        </h3>
        <p id={priceId} className="mt-1 text-sm font-bold text-fern sm:text-base">
          {price}
        </p>
        <p className="mt-1 mb-1 max-w-[39ch] grow text-sm leading-snug font-medium text-balance text-foreground/85 sm:mt-2 sm:text-[.94rem] sm:leading-normal md:text-base lg:text-lg">
          {description}
        </p>
        <span className="text-link text-fern group-hover:text-accent max-sm:min-h-8 max-sm:text-sm">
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
    <section id="angebot" aria-labelledby="offer-title" className="relative -mt-px bg-background">
      <svg
        viewBox="0 0 1200 52"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="-mt-px h-6 w-full fill-grass md:h-12 [.panorama-hero+section_&]:hidden"
      >
        <path d="M0 -3H1200V20C1032 80 941 -11 713 20S347 1 173 32Q53 48 0 22Z" />
      </svg>
      <div className="container pt-4 pb-7 sm:py-8 lg:pb-14">
        <h2 className="section-title text-center max-sm:text-[min(9.1vw,2.4rem)]" id="offer-title">
          Meine <span className="pen-mark">Angebote</span>
        </h2>
        <div className="mx-auto mt-6 grid max-w-6xl gap-y-4 sm:mt-10 sm:grid-cols-2 sm:gap-x-[5%]">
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
      </div>
      <svg
        viewBox="0 0 1200 52"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="h-6 w-full fill-grass md:h-12"
      >
        <path d="M0 22C211 85 277 -31 565 23S1011 -8 1200 23V56H0Z" />
      </svg>
    </section>
  )
}
