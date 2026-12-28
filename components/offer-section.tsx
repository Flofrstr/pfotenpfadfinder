import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { PRICING, MUZZLE_PRICING } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import wiese from '@/public/pfoten/wiese.webp'
import maulkorb from '@/public/pfoten/maulkorb.webp'

interface OfferProps {
  title: string
  href: string
  description: string
  action: string
  price: ReactNode
  photo: StaticImageData
  alt: string
  position?: string
}

function Offer({ title, href, description, action, price, photo, alt, position }: OfferProps) {
  return (
    <article className="group @container min-w-0">
      <Link
        href={href}
        prefetch={false}
        aria-label={action}
        className="flex h-full flex-col items-start rounded-xl"
      >
        <div className="relative aspect-[1.39] w-full overflow-hidden rounded-xl">
          <Image
            src={photo}
            alt={alt}
            fill
            placeholder="blur"
            sizes="auto, (min-width: 1160px) 476px, (min-width: 640px) 42vw, 89vw"
            className={cn(
              'object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.025]',
              position,
            )}
          />
        </div>
        <h3 className="mt-5 text-[clamp(1.35rem,2.1vw,1.65rem)] leading-tight font-bold tracking-tight">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed font-medium text-balance text-fern">{price}</p>
        <p className="mt-3 grow leading-relaxed font-medium text-pretty">{description}</p>
        <span className="mt-3 inline-flex min-h-11 items-center gap-2 font-bold text-fern underline-offset-4 group-hover:underline">
          {action}{' '}
          <ArrowRight
            aria-hidden="true"
            className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
          />
        </span>
      </Link>
    </article>
  )
}

export function OfferSection() {
  return (
    <section
      id="angebot"
      aria-labelledby="offer-title"
      className="bg-grass pt-8 pb-12 md:pt-9 md:pb-20 lg:[@media(min-height:850px)]:pt-12"
    >
      <div className="container">
        <h2 className="section-title text-center" id="offer-title">
          Meine Angebote
        </h2>
        <div className="mx-auto mt-8 grid max-w-[62rem] gap-y-10 sm:grid-cols-2 sm:gap-x-[4%] md:mt-9 lg:[@media(max-height:780px)]:max-w-[clamp(46rem,117svh,62rem)] lg:[@media(min-height:850px)]:mt-12">
          <Offer
            title="Hundebetreuung"
            price={
              <>
                <span className="block @sm:inline-block">
                  Tagesbetreuung <strong>ab {PRICING.dayCare.firstDog} €</strong>
                </span>{' '}
                <span className="block @sm:inline-block">
                  <span aria-hidden="true" className="hidden @sm:inline">
                    ·{' '}
                  </span>
                  Urlaubsbetreuung <strong>ab {PRICING.overnight.firstDog} €</strong>
                </span>
              </>
            }
            href="/hundebetreuung"
            description="Dein Hund verbringt den Tag bei mir oder bleibt über Nacht. Spaziergänge, Spielzeit und Ruhepausen passe ich individuell an seine Bedürfnisse an."
            action="Betreuung & Preisrechner"
            photo={wiese}
            alt="Vier Hunde nebeneinander auf einer Wiese."
          />
          <Offer
            title="Maulkorbberatung"
            price={
              <>
                In Gevelsberg · <strong>ab {MUZZLE_PRICING.consultation} €</strong>
              </>
            }
            href="/maulkorbberatung"
            description="Wir messen die Schnauze deines Hundes aus und probieren verschiedene Modelle an. Gemeinsam prüfen wir, ob der Korb gut sitzt und Platz zum Hecheln lässt."
            action="Beratung & Preise"
            photo={maulkorb}
            alt="Ein schwarzer Hund mit Drahtmaulkorb neben einem hellbraunen Hund."
            position="object-[50%_17%]"
          />
        </div>
      </div>
    </section>
  )
}
