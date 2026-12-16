import { Mail, Phone } from 'lucide-react'
import Link from 'next/link'

import { ContactForms } from '@/components/contact-form'
import type { FormName } from '@/components/contact-form-fields'
import { DogDivider } from '@/components/trail-art'
import { Card, CardContent } from '@/components/ui/card'
import { SITE_DATA } from '@/lib/site-data'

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
  const { contact, availability, social } = SITE_DATA
  return (
    <>
      {initialForm === 'contact' && <DogDivider mail />}
      <section
        id="kontakt"
        aria-labelledby="contact-title"
        className="-mt-px bg-meadow pt-8 pb-12 text-paper lg:pt-12 lg:pb-20"
      >
        <div className="container">
          <div className="mx-auto grid max-w-6xl gap-y-8 lg:grid-cols-[1fr_1.04fr] lg:gap-x-[7%]">
            <div className="contents lg:sticky lg:top-32 lg:flex lg:flex-col lg:gap-8 lg:self-start lg:pt-12">
              <div>
                {initialForm === 'maulkorbberatung' && (
                  <div
                    className="mx-auto mb-10 max-w-4xl border-t border-paper/30 lg:hidden"
                    aria-hidden="true"
                  />
                )}
                <p className="eyebrow mb-5 text-ivory">Kontakt</p>
                <h2 className="section-title" id="contact-title">
                  Lass uns <span className="text-sunshine">quatschen</span>
                </h2>
                <p className="mt-5 max-w-lg text-base leading-relaxed font-medium lg:text-lg">
                  Hast du Fragen oder möchtest du einen Termin vereinbaren? Ich freue mich auf deine
                  Nachricht!
                </p>
              </div>
              <div className="max-lg:order-last">
                <h3 className="text-xl font-bold">Direkter Kontakt</h3>
                <p className="mt-1 text-sm">Du kannst mich auch direkt erreichen</p>
                <div className="mt-4 flex flex-col items-start text-sm font-semibold sm:text-base">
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
                  <Link
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-3 hover:underline"
                  >
                    <InstagramIcon className="size-5" />
                    <span className="font-normal">Instagram</span>
                    {social.instagramHandle}
                  </Link>
                </div>
              </div>
            </div>
            <Card className="paper-card relative mt-5 min-w-0 self-center rounded-[2rem] border-0 text-foreground lg:col-start-2 lg:row-start-1">
              <span
                aria-hidden="true"
                className="tape tape-check pointer-events-none -top-4 left-[33%] h-10 w-[34%] -rotate-3"
              />
              <CardContent className="p-5 pt-9 sm:p-9">
                <ContactForms initialForm={initialForm} availability={availability} />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}
