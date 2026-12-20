import { ArrowDown, MapPin } from 'lucide-react'
import { Picnic } from '@/components/picnic'
import { PanoramaArt } from '@/components/panorama-art'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Composition = 'portrait' | 'panorama' | 'album'

export function HeroCopy({ composition }: { composition: Composition }) {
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
