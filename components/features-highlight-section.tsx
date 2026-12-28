import { Sparkles, Heart, Home, ShieldCheck, Cross, Settings, Handshake, Bell } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import sofa from '@/public/pfoten/sofa.webp'
import freunde from '@/public/pfoten/freunde.webp'
import urlaub from '@/public/pfoten/urlaub.webp'

const moments = [
  {
    photo: sofa,
    alt: 'Zwei Hunde ruhen nebeneinander im Hundebett.',
    position: 'object-[50%_57%]',
  },
  {
    photo: freunde,
    alt: 'Zwei Hunde machen auf einem sonnigen Waldweg eine Pause.',
    position: 'object-center',
  },
  {
    photo: urlaub,
    alt: 'Ein Hund legt den Kopf auf ein Knie, ein zweiter schläft auf dem Sofa.',
    position: 'object-[50%_66%]',
  },
]

export function FeaturesHighlightSection() {
  const features = [
    {
      icon: Sparkles,
      title: 'Sauberes Umfeld',
      description:
        'Hygiene hat bei mir höchste Priorität. Dein Hund wird in einem sauberen, gepflegten Zuhause betreut.',
    },
    {
      icon: Heart,
      title: 'Familiäres Umfeld',
      description:
        'Dein Vierbeiner wird Teil unserer Familie und nimmt aktiv an unserem Alltag teil – wie ein eigenes Familienmitglied.',
    },
    {
      icon: Home,
      title: 'Wie zu Hause',
      description:
        'Auf die Couch? Ins Bett? Was dein Hund zuhause darf, darf er auch bei mir. So fällt ihm das Einleben leichter.',
    },
    {
      icon: ShieldCheck,
      title: 'Veterinäramt geprüft',
      description:
        'Zertifiziert nach §11 Abs.1 Nr. 3, 5, 8a Tierschutzgesetz und vollumfänglich versichert durch eine Betriebshaftpflichtversicherung.',
    },
    {
      icon: Cross,
      title: 'Erste Hilfe geschult',
      description:
        'Im Notfall weiß ich, was zu tun ist. Ich bin in Erster Hilfe für Hunde geschult und habe alle Kontaktdaten griffbereit – inklusive eurer Tierarzt-Nummer und Notfallkontakt.',
    },
    {
      icon: Settings,
      title: 'Individuelle Betreuung',
      description:
        'Ich betreue höchstens drei Hunde gleichzeitig. Auf Wunsch hat dein Hund mich ganz für sich.',
    },
    {
      icon: Handshake,
      title: 'Persönliches Kennenlernen',
      description:
        'Vor der ersten Betreuung lernen wir uns in Ruhe kennen – damit du sicher sein kannst, dass die Chemie stimmt.',
    },
    {
      icon: Bell,
      title: 'Regelmäßige Updates',
      description:
        'Ich schicke dir Fotos per WhatsApp. So siehst du, wie es deinem Vierbeiner geht.',
    },
  ]

  return (
    <section
      id="warum-ich"
      aria-labelledby="care-title"
      className="relative overflow-clip bg-secondary pt-12 pb-16 md:pt-14 md:pb-20"
    >
      <svg
        viewBox="0 0 1200 58"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 -top-px h-10 w-full fill-background md:h-14"
      >
        <path d="M0 -6H1200V52Q1130 60 1080 28C940 -42 813 70 582 39C292 0 218 101 0 24Z" />
      </svg>
      <div className="container pt-12">
        <h2 className="section-title text-center" id="care-title">
          Was mir bei der <span className="pen-mark">Betreuung</span> wichtig ist
        </h2>
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-3 gap-2 sm:gap-5 md:mt-12">
          {moments.map(({ photo, alt, position }) => (
            <div
              className="print relative aspect-[.78] -rotate-2 p-1 last:rotate-2 even:rotate-1 sm:aspect-square sm:p-2"
              key={photo.src}
            >
              <div className="relative size-full">
                <Image
                  src={photo}
                  alt={alt}
                  fill
                  sizes="auto, (min-width: 1024px) 270px, 30vw"
                  placeholder="blur"
                  className={cn('object-cover', position)}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-8 sm:grid-cols-2 md:mt-14 lg:gap-x-16">
          {features.map(({ icon: Icon, title, description }, i) => (
            <article key={title} className="flex items-start gap-4">
              <span
                className={cn(
                  'grid size-12 shrink-0 place-items-center rounded-[39%_61%_55%_45%/58%_44%_56%_42%] text-ink',
                  [
                    '-rotate-[8deg] bg-petal',
                    'rotate-6 bg-honey',
                    'rotate-3 bg-sage',
                    '-rotate-6 bg-sand',
                  ][i % 4],
                )}
              >
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="mb-2 text-base leading-tight font-bold sm:text-lg">{title}</h3>
                <p className="text-[.94rem] leading-relaxed text-pretty wrap-anywhere">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <svg
        viewBox="0 0 1200 52"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-8 w-full fill-background md:h-12"
      >
        <path d="M0 22C211 85 277 -31 565 23S1011 -8 1200 23V56H0Z" />
      </svg>
    </section>
  )
}
