import Link from 'next/link'
import { Plus, ChevronDown } from 'lucide-react'
import { DogPack } from '@/components/dog-pack'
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

export function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="container pt-16 pb-6 md:pt-24 md:pb-10"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-[6%]">
        <div className="md:sticky md:top-32">
          <p className="eyebrow mb-4">FAQ</p>
          <h2 className="section-title" id="faq-title">
            Häufig gestellte Fragen
          </h2>
          <p className="copy mt-4">
            Hier findest du Antworten auf die wichtigsten Fragen rund um meine Hundebetreuung. Falls
            deine Frage nicht dabei ist, kontaktiere mich gerne direkt!
          </p>

          <DogPack className="dog-pack mx-auto mt-7 w-full max-w-[23rem] text-ink md:mx-0" />
          <p className="mx-auto mt-1 max-w-[23rem] text-center font-note text-[1.4rem] leading-tight font-bold text-fern md:mx-0">
            Tipp auf die Hunde für ihre Fotos.
          </p>
        </div>
        <div className="border-t border-foreground/30">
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
                      {'relatedLink' in item && <RelatedLink {...item.relatedLink} />}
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
