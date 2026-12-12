import Image from 'next/image'
import Link from 'next/link'

import { HeroViewportController } from '@/components/hero-viewport'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex w-full items-center justify-center overflow-hidden"
      style={{ height: '100svh' }}
    >
      <HeroViewportController targetId="hero" />
      <div className="absolute inset-0 z-0">
        <Image
          src="/pfotenpfadfinder.jpg"
          alt="Frau mit Brille kniet auf Waldweg zwischen zwei Hunden"
          fill
          className="object-cover object-[center_30%]"
          // Account for the 4:3 photo being enlarged to cover a portrait viewport.
          sizes="(max-aspect-ratio: 4/3) 133.34lvh, 100vw"
          quality={90}
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-background/60 dark:bg-background/45" />
      </div>

      <div className="relative z-10 container px-6 py-16 md:px-6 md:py-24 lg:py-32">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <div className="inline-block">
            <span className="inline-block rounded-full bg-accent px-4 py-2 text-xs font-semibold tracking-wider text-accent-foreground uppercase shadow-lg sm:text-sm">
              Glückliche Pfoten, sorglose Stunden
            </span>
          </div>
          <p className="font-gluten text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            Mit Herz und Pfote an der Seite deines Lieblings
          </p>
          <h1
            id="hero-heading"
            className="mx-auto max-w-2xl font-sans text-base text-foreground sm:text-lg md:text-xl"
          >
            Professionelle Hundebetreuung und Gassi-Service in Gevelsberg
          </h1>
          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
            >
              <Link href="#kontakt">Jetzt Kontakt aufnehmen</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <Link href="#preise">Unsere Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
