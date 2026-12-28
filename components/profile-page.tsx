import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { pageRobots } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'
import { cn } from '@/lib/utils'

const pages = {
  geschichte: { title: 'Geschichte', link: 'Zu meiner Geschichte' },
  qualifikationen: { title: 'Qualifikationen', link: 'Zu meinen Qualifikationen' },
}

interface ProfileLinkProps {
  page: keyof typeof pages
}

interface ProfilePageProps extends ProfileLinkProps {
  children: ReactNode
}

export function profileMetadata(page: keyof typeof pages, description: string): Metadata {
  const title = `Meine ${pages[page].title} | ${SITE_DATA.name}`
  const url = `${SITE_DATA.url}/${page}`
  const images = [socialImage('home')]
  return {
    robots: pageRobots,
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_DATA.name,
      locale: 'de_DE',
      type: 'website',
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export function ProfileLink({ page }: ProfileLinkProps) {
  return (
    <Link
      href={`/${page}`}
      prefetch={false}
      className="inline-flex min-h-11 items-center gap-2 text-[.94rem] font-bold text-fern underline-offset-4 hover:underline"
    >
      {pages[page].link} <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  )
}

export function ProfilePage({ page, children }: ProfilePageProps) {
  return (
    <main id="main-content" tabIndex={-1} className="overflow-clip">
      <div className="container max-w-[76.25rem]">
        <Link
          href="/#about"
          prefetch={false}
          className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline md:mt-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Zurück zu „Über mich“
        </Link>
      </div>
      <section id={page} aria-labelledby={`${page}-title`}>
        <h1
          id={`${page}-title`}
          className={cn(
            'container mt-[clamp(1.3rem,3vw,2.2rem)] mb-[clamp(1.75rem,4vw,3rem)] text-center leading-[1.04] font-bold tracking-[-.025em] text-balance md:text-[clamp(2.35rem,5vw,4.2rem)]',
            page === 'qualifikationen' ? 'text-[min(9vw,3.2rem)]' : 'text-[min(10.8vw,3.2rem)]',
          )}
        >
          Meine <span className="text-fern">{pages[page].title}</span>
        </h1>
        <div className="bg-grass py-[clamp(2rem,4.5vw,4rem)]">
          <div className="container max-w-[76.25rem] font-medium wrap-anywhere">{children}</div>
        </div>
      </section>
      <div className="container flex flex-col items-center justify-center gap-x-8 gap-y-2 py-8 sm:flex-row">
        <ProfileLink page={page === 'qualifikationen' ? 'geschichte' : 'qualifikationen'} />
        <Button asChild size="lg" variant="sunshine">
          <Link href="/#kontakt" prefetch={false}>
            Kontakt aufnehmen
          </Link>
        </Button>
      </div>
    </main>
  )
}
