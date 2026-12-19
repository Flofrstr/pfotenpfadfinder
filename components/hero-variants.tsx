import Image from 'next/image'
import { ArrowDown, MapPin, PawPrint } from 'lucide-react'
import { DepthPortrait } from '@/components/depth-portrait'
import { ScoutSticker } from '@/components/dog-collage'
import { Picnic } from '@/components/picnic'
import { PanoramaArt } from '@/components/panorama-art'
import { CollageFilm } from '@/components/film-hero'
import { Daisy, HeartSketch, DogDivider } from '@/components/trail-art'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Composition = 'portrait' | 'panorama' | 'album'

function HeroCopy({ composition }: { composition: Composition }) {
  const full = composition === 'panorama'
  const album = composition === 'album'
  return (
    <div
      className={cn(
        'relative z-10 flex min-w-0 flex-col',
        full ? 'panorama-copy' : 'max-md:text-center',
      )}
    >
      <p
        className={cn(
          'flex items-center gap-1.5 text-[.8rem] leading-snug font-semibold text-balance sm:gap-2 sm:text-base md:text-[clamp(.78rem,1.36vw,1.08rem)]',
          !full && 'max-md:justify-center',
          album && 'order-1 mt-5',
        )}
      >
        {!full && (
          <MapPin
            className="size-[1.3em] shrink-0 text-accent max-[365px]:hidden"
            aria-hidden="true"
          />
        )}
        Professionelle Hundebetreuung in Gevelsberg
      </p>
      <h1
        id="hero-heading"
        className={cn(
          'mt-5 font-gluten font-extrabold tracking-[-.041em] lg:mt-7',
          !full && 'text-[min(8.68vw,3.5rem)] md:text-[min(4.24vw,3.76rem)]',
          'leading-[1.05]',
        )}
      >
        Mit{' '}
        <span className={cn('relative inline-block', full ? 'panorama-heart' : 'text-berry')}>
          Herz
          {full ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 174 19"
              preserveAspectRatio="none"
              className="absolute -bottom-[.04em] left-0 h-[.24em] w-full fill-none stroke-current"
              strokeLinecap="round"
            >
              <path d="M4 13Q75 -1 170 8M38 16Q83 10 126 12" strokeWidth="5" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 170 18"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute -bottom-[.015em] left-0 h-[.21em] w-full fill-blush"
            >
              <path d="M1 12Q58-3 167 9Q173 14 164 14Q67 7 5 17Z" />
            </svg>
          )}
        </span>{' '}
        und <br />
        <span className={cn(!full && 'text-fern')}>Pfote</span> an der Seite <br />
        deines Lieblings
      </h1>
      <p
        className={cn(
          'mt-4 font-note text-[clamp(1.35rem,5.9vw,2.1rem)] leading-tight font-bold md:mt-6 md:text-[min(2.4vw,2.2rem)]',
          !full && '-rotate-2 text-accent',
          album && 'order-first mt-0 text-berry md:mt-0',
        )}
      >
        Glückliche Pfoten, sorglose Stunden
      </p>
      <div
        className={cn(
          'pointer-events-auto order-2 mt-5 flex flex-wrap items-center gap-3 lg:mt-9',
          full ? 'panorama-links' : 'max-md:justify-center',
        )}
      >
        <Button asChild variant="sunshine" size="lg">
          <a href="#preise">
            Unsere Services <ArrowDown aria-hidden="true" />
          </a>
        </Button>
        <Button asChild variant="outline" size="lg">
          <a href="#kontakt">Jetzt Kontakt aufnehmen</a>
        </Button>
      </div>
    </div>
  )
}

export function PortraitHero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative isolate overflow-clip">
      <div className="container grid items-center gap-12 pt-9 sm:pt-14 md:grid-cols-[1.05fr_1fr] md:gap-4 md:pt-[clamp(3rem,5.2vw,5.5rem)] md:pb-3">
        <HeroCopy composition="portrait" />
        <div className="relative mx-auto aspect-[1.15] w-[91%] max-w-[36rem] md:mr-0 md:w-[96%]">
          <div className="absolute inset-0 translate-x-[3%] translate-y-[2%] rotate-[7deg] rounded-[51%_49%_43%_57%/57%_41%_59%_43%] bg-sage/70" />
          <div className="absolute inset-0 overflow-hidden rounded-[50%_50%_44%_49%/59%_52%_45%_39%]">
            <Image
              src="/pfotenpfadfinder.jpg"
              alt="Michelle kniet zwischen zwei Hunden auf einem sonnigen Waldweg"
              fill
              className="object-cover object-center"
              quality={90}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width:768px) 46vw, 92vw"
            />
          </div>
          <div className="absolute -top-[2%] -left-[4%] w-[32%] -rotate-12 text-center font-note text-[clamp(1.5rem,5.6vw,2.3rem)] leading-none font-bold text-berry md:text-[min(2.8vw,2.5rem)]">
            Michelle
            <svg
              aria-hidden="true"
              viewBox="0 0 160 60"
              fill="none"
              className="mt-[14%] ml-[39%] w-[94%] rotate-[18deg] stroke-current"
              strokeWidth="3.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 3C10 50 68 60 75 29C80 8 51 9 58 26C65 44 108 49 151 36M136 27l18 8-11 17" />
            </svg>
          </div>
          <HeartSketch className="absolute top-[4%] right-[4%] w-[15%] rotate-[15deg] text-berry" />
          <Daisy className="absolute -bottom-[1%] left-[5%] w-[16%] -rotate-6" />
          <Daisy className="absolute bottom-[13%] -left-[1%] w-[9%] rotate-12" />
        </div>
      </div>
      <DogDivider className="mt-1 h-[clamp(4.2rem,9vw,9rem)] md:mt-0" />
    </section>
  )
}

export function AlbumCover() {
  return (
    <div className="relative">
      <div className="print relative mx-auto w-[94%] rotate-3 p-[2.4%]">
        <DepthPortrait />
        <span className="tape pointer-events-none left-[32%] h-[9%] w-[36%]" aria-hidden="true" />
      </div>
      <div className="absolute -right-[1%] -bottom-[8%] -rotate-[6deg]">
        <CollageFilm />
      </div>
    </div>
  )
}

export function PanoramaHero() {
  return (
    <>
      <section
        id="hero"
        aria-labelledby="hero-heading"
        className="panorama-hero relative isolate grid items-center"
      >
        <PanoramaArt />
        <HeroCopy composition="panorama" />
      </section>
      <Picnic />
    </>
  )
}

export function ScrapbookHero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-clip bg-secondary"
    >
      <div className="container grid items-center gap-12 pt-9 pb-24 sm:pt-14 md:grid-cols-[1fr_1.04fr] md:gap-[6%] md:pt-[clamp(4.5rem,7vw,7rem)] md:pb-[clamp(5rem,6.8vw,7rem)]">
        <div className="relative mx-auto w-[89%] max-w-[34rem] max-md:order-last md:w-[97%]">
          <div className="absolute inset-0 translate-x-[1.5%] rotate-[5deg] bg-petal shadow-sm" />
          <div className="print relative -rotate-[4deg] p-[2.6%]">
            <DepthPortrait />
            <span
              className="tape pointer-events-none left-[31%] h-[10%] w-[38%] rotate-6"
              aria-hidden="true"
            />
            <div className="flex items-center justify-center gap-2 pt-[3%] pl-[13%] font-note text-[min(6vw,2rem)] leading-tight font-bold md:text-[min(2.3vw,2rem)]">
              Pfotenpfadfinder <HeartSketch className="w-[1em] rotate-12" />
            </div>
          </div>
          <ScoutSticker />
          <div className="absolute top-[102%] -right-[4%] rotate-[6deg]">
            <CollageFilm />
          </div>
          <svg
            viewBox="0 0 84 78"
            aria-hidden="true"
            className="absolute -top-[12%] -right-[8%] w-[14%] rotate-[72deg] fill-berry"
          >
            <path d="M58 6q6-10 11 0l6 40q0 4-4 1ZM13 23q-1-7 9-6l39 39q1 4-3 3ZM3 65q-5-7 3-10l42 14q4 5 0 5Z" />
          </svg>
        </div>
        <HeroCopy composition="album" />
      </div>
      <div className="pointer-events-none relative">
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-14 w-full fill-grass md:h-20"
        >
          <path d="M0 19C217 -28 304 78 660 52S1163 -13 1440 35V91H0Z" />
        </svg>
        <PawPrint
          aria-hidden="true"
          className="absolute right-[19%] bottom-[101%] size-9 rotate-[67deg] fill-taupe text-taupe dark:fill-sand dark:text-sand"
        />
        <PawPrint
          aria-hidden="true"
          className="absolute right-[15%] bottom-[19%] size-7 rotate-[85deg] fill-ivory text-ivory max-md:right-[10%]"
        />
      </div>
    </section>
  )
}
