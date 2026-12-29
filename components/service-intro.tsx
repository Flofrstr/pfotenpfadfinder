import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft, MapPin } from 'lucide-react'
import Image from 'next/image'
import { SunRays } from '@/components/trail-art'
import { TrailBadge } from '@/components/trail-badge'
import { cn } from '@/lib/utils'

interface ServiceIntroProps {
  title: string
  badge: 'care' | 'muzzle'
  artwork: ReactNode
  artworkClassName?: string
  children: ReactNode
}

export function ServiceIntro({
  title,
  badge,
  artwork,
  artworkClassName,
  children,
}: ServiceIntroProps) {
  return (
    <div className="service-intro relative pb-(--section-space)">
      <div className="relative container">
        <div className="mx-auto max-w-[76rem]">
          <Link
            prefetch={false}
            href="/#angebot"
            className="my-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline md:my-4"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Zurück zu meinen Angeboten
          </Link>
          <div className="grid items-center gap-y-4 pt-2 min-[24rem]:gap-y-6 min-[24rem]:pt-6 md:grid-cols-[1.2fr_1fr] md:gap-x-[7%] md:pt-10 lg:pt-14">
            <div className="@container min-w-0 self-end">
              <p className="mb-4 flex items-center gap-2 text-base font-semibold text-fern">
                <MapPin aria-hidden="true" className="size-[1.15em]" />
                In Gevelsberg
              </p>
              {badge === 'muzzle' ? (
                <div className="flex items-center justify-between">
                  <h1
                    aria-label={title}
                    className="text-[12.2cqi] leading-[1.02] font-[650] tracking-[-.02em]"
                  >
                    Maulkorb<span className="block text-fern">beratung</span>
                  </h1>
                  <Image
                    src="/pfadfinder-maulkorb.svg"
                    alt=""
                    width={500}
                    height={360}
                    unoptimized
                    loading="eager"
                    className="portrait-sticker -mr-[2%] h-auto w-[37%] shrink-0"
                  />
                </div>
              ) : (
                <h1 className="text-[min(9.1cqi,3.5rem)] leading-[1.1] font-[650] tracking-[-.02em]">
                  <span className="relative inline-block">
                    {title}
                    <SunRays />
                  </span>
                </h1>
              )}
            </div>
            <div className="self-start">{children}</div>
            <div
              className={cn(
                'relative mx-auto w-full max-md:mt-5 md:col-start-2 md:row-span-2 md:row-start-1',
                artworkClassName,
              )}
            >
              {artwork}
              <TrailBadge
                type={badge}
                className={cn(
                  '-top-4 z-20 w-[clamp(3.75rem,19%,5.75rem)] sm:-top-6',
                  badge === 'care' ? 'right-0' : '-right-4 sm:-right-6',
                )}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
