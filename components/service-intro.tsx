import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ServiceIntroProps {
  title: string
  artwork: ReactNode
  artworkClassName?: string
  children: ReactNode
}

export function ServiceIntro({ title, artwork, artworkClassName, children }: ServiceIntroProps) {
  return (
    <div className="container pb-(--section-space)">
      <div className="mx-auto max-w-6xl">
        <Link
          prefetch={false}
          href="/#angebot"
          className="my-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline md:my-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Zurück zu meinen Angeboten
        </Link>
        <div className="grid items-center gap-y-(--block-gap) pt-6 md:grid-cols-[1.2fr_1fr] md:gap-x-[7%] md:pt-10 lg:pt-14">
          <div className="@container min-w-0 self-end">
            <p className="mb-4 text-base font-semibold text-fern">In Gevelsberg</p>
            <h1 className="text-[min(9.55cqi,3.5rem)] leading-[1.1] font-[650] tracking-[-.02em]">
              {title}
            </h1>
          </div>
          <div
            className={cn(
              'relative mx-auto w-full md:col-start-2 md:row-span-2 md:row-start-1',
              artworkClassName,
            )}
          >
            {artwork}
          </div>
          <div className="self-start">{children}</div>
        </div>
      </div>
    </div>
  )
}
