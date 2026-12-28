import { ArrowDown, MapPin } from 'lucide-react'
import { CollageFilm } from '@/components/film-hero'
import { DepthPortrait } from '@/components/depth-portrait'
import { Daisy, DogDivider } from '@/components/trail-art'

export function HeroSection() {
  return (
    <section id="hero" aria-labelledby="hero-heading">
      <DepthPortrait />
      <div className="container pt-10 text-center md:pt-14">
        <p className="mb-5 -rotate-3 font-note text-[clamp(1.38rem,5.9vw,2.2rem)] leading-tight font-bold text-berry md:mb-8 md:text-[min(2.49vw,2.25rem)]">
          Glückliche Pfoten, sorglose Stunden
        </p>
        <h1
          id="hero-heading"
          className="section-title mx-auto max-w-[16em] text-balance max-sm:text-[clamp(1.9rem,8vw,3rem)]"
        >
          Mit{' '}
          <span className="relative inline-block text-berry">
            Herz
            <svg
              viewBox="0 0 170 18"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute -bottom-[.05em] left-0 h-[.21em] w-full fill-blush"
            >
              <path d="M1 12Q58-3 167 9Q173 14 164 14Q67 7 5 17Z" />
            </svg>
          </span>{' '}
          und <span className="text-fern">Pfote</span> an der Seite deines Lieblings
        </h1>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[.8rem] font-semibold text-balance sm:text-base md:mt-6 md:text-[min(1.3vw,1.1rem)]">
          <MapPin className="size-[1.32em] shrink-0 text-accent" aria-hidden="true" />
          Professionelle Hundebetreuung und Maulkorbberatung in Gevelsberg
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[.77rem] max-[365px]:gap-x-3 max-[365px]:text-[.7rem] sm:gap-x-6 sm:text-sm md:mt-8 lg:gap-x-8 lg:text-[.95rem]">
          <CollageFilm />
          <div className="flex items-center justify-center gap-6">
            <a href="#angebot" className="text-link">
              Zum Angebot <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#kontakt"
              className="inline-flex min-h-11 items-center font-medium text-muted-foreground hover:underline"
            >
              Jetzt Kontakt aufnehmen
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none relative bg-[linear-gradient(to_top,var(--grass)_0_13px,transparent_13px)] pb-3">
        <DogDivider className="mt-2 md:mt-2" />
        <Daisy className="absolute bottom-1 left-[15%] w-[clamp(2rem,4vw,4.5rem)] rotate-12" />
      </div>
    </section>
  )
}
