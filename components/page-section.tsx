import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode, Ref } from 'react'
import { PawBackground, type PawLayout } from '@/components/paw-background'
import { cn } from '@/lib/utils'

const section = cva('page-section', {
  variants: {
    tone: {
      paper: '[--surface:var(--background)]',
      sage: '[--surface:var(--grass)]',
      meadow: 'text-paper [--surface:var(--meadow)]',
    },
  },
  defaultVariants: { tone: 'paper' },
})

interface PageSectionProps extends VariantProps<typeof section> {
  id: string
  headingId: string
  title: ReactNode
  intro?: ReactNode
  paws?: PawLayout
  portrait?: ReactNode
  headingRef?: Ref<HTMLHeadingElement>
  children: ReactNode
}

export function SectionWave({ panorama = false }: { panorama?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 54"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn(
        'section-wave pointer-events-none absolute inset-x-0 w-full fill-(--surface)',
        panorama
          ? '-bottom-px z-1 aspect-[1440/54]'
          : 'top-px h-[clamp(1.75rem,3.8vw,3.75rem)] -translate-y-full',
      )}
    >
      {/* Keep the low points below the retriever and dachshunds in the front row. */}
      <path
        d={
          panorama
            ? 'M0 9C105 9 166 48 298 42S535 4 720 12S1010 55 1178 41S1348 11 1440 10V56H0Z'
            : 'M0 26Q184 60 407 24C700 -16 914 67 1176 23Q1300 3 1440 24V56H0Z'
        }
      />
    </svg>
  )
}

// Each content section owns the space around its heading and its top edge.
export function PageSection({
  id,
  headingId,
  title,
  intro,
  paws,
  portrait,
  tone,
  headingRef,
  children,
}: PageSectionProps) {
  const content = (
    <>
      <div className="section-heading">
        <h2
          ref={headingRef}
          tabIndex={headingRef ? -1 : undefined}
          id={headingId}
          className="section-title scroll-mt-8 focus:outline-none"
        >
          {title}
        </h2>
        {intro && (
          <p className="mx-auto mt-5 max-w-[60ch] text-base leading-relaxed font-medium text-pretty md:mt-6 lg:text-[1.075rem]">
            {intro}
          </p>
        )}
      </div>
      <div className="section-body mx-auto max-w-(--section-width)">{children}</div>
    </>
  )
  return (
    <section id={id} aria-labelledby={headingId} className={section({ tone })}>
      <SectionWave />
      {paws && <PawBackground layout={paws} />}
      <div className="@container/section relative container min-[90rem]:px-0">
        {portrait ? (
          <div className="section-profile mx-auto grid max-w-xl gap-y-9 @2xl/section:max-w-(--page-width) @2xl/section:grid-cols-[1.07fr_1fr] @2xl/section:gap-x-[6%] @4xl/section:grid-cols-[1.12fr_1fr] @4xl/section:gap-x-[5%]">
            {portrait}
            <div className="relative min-w-0 self-center">{content}</div>
          </div>
        ) : (
          content
        )}
      </div>
    </section>
  )
}
