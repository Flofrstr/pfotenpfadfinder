import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ServiceIntroProps {
  title: string
  accent: string
  artwork: ReactNode
  artworkFirst?: boolean
  children: ReactNode
}

export function ServiceIntro({
  title,
  accent,
  artwork,
  artworkFirst,
  children,
}: ServiceIntroProps) {
  return (
    <div className="container">
      <Link
        prefetch={false}
        href="/#angebot"
        className="my-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Zurück zum Angebot
      </Link>
      <div className="mx-auto grid max-w-6xl items-center gap-y-6 pt-2 pb-10 md:grid-cols-[1.2fr_1fr] md:gap-x-16 md:pt-5 lg:py-12">
        <div className="self-end">
          <p className="mb-4 inline-block -rotate-3 font-note text-3xl font-bold text-berry lg:text-4xl">
            In Gevelsberg
          </p>
          <h1
            aria-label={title + accent}
            className="text-[clamp(2.4rem,14vw,5.8rem)] leading-[.93] font-extrabold tracking-[-.04em] md:text-[min(7.08vw,5.9rem)]"
          >
            {title}&shy;
            <wbr />
            <span className="pen-mark text-fern">{accent}</span>
          </h1>
        </div>
        <div className="self-start">{children}</div>
        <div
          className={cn(
            'relative mx-auto aspect-[1.04] w-[76%] max-w-[17rem] md:col-start-2 md:row-span-2 md:row-start-1 md:w-full md:max-w-[25rem]',
            artworkFirst && 'max-md:row-start-2',
          )}
        >
          {artwork}
        </div>
      </div>
    </div>
  )
}
