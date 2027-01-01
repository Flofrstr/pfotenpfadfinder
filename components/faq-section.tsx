import { FAQDetails } from '@/components/faq-history'
import { ResponsiveImage } from '@/components/responsive-image'
import { TrailBadge } from '@/components/trail-badge'
import fellnase from '@/public/pfoten/fellnase.webp'
import neugier from '@/public/pfoten/neugier.webp'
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
    <FAQDetails name={title} className="group/category border-b border-foreground/20">
      <summary className="flex list-none items-center justify-between gap-4 py-4 text-base leading-snug font-bold group-open/category:text-fern hover:text-accent sm:py-5 sm:text-lg [&::-webkit-details-marker]:hidden">
        {title}
        <Plus
          aria-hidden="true"
          className="size-8 shrink-0 rounded-full bg-foreground/5 p-1.5 text-fern group-open/category:rotate-45 group-open/category:bg-sunshine group-open/category:text-ink motion-safe:transition-[rotate,background-color,color]"
        />
      </summary>
      {children}
    </FAQDetails>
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
      paws="left"
      headingId="faq-title"
      tone={questions ? 'paper' : 'sage'}
      title={
        <>
          Häufig gestellte <span>Fragen</span>
        </>
      }
    >
      <div className="mx-auto grid max-w-2xl items-start gap-y-9 @2xl/section:max-w-(--pair-width) @2xl/section:grid-cols-[.76fr_1.24fr] @2xl/section:gap-x-[8%]">
        <div className="print relative mx-auto w-[54%] max-w-[15rem] -rotate-3 rounded-sm p-[clamp(.3rem,.65vw,.6rem)] @2xl/section:sticky @2xl/section:top-32 @2xl/section:w-full @2xl/section:max-w-[26rem]">
          <div className="relative aspect-[1.25] sm:aspect-square @2xl/section:aspect-[.94]">
            <ResponsiveImage
              src={questions ? neugier : fellnase}
              alt={
                questions
                  ? 'Ein kleiner schwarzer Hund mit braunem Bart schaut vor rosa Blüten nach oben.'
                  : 'Ein hellbrauner Hund mit zotteligem Fell legt den Kopf schief.'
              }
              sizes="auto, (min-width: 1440px) 398px, (min-width: 768px) 30vw, (min-width: 500px) 230px, 48vw"
              placeholder="blur"
              fill
              className="rounded-xs object-cover object-[50%_64%]"
            />
          </div>
          <TrailBadge
            type="question"
            className="-top-4 -right-4 w-[clamp(3.2rem,24%,5.5rem)] rotate-12"
          />
        </div>
        <div className="min-w-0 border-t border-foreground/20">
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
                      <FAQDetails
                        name={item.question}
                        key={item.question}
                        className="group/question"
                      >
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
                      </FAQDetails>
                    ))}
                  </div>
                </FAQItem>
              ))}
          {children}
        </div>
      </div>
    </PageSection>
  )
}
