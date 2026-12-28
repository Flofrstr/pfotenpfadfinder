import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode, Ref } from 'react'

const section = cva('page-section', {
  variants: {
    tone: {
      paper: '[--surface:var(--background)]',
      sage: '[--surface:var(--grass)]',
      meadow: 'text-paper [--heading-accent:var(--sunshine)] [--surface:var(--meadow)]',
    },
  },
  defaultVariants: { tone: 'paper' },
})

interface PageSectionProps extends VariantProps<typeof section> {
  id: string
  headingId: string
  title: ReactNode
  intro?: string
  headingRef?: Ref<HTMLHeadingElement>
  children: ReactNode
}

// Each content section owns the space around its heading and its top edge.
// The highlighted word is a span so titles stay readable in the document outline.
export function PageSection({
  id,
  headingId,
  title,
  intro,
  tone,
  headingRef,
  children,
}: PageSectionProps) {
  return (
    <section id={id} aria-labelledby={headingId} className={section({ tone })}>
      <svg
        viewBox="0 0 1440 54"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="section-wave pointer-events-none absolute inset-x-0 top-px h-[clamp(1.75rem,3.8vw,3.75rem)] w-full -translate-y-full fill-(--surface)"
      >
        <path d="M0 26Q184 60 407 24C700 -16 914 67 1176 23Q1300 3 1440 24V56H0Z" />
      </svg>
      <div className="container">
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
      </div>
    </section>
  )
}
