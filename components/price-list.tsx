import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CardHeader, CardFooter } from '@/components/ui/card'

interface PriceSheetProps {
  id: string
  title: string
  href: string
  children: ReactNode
}

export function PriceSheet({ id, title, href, children }: PriceSheetProps) {
  return (
    <article
      id={id}
      aria-labelledby={id + '-heading'}
      className="flex min-w-0 flex-col rounded-2xl bg-card p-4 sm:p-6 xl:p-8"
    >
      <CardHeader className="p-0">
        <h2
          id={id + '-heading'}
          className="mb-5 font-gluten text-[clamp(1.45rem,6.6vw,1.9rem)] leading-tight font-bold tracking-tight text-fern md:text-[min(3.2vw,2.25rem)]"
        >
          {title}
        </h2>
      </CardHeader>
      {children}
      <CardFooter className="mt-auto p-0 pt-5">
        <Link prefetch={false} href={href} className="text-link text-sm text-fern sm:text-base">
          Zur {title} <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </CardFooter>
    </article>
  )
}

interface PriceRowProps {
  title: string
  detail?: string
  children: ReactNode
}

export function PriceRow({ title, detail, children }: PriceRowProps) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-foreground/15 py-3">
      <dt className="min-w-0 text-sm leading-snug font-semibold hyphens-auto sm:text-base">
        <span>{title}</span>
        {detail && (
          <span className="mt-0.5 block text-xs font-medium text-muted-foreground sm:text-sm">
            {detail}
          </span>
        )}
      </dt>
      <dd className="shrink-0 text-base font-bold whitespace-nowrap text-fern tabular-nums sm:text-lg">
        {children}
      </dd>
    </div>
  )
}
