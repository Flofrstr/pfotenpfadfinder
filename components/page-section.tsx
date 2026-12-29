import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode, Ref } from 'react'
import { TrailMargins, type Trail } from '@/components/trail-art'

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
  intro?: string
  portrait?: ReactNode
  trail?: Trail
  headingRef?: Ref<HTMLHeadingElement>
  children: ReactNode
}

export function SectionWave() {
  return (
    <svg
      viewBox="0 0 1440 54"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="section-wave pointer-events-none absolute inset-x-0 top-px h-[clamp(1.75rem,3.8vw,3.75rem)] w-full -translate-y-full fill-(--surface)"
    >
      <path d="M0 26Q184 60 407 24C700 -16 914 67 1176 23Q1300 3 1440 24V56H0Z" />
    </svg>
  )
}

// Each content section owns the space around its heading and its top edge.
export function PageSection({
  id,
  headingId,
  title,
  intro,
  portrait,
  trail,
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
      <div className="section-body mx-auto max-w-6xl">{children}</div>
    </>
  )
  return (
    <section id={id} aria-labelledby={headingId} className={section({ tone })}>
      <SectionWave />
      {trail && <TrailMargins side={trail} />}
      <div className="relative container">
        {portrait ? (
          <div className="section-profile group/profile mx-auto grid max-w-xl gap-y-9 md:max-w-[76rem] md:grid-cols-[1.07fr_1fr] md:gap-x-[6%]">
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
