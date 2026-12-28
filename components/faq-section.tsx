import { PageSection } from '@/components/page-section'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { Plus, ChevronDown } from 'lucide-react'
import { FAQ_CATEGORIES } from '@/lib/site-data'

function RelatedLink({ href, label }: { href: string; label: string }) {
  const className =
    'mt-2 inline-flex min-h-11 items-center font-semibold text-fern underline underline-offset-4'
  return href.startsWith('#') ? (
    <a className={className} href={href}>
      {label}
    </a>
  ) : (
    <Link prefetch={false} className={className} href={href}>
      {label}
    </Link>
  )
}

interface FAQItemProps {
  title: string
  children: ReactNode
}

function FAQItem({ title, children }: FAQItemProps) {
  return (
    <details className="group/category border-b border-foreground/25">
      <summary className="flex list-none items-center justify-between gap-5 py-6 text-[1.05rem] leading-snug font-bold hover:text-accent sm:text-xl [&::-webkit-details-marker]:hidden">
        {title}
        <Plus
          aria-hidden="true"
          className="size-6 shrink-0 text-accent group-open/category:rotate-45 motion-safe:transition-transform"
        />
      </summary>
      {children}
    </details>
  )
}

interface FAQSectionProps {
  questions?: [string, string][]
  children?: ReactNode
}

export function FAQSection({ questions, children }: FAQSectionProps) {
  return (
    <PageSection
      id="faq"
      headingId="faq-title"
      tone={questions ? 'paper' : 'sage'}
      title={
        <>
          Häufig gestellte <span>Fragen</span>
        </>
      }
    >
      <div className="mx-auto max-w-4xl border-t border-foreground/25">
        {questions
          ? questions.map(([question, answer]) => (
              <FAQItem key={question} title={question}>
                <p className="max-w-[72ch] pb-6 leading-relaxed text-pretty">{answer}</p>
              </FAQItem>
            ))
          : FAQ_CATEGORIES.map(category => (
              <FAQItem key={category.id} title={category.title}>
                <div className="mb-5 divide-y border-t">
                  {category.items.map(item => (
                    <details key={item.question} className="group/question">
                      <summary className="flex list-none items-center justify-between gap-3 py-4 font-semibold text-fern hover:underline [&::-webkit-details-marker]:hidden">
                        {item.question}
                        <ChevronDown
                          aria-hidden="true"
                          className="size-5 shrink-0 group-open/question:rotate-180 motion-safe:transition-transform"
                        />
                      </summary>
                      <p className="pb-6 leading-relaxed whitespace-pre-line">
                        {item.answer}
                        {'relatedLink' in item && <RelatedLink {...item.relatedLink} />}
                      </p>
                    </details>
                  ))}
                </div>
              </FAQItem>
            ))}
        {children}
      </div>
    </PageSection>
  )
}
