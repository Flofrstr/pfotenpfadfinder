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
      title: 'Sauberes Umfeld',
      description:
        'Hygiene hat bei mir höchste Priorität. Dein Hund wird in einem sauberen, gepflegten Zuhause betreut.',
    },
    {
      title: 'Familiäres Umfeld',
      description:
        'Dein Vierbeiner wird Teil unserer Familie und nimmt aktiv an unserem Alltag teil – wie ein eigenes Familienmitglied.',
    },
    {
      title: 'Wie zu Hause',
      description:
        'Auf die Couch? Ins Bett? Was dein Hund zuhause darf, darf er auch bei mir. So fällt ihm das Einleben leichter.',
    },
    {
      title: 'Veterinäramt geprüft',
      description:
        'Zertifiziert nach §11 Abs.1 Nr. 3, 5, 8a Tierschutzgesetz und vollumfänglich versichert durch eine Betriebshaftpflichtversicherung.',
    },
    {
      title: 'Erste Hilfe geschult',
      description:
        'Im Notfall weiß ich, was zu tun ist. Ich bin in Erster Hilfe für Hunde geschult und habe alle Kontaktdaten griffbereit – inklusive eurer Tierarzt-Nummer und Notfallkontakt.',
    },
    {
      title: 'Individuelle Betreuung',
      description:
        'Ich betreue höchstens drei Hunde gleichzeitig. Auf Wunsch hat dein Hund mich ganz für sich.',
    },
    {
      title: 'Persönliches Kennenlernen',
      description:
        'Vor der ersten Betreuung lernen wir uns in Ruhe kennen – damit du sicher sein kannst, dass die Chemie stimmt.',
    },
    {
      title: 'Regelmäßige Updates',
      description:
        'Ich schicke dir Fotos per WhatsApp. So siehst du, wie es deinem Vierbeiner geht.',
    },
  ]

  return (
    <section id="warum-ich" aria-labelledby="care-title" className="container py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="section-title text-center" id="care-title">
          Was mir bei der <span className="text-fern">Betreuung</span> wichtig ist
        </h2>
        <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-5 md:mt-12">
          {moments.map(({ photo, alt, position }) => (
            <div
              className="relative aspect-[.78] overflow-hidden rounded-xl sm:aspect-square"
              key={photo.src}
            >
              <Image
                src={photo}
                alt={alt}
                fill
                sizes="auto, (min-width: 1280px) 372px, 30vw"
                placeholder="blur"
                className={cn('object-cover', position)}
              />
            </div>
          ))}
        </div>
        <div className="mt-7 grid gap-x-16 sm:grid-cols-2">
          {features.map(({ title, description }) => (
            <article key={title} className="border-b border-foreground/15 py-5">
              <h3 className="mb-2 text-lg font-bold text-fern">{title}</h3>
              <p className="text-[.96rem] leading-relaxed text-pretty">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
