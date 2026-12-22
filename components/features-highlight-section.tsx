import { Sparkles, Heart, Home, ShieldCheck, Cross, Settings, Handshake, Bell } from 'lucide-react'
import { SleepyDog } from '@/components/dog-illustrations'
import Image from 'next/image'
import sofa from '@/public/pfoten/sofa.webp'
import urlaub from '@/public/pfoten/urlaub.webp'
import { Daisy } from '@/components/trail-art'
import { cn } from '@/lib/utils'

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
      title: 'Wie Zuhause',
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
        'Ich betreue höchstens zwei bis drei Hunde gleichzeitig. Auf Wunsch hat dein Hund mich ganz für sich.',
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
      className="relative overflow-clip bg-secondary pt-12 pb-20 md:pt-14 md:pb-28"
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
          Was meinen Service ausmacht
        </h2>
        <p className="copy mt-4 text-center">
          Darauf lege ich bei der Hundebetreuung besonders viel Wert
        </p>
        <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 items-start gap-9 sm:grid-cols-2 md:mt-16 lg:grid-cols-[1fr_.85fr_1fr] lg:gap-x-[3%]">
          <div className="relative order-1 mx-auto my-6 w-full max-w-[25rem] self-center pt-[min(17%,5rem)] sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-4 lg:row-start-1">
            <div className="print relative mx-auto aspect-[1.07] w-[82%] rotate-[7deg] p-[3.5%]">
              <div className="relative size-full">
                <Image
                  src={sofa}
                  placeholder="blur"
                  alt="Zwei müde Hunde lassen die Nasen über die Sofakante hängen"
                  fill
                  sizes="auto, 340px"
                  className="object-cover object-[50%_42%]"
                />
              </div>
              <span className="tape" aria-hidden="true" />
              <SleepyDog className="absolute bottom-[94%] -left-[4%] w-[67%] -rotate-3" />
            </div>
            <div className="print relative mx-auto -mt-[10%] aspect-square w-[78%] -translate-x-[5%] -rotate-[8deg] p-[3.5%]">
              <div className="relative size-full">
                <Image
                  src={urlaub}
                  placeholder="blur"
                  alt="Ein Hund legt den Kopf auf ein Knie, ein zweiter ruht auf dem Sofa"
                  fill
                  sizes="auto, 320px"
                  className="object-cover object-[50%_65%]"
                />
              </div>
              <Daisy className="absolute -top-[14%] -right-[13%] w-[33%] rotate-6" />
            </div>
          </div>
          {features.map(({ icon: Icon, title, description }, i) => (
            <article key={title} className={cn('flex items-start gap-4', i >= 4 && 'order-2')}>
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
    </section>
  )
}
