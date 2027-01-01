import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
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
      <div className="@container/intro relative container min-[90rem]:px-0">
        <div className="mx-auto max-w-(--page-width)">
          <Link
            prefetch={false}
            href="/#angebot"
            className="my-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline @2xl/intro:my-4"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Zurück zu meinen Angeboten
          </Link>
          <div
            className={cn(
              'grid items-center gap-y-4 pt-2 min-[24rem]:gap-y-6 min-[24rem]:pt-6 @2xl/intro:grid-cols-[1.2fr_1fr] @2xl/intro:gap-x-[7%] @2xl/intro:pt-10 @4xl/intro:pt-[clamp(2rem,7svh,3.5rem)]',
              badge === 'care' && '@4xl/intro:grid-cols-[.96fr_1.04fr] @4xl/intro:gap-x-[6%]',
            )}
          >
            <div className="@container min-w-0 self-end">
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
                'relative mx-auto w-full @max-2xl/intro:mt-5 @2xl/intro:col-start-2 @2xl/intro:row-span-2 @2xl/intro:row-start-1',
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
