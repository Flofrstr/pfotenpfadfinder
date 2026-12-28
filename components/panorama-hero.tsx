import { ArrowDown, MapPin } from 'lucide-react'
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
          full
            ? 'panorama-lead'
            : 'flex items-center gap-1.5 text-[.8rem] leading-snug font-semibold text-balance max-md:justify-center sm:gap-2 sm:text-base md:text-[clamp(.78rem,1.36vw,1.08rem)]',
          album && 'order-1 mt-5',
        )}
      >
        {!full && <MapPin className="size-[1.3em] shrink-0 text-accent" aria-hidden="true" />}
        Professionelle Hundebetreuung und Maulkorbberatung in Gevelsberg
      </p>
      <h1
        id="hero-heading"
        className={cn(
          !full &&
            'mt-5 text-[min(8.68vw,3.5rem)] leading-[1.05] font-extrabold tracking-[-.041em] md:text-[min(4.24vw,3.76rem)] lg:mt-7',
        )}
      >
        Der familiäre{' '}
        <span className={full ? 'text-sunshine' : 'pen-mark text-fern'}>Wohlfühlort</span>{' '}
        <span className={full ? 'inline-block' : 'block'}>für deinen Hund</span>
      </h1>
      <p
        className={cn(
          full
            ? 'panorama-motto'
            : 'mt-4 text-base leading-tight font-medium text-accent md:mt-6 md:text-xl',
          album && 'order-first mt-0 text-berry md:mt-0',
        )}
      >
        Glückliche Pfoten, sorglose Stunden
      </p>
      <div
        className={cn(
          'pointer-events-auto order-2 flex flex-wrap items-center gap-3',
          full ? 'panorama-links' : 'mt-5 max-md:justify-center lg:mt-9',
        )}
      >
        <Button asChild variant="sunshine" size="lg">
          <a href="#angebot">
            Mein Angebot <ArrowDown aria-hidden="true" />
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          size="lg"
          className={cn(
            full && 'border-transparent bg-paper text-ink hover:bg-ivory hover:text-ink',
          )}
        >
          <a href="#kontakt">Jetzt Kontakt aufnehmen</a>
        </Button>
      </div>
    </div>
  )
}

export function PanoramaHero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="panorama-hero relative isolate grid grid-cols-1 bg-grass"
    >
      <PanoramaArt />
      <HeroCopy composition="panorama" />
    </section>
  )
}
