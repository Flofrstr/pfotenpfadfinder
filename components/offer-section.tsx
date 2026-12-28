import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { DogPack } from '@/components/dog-pack'
import { MuzzleDog } from '@/components/muzzle-dog'
import { Daisy } from '@/components/trail-art'

interface OfferProps {
  title: string
  href: string
  description: string
  action: string
  children: ReactNode
}

function Offer({ title, href, description, action, children }: OfferProps) {
  return (
    <article className="relative isolate flex min-w-0 flex-col items-center text-center">
      <div className="relative flex h-[clamp(6rem,14svh,7.5rem)] w-full items-center justify-center sm:h-[clamp(7.5rem,16vw,13rem)]">
        {children}
      </div>
      <h3 className="mt-4 font-gluten text-[clamp(1.5rem,7.25vw,2.4rem)] leading-tight font-bold tracking-tight sm:mt-6 sm:text-[min(4.05vw,3rem)]">
        {title}
      </h3>
      <p className="mt-1 mb-1 max-w-[35ch] grow text-[.94rem] leading-relaxed font-medium text-balance text-foreground/85 md:text-base lg:text-lg">
        {description}
      </p>
      <Link
        href={href}
        prefetch={false}
        className="text-link group text-fern after:absolute after:inset-0"
      >
        {action}
        <ArrowRight
          aria-hidden="true"
          className="size-5 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out motion-safe:group-hover:translate-x-1"
        />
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
      <div className="container pt-6 pb-7 sm:py-10 lg:py-14">
        <h2 className="section-title text-center" id="offer-title">
          <span className="pen-mark">Angebot</span>
        </h2>
        <div className="mx-auto mt-7 grid max-w-6xl gap-y-5 sm:mt-12 sm:grid-cols-2 sm:gap-x-[5%] lg:mt-14">
          <Offer
            title="Hundebetreuung"
            href="/hundebetreuung"
            description="Ich betreue deinen Hund bei mir zu Hause, tagsüber oder auch über Nacht."
            action="Betreuung & Preise"
          >
            <div className="absolute h-[88%] w-[min(66%,18rem)] -rotate-6 rounded-[50%_45%_48%_36%] bg-grass" />
            <DogPack className="dog-pack pointer-events-none relative z-10 h-full max-w-full text-ink" />
          </Offer>
          <Offer
            title="Maulkorbberatung"
            href="/maulkorbberatung"
            description="Wir suchen gemeinsam einen Maulkorb aus oder ich passe euren eigenen an."
            action="Zur Maulkorbberatung"
          >
            <div className="relative aspect-[1.4] h-full">
              <div className="absolute inset-x-[11%] inset-y-[5%] rotate-6 rounded-[40%_60%_47%_52%] bg-petal/75" />
              <MuzzleDog className="absolute -top-[5%] -left-[5%] w-[110%]" />
              <Daisy className="absolute bottom-[10%] left-[3%] w-[18%] -rotate-12" />
            </div>
          </Offer>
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
