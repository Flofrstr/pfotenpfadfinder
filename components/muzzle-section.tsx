import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MuzzleDog } from '@/components/muzzle-dog'
import { MUZZLE_PRICING } from '@/lib/site-data'
import { Daisy } from '@/components/trail-art'

export function MuzzleSection() {
  return (
    <section aria-labelledby="muzzle-title" className="relative bg-petal text-ink">
      <svg
        aria-hidden="true"
        viewBox="0 0 96 24"
        preserveAspectRatio="none"
        className="absolute -top-5 h-6 w-full fill-petal"
      >
        <path d="M0 24V10Q2 0 4 10T8 10T12 10T16 10T20 10T24 10T28 10T32 10T36 10T40 10T44 10T48 10T52 10T56 10T60 10T64 10T68 10T72 10T76 10T80 10T84 10T88 10T92 10T96 10V24Z" />
      </svg>
      <div className="container flex flex-col items-center justify-center gap-6 py-12 max-md:text-center md:flex-row md:gap-16 md:py-16">
        <div className="relative w-60 max-w-[90%] md:w-56 lg:w-72">
          <div className="absolute inset-x-[9%] inset-y-0 -rotate-12 rounded-[42%_58%_56%_44%] bg-ivory" />
          <MuzzleDog className="relative w-full" />
          <Daisy className="absolute bottom-[10%] -left-[6%] w-[18%]" />
        </div>
        <div>
          <h2
            className="font-gluten text-[clamp(1.46rem,6.65vw,4.35rem)] leading-[1.25] font-extrabold tracking-[-.04em] md:text-[min(5.3vw,4.35rem)]"
            id="muzzle-title"
          >
            Maulkorbberatung
          </h2>
          <p className="mt-1 text-base font-medium sm:text-lg">
            Individuelle Beratung <strong>ab {MUZZLE_PRICING.consultation} €</strong> in Gevelsberg
          </p>
          <Link
            prefetch={false}
            href="/maulkorbberatung"
            className="group mt-2 inline-flex min-h-11 items-center gap-3 font-semibold underline decoration-2 underline-offset-6"
          >
            Zur Beratung und Preisliste{' '}
            <ArrowRight
              className="size-5 transition-transform motion-safe:group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
