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

interface FAQSectionProps {
  onHomepage?: boolean
}

export function FAQSection({ onHomepage = false }: FAQSectionProps) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="container py-14 md:py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="section-title mb-9 text-center sm:mb-12" id="faq-title">
          Häufig gestellte <span className="text-fern">Fragen</span>
        </h2>
        <div className="border-t border-foreground/20">
          {FAQ_CATEGORIES.map(category => (
            <details key={category.id} className="group/category border-b border-foreground/30">
              <summary className="flex list-none items-center justify-between gap-4 py-6 font-bold hover:text-accent sm:text-xl [&::-webkit-details-marker]:hidden">
                {category.title}
                <Plus
                  aria-hidden="true"
                  className="size-6 shrink-0 text-accent transition-transform group-open/category:rotate-45"
                />
              </summary>
              <div className="mb-5 divide-y border-t">
                {category.items.map(item => (
                  <details key={item.question} className="group/question">
                    <summary className="flex list-none items-center justify-between gap-3 py-4 font-semibold text-fern hover:underline [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <ChevronDown
                        aria-hidden="true"
                        className="size-5 shrink-0 transition-transform group-open/question:rotate-180"
                      />
                    </summary>
                    <p className="pb-6 text-[.96rem] leading-relaxed whitespace-pre-line">
                      {item.answer}
                      {'relatedLink' in item && (
                        <RelatedLink
                          {...item.relatedLink}
                          href={
                            onHomepage && item.relatedLink.href === '#preise'
                              ? '/preise'
                              : item.relatedLink.href
                          }
                        />
                      )}
                    </p>
                  </details>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
