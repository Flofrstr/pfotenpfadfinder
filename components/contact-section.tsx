import { CareAvailability } from '@/components/care-availability'
import { TrailBadge } from '@/components/trail-badge'
import { PageSection } from '@/components/page-section'
import { CalendarOff, Mail, Phone } from 'lucide-react'

import { ContactForms } from '@/components/contact-form'
import type { FormName } from '@/components/contact-form-fields'
import { ShowThrough } from '@/components/scene-clock'
import { Card, CardContent } from '@/components/ui/card'
import { SITE_DATA } from '@/lib/site-data'
import { vacationLabel, vacations } from '@/lib/vacations'

function VacationNotice() {
  const last = vacations.at(-1)
  if (!last) return null

  return (
    <ShowThrough date={last.end}>
      <aside
        id="urlaubszeiten"
        aria-labelledby="vacation-title"
        className="scroll-mt-6 rounded-xl bg-ink/20 p-3 sm:p-6 lg:p-8"
      >
        <h3
          id="vacation-title"
          className="flex items-center gap-2.5 text-lg font-bold text-sunshine"
        >
          <CalendarOff aria-hidden="true" className="size-5" />
          Meine Urlaubszeiten
        </h3>
        <p className="text-sm text-pretty">An diesen Tagen sind keine Termine möglich.</p>
        <ul className="mt-1 list-disc pl-4 text-sm font-semibold marker:text-sunshine sm:text-base lg:mt-3 lg:space-y-1.5">
          {vacations.map(period => (
            <ShowThrough key={period.start} date={period.end}>
              <li className="pl-0.5 text-balance">{vacationLabel(period)}</li>
            </ShowThrough>
          ))}
        </ul>
      </aside>
    </ShowThrough>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

interface ContactSectionProps {
  initialForm?: FormName
}

export function ContactSection({ initialForm = 'contact' }: ContactSectionProps) {
  const { contact, social } = SITE_DATA
  return (
    <PageSection
      id="kontakt"
      paws="right"
      headingId="contact-title"
      tone="meadow"
      title={
        <>
          Lass uns <span>quatschen</span>
        </>
      }
      intro={
        <>
          <span className="hidden lg:inline">
            Hast du Fragen oder möchtest du einen Termin vereinbaren? Ich freue mich auf deine
            Nachricht!
          </span>
          <span className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-semibold sm:text-base lg:hidden">
            <a
              className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
              href={'tel:' + contact.phone}
            >
              <Phone className="size-4" aria-hidden="true" />
              Anrufen
            </a>
            <a
              className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
              href={'mailto:' + contact.email}
            >
              <Mail className="size-4" aria-hidden="true" />
              E-Mail
            </a>
            <a
              className="inline-flex min-h-11 items-center gap-1 underline underline-offset-4"
              href="#anfrage"
            >
              Formular <span aria-hidden="true">↓</span>
            </a>
          </span>
        </>
      }
    >
      <div className="mx-auto grid max-w-2xl gap-y-6 @4xl/section:max-w-6xl @4xl/section:grid-cols-[.85fr_1.15fr] @4xl/section:gap-x-[7%]">
        <div className="contents @4xl/section:sticky @4xl/section:top-28 @4xl/section:flex @4xl/section:flex-col @4xl/section:gap-10 @4xl/section:self-start">
          <VacationNotice />
          <div className="@max-4xl/section:order-last @max-4xl/section:text-center">
            <h3 className="subheading">Direkter Kontakt</h3>
            <div className="mt-4 flex flex-col items-start gap-1 text-sm font-semibold sm:text-base @max-4xl/section:items-center [&_svg]:text-sunshine">
              <a
                href={'tel:' + contact.phone}
                className="inline-flex min-h-11 items-center gap-3 hover:underline"
              >
                <Phone aria-hidden="true" className="size-5" />
                <span className="font-normal">Telefon</span>
                {contact.phoneDisplay}
              </a>
              <a
                href={'mailto:' + contact.email}
                className="inline-flex min-h-11 max-w-full items-center gap-3 hover:underline"
              >
                <Mail aria-hidden="true" className="size-5 shrink-0" />
                <span className="font-normal">E-Mail</span>
                <span className="break-all">{contact.email}</span>
              </a>
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-3 hover:underline"
              >
                <InstagramIcon className="size-5" />
                <span className="font-normal">Instagram</span>
                {social.instagramHandle}
              </a>
            </div>
          </div>
        </div>
        <Card
          id="anfrage"
          className="paper-card relative min-w-0 scroll-mt-7 self-start rounded-xl border-0 text-foreground @4xl/section:col-start-2 @4xl/section:row-start-1"
        >
          <TrailBadge
            type="letter"
            className="-top-7 -right-3 w-[clamp(3.5rem,15%,5.5rem)] sm:-top-9 sm:-right-6"
          />
          <CardContent className="p-5 pt-8 sm:p-9">
            <noscript>
              <p className="mb-4 text-sm">
                Für das Formular brauchst du JavaScript. Schreib mir gerne direkt an{' '}
                <a className="break-all underline" href={'mailto:' + contact.email}>
                  {contact.email}
                </a>
                .
              </p>
            </noscript>
            <ContactForms
              initialForm={initialForm}
              careNotice={<CareAvailability className="mb-5" />}
            />
          </CardContent>
        </Card>
      </div>
    </PageSection>
  )
}
