import { PageSection } from '@/components/page-section'
import { Sparkles, Heart, Home, ShieldCheck, Cross, Settings, Handshake, Bell } from 'lucide-react'
import { ResponsiveImage } from '@/components/responsive-image'
import { cn } from '@/lib/utils'
import sofa from '@/public/pfoten/sofa.webp'
import freunde from '@/public/pfoten/freunde.webp'
import urlaub from '@/public/pfoten/urlaub.webp'

const moments = [
  {
    photo: sofa,
    alt: 'Zwei Hunde lassen die Köpfe über den Sofarand hängen.',
    position: 'object-[50%_57%]',
  },
  {
    photo: freunde,
    alt: 'Ein schwarzer und ein braun-weißer Hund sitzen nebeneinander im Wald.',
    position: 'object-center',
  },
  {
    photo: urlaub,
    alt: 'Ein brauner Hund legt den Kopf auf ein Knie. Dahinter liegt ein weißer Hund auf dem Sofa.',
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
      title: 'Erlaubnis zur Hundebetreuung',
      description:
        'Der Ennepe-Ruhr-Kreis hat mir den Betrieb einer Hundepension nach § 11 TierSchG erlaubt. Für die Betreuung habe ich eine Betriebshaftpflichtversicherung.',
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
        'Ich betreue bis zu drei Hunde gleichzeitig. Auf Wunsch hat dein Hund mich ganz für sich.',
    },
    {
      icon: Handshake,
      title: 'Persönliches Kennenlernen',
      description:
        'Vor der ersten Betreuung gehen wir gemeinsam in Gevelsberg spazieren. So lernen wir uns in Ruhe kennen und schauen, ob die Chemie stimmt.',
    },
    {
      icon: Bell,
      title: 'Regelmäßige Updates',
      description:
        'Ich schicke dir Fotos per WhatsApp. So siehst du, wie es deinem Vierbeiner geht.',
    },
  ]

  return (
    <PageSection
      id="warum-ich"
      paws="right"
      headingId="care-title"
      tone="sage"
      title={
        <>
          Was mir bei der <span>Betreuung</span> wichtig ist
        </>
      }
    >
      <div className="grid grid-cols-3 gap-3 sm:gap-7 lg:gap-8">
        {moments.map(({ photo, alt, position }) => (
          <div
            className="print relative aspect-[.78] -rotate-2 rounded-sm p-1 last:rotate-2 even:rotate-1 sm:aspect-square sm:p-2"
            key={photo.src}
          >
            <div className="relative size-full">
              <ResponsiveImage
                src={photo}
                alt={alt}
                fill
                sizes="auto, (min-width: 1856px) 400px, (min-width: 1280px) 350px, 28vw"
                placeholder="blur"
                className={cn('rounded-xs object-cover', position)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-(--heading-gap) grid gap-(--block-gap) lg:gap-x-16 @2xl/section:grid-cols-2">
        {features.map(({ icon: Icon, title, description }, i) => (
          <article key={title} className="flex items-start gap-4">
            <span
              className={cn(
                'trail-marker size-11 sm:size-12',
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
              <p className="text-base leading-relaxed text-pretty wrap-anywhere">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </PageSection>
  )
}
