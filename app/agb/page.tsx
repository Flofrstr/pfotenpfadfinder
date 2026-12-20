import type { Metadata } from 'next'
import { ChevronDown, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { pageRobots } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'
import { sections } from './sections'

const title = 'AGB für die Hundebetreuung | Pfotenpfadfinder'
const description =
  'Allgemeine Geschäftsbedingungen für die Hundebetreuung bei Pfotenpfadfinder in Gevelsberg. Hier kannst du die AGB lesen oder als PDF herunterladen.'
const images = [socialImage('terms')]
const url = SITE_DATA.url + '/agb'

export const metadata: Metadata = {
  robots: pageRobots,
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    siteName: SITE_DATA.name,
    url,
    title,
    description,
    images,
  },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function TermsPage() {
  const contents = (
    <ol>
      {sections.map(section => (
        <li key={section.number}>
          <a
            className="flex min-h-11 items-baseline gap-2 py-2 text-sm leading-relaxed font-semibold underline-offset-4 hover:underline"
            href={'#paragraf-' + section.number}
          >
            <span className="shrink-0 text-fern">§ {section.number}</span>
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container py-10 wrap-anywhere hyphens-auto md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-5 border-b pb-6 md:mb-12 md:pb-9">
          <div className="min-w-0">
            <h1 className="font-gluten text-[clamp(1.3rem,6.65vw,3.2rem)] leading-[1.08] font-bold tracking-tight hyphens-manual">
              Allgemeine
              <br />
              Geschäftsbedingungen (AGB)
            </h1>
            <p className="mt-4 text-sm font-semibold hyphens-none text-fern sm:text-base">
              Hundebetreuung Pfotenpfadfinder<span className="max-sm:hidden"> · </span>
              <br className="sm:hidden" />
              Stand: <time dateTime="2026-12-20">20.12.2026</time>
            </p>
            <div className="mt-3 space-y-1 text-sm leading-relaxed hyphens-none">
              <p>
                Michelle Wattenberg · Pfotenpfadfinder<span className="max-sm:hidden"> · </span>
                <br className="sm:hidden" />
                Geerstraße 34 · 58285 Gevelsberg
              </p>
              <p>
                Telefon / WhatsApp:{' '}
                <a className="underline underline-offset-4" href={'tel:' + SITE_DATA.contact.phone}>
                  {SITE_DATA.contact.phoneDisplay}
                </a>{' '}
                <span className="max-sm:hidden">· </span>
                <br className="sm:hidden" />
                E-Mail:{' '}
                <a
                  className="underline underline-offset-4"
                  href={'mailto:' + SITE_DATA.contact.email}
                >
                  {SITE_DATA.contact.email}
                </a>
              </p>
            </div>
          </div>
          <Button asChild size="lg" className="print:hidden">
            <a href="/agb-pfotenpfadfinder.pdf" download="AGB Pfotenpfadfinder.pdf">
              <Download aria-hidden="true" />
              AGB als PDF herunterladen
            </a>
          </Button>
        </div>
        <div className="grid items-start gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16 print:block">
          <nav
            aria-label="Inhalt der AGB"
            className="rounded-2xl bg-grass px-5 py-2 lg:sticky lg:top-[calc(var(--header-height)+1rem)] lg:max-h-[calc(100dvh-var(--header-height)-2rem)] lg:overflow-y-auto lg:py-5 print:hidden"
          >
            <div className="hidden lg:block">
              <p className="mb-2 font-gluten text-2xl font-bold text-fern">Inhalt</p>
              {contents}
            </div>
            <details className="group lg:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-gluten text-xl font-bold text-fern">
                Inhalt
                <ChevronDown className="size-5 group-open:rotate-180" aria-hidden="true" />
              </summary>
              {contents}
            </details>
          </nav>
          <article className="max-w-3xl min-w-0 space-y-12 leading-[1.75] sm:hyphens-manual">
            {sections.map(section => (
              <section
                key={section.number}
                id={'paragraf-' + section.number}
                className="scroll-mt-6 space-y-4 [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:leading-snug [&_h3]:font-bold"
              >
                <h2 className="text-[clamp(1.3rem,6.2vw,2.05rem)] leading-tight font-bold text-balance text-fern">
                  § {section.number} {section.title}
                </h2>
                {section.content}
              </section>
            ))}
          </article>
        </div>
      </div>
    </main>
  )
}
