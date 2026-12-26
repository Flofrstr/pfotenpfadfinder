import { TrailScout } from '@/components/dog-illustrations'
import Image from 'next/image'
import michelle from '@/public/ueber_mich_michelle-plus-hunde.jpeg'
import { ArrowDown } from 'lucide-react'
import { HeartSketch, ScoutBadge } from '@/components/trail-art'

const portraitSizes =
  'auto, (min-width: 1280px) 360px, (min-width: 768px) 30vw, (min-width: 480px) 392px, 78vw'
const portraitSources = [256, 320, 384, 480, michelle.width]
  .map(
    width =>
      `/.netlify/images?url=${encodeURIComponent(michelle.src)}&w=${width}&fm=avif&q=50 ${width}w`,
  )
  .join(', ')

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative -mt-px overflow-clip bg-grass pt-12 text-foreground md:pt-16"
    >
      <div className="container">
        <div className="mx-auto mb-14 max-w-5xl text-center md:mb-20">
          <h2 id="about-title" className="section-title">
            Über mich
          </h2>
          <p className="mt-4 font-note text-[clamp(1.8rem,3vw,2.7rem)] leading-tight font-bold text-balance text-fern">
            Hallo liebe Hundemami&apos;s und Hundepapi&apos;s{' '}
            <HeartSketch className="inline-block w-[1em] rotate-12 align-middle text-berry" />
          </p>
          <p className="mt-3 font-medium text-balance lg:text-lg">
            Ich bin Michelle, 25 Jahre alt und Gründerin von Pfotenpfadfinder.
          </p>
          <a href="#qualifikationen" className="text-link mt-2 text-sm text-fern">
            Zu meinen Qualifikationen <ArrowDown aria-hidden="true" className="size-4" />
          </a>
        </div>
        <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-[7%]">
          <div className="relative mx-auto w-[94%] max-w-md md:sticky md:top-32 md:mb-12">
            <div className="print relative mx-auto w-[94%] -rotate-3 p-[3.6%]">
              <picture className="relative block aspect-[.98] overflow-hidden">
                {process.env.NETLIFY === 'true' && (
                  <source type="image/avif" srcSet={portraitSources} sizes={portraitSizes} />
                )}
                <Image
                  src={michelle}
                  placeholder="blur"
                  alt="Frau mit Brille sitzt auf Baumstamm im Wald mit drei Hunden"
                  fill
                  sizes={portraitSizes}
                  fetchPriority="low"
                  className="object-cover object-[center_55%]"
                />
              </picture>
              <span className="tape tape-check" aria-hidden="true" />
              <ScoutBadge />
              <p className="flex items-center justify-center gap-2 pt-3 pr-[10%] font-note text-[clamp(1.45rem,6.2vw,2.1rem)] font-bold md:text-[min(2.6vw,2.12rem)]">
                Mit Herz &amp; Pfote <HeartSketch className="w-[1em] rotate-[7deg]" />
              </p>
            </div>
            <dl className="@container mt-12 flex items-start justify-between gap-2 text-center text-xs lg:text-sm">
              {[
                ['Gegründet', '2025'],
                ['Jahre alt', '25'],
                ['stetig in Weiterbildung', 'Seit 2025'],
              ].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse gap-1">
                  <dt className="text-balance">{label}</dt>
                  <dd className="font-gluten text-[clamp(1.25rem,8.5cqi,2.45rem)] leading-none font-extrabold whitespace-nowrap text-fern">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <TrailScout className="mx-auto mt-10 w-[80%] max-w-[21rem] md:mt-16" />
            <p className="mt-1 text-center font-note text-[1.4rem] leading-tight font-bold text-fern">
              Tipp auf den Dackel für sein Foto!
            </p>
          </div>
          <div className="space-y-9">
            {/* Geschichte */}
            <div>
              <h3 className="mb-3 font-gluten text-[clamp(1.6rem,2.2vw,2.15rem)] leading-tight font-bold text-fern">
                Meine Geschichte mit Hunden
              </h3>
              <div className="space-y-4 text-[1rem] leading-[1.8] lg:text-[1.04rem]">
                <p>
                  Schon seit meiner Kindheit begleiten mich Hunde durchs Leben. In meiner Kindheit
                  war es ein Border Collie/Australian Shepherd-Mix, der mich geprägt hat. Später zog
                  eine Bracke-Mischlingsdame aus dem russischen Tierschutz bei meinen Eltern ein,
                  die bis heute Teil unserer Familie ist. Sie hat in mir den Wunsch geweckt, Hunde
                  besser zu verstehen, ihr Verhalten zu ergründen und Wege zu finden, wie wir
                  Menschen ihnen den Alltag erleichtern können.
                </p>
                <p>
                  Während meiner Ausbildung zur Medizinisch-Technischen Laboratoriumsassistentin
                  (2019–2022) durfte ich gemeinsam mit meinem Freund regelmäßig auf den Border
                  Collie seiner Schwester aufpassen. Diese Erfahrung hat mir so viel Freude und
                  Lebensenergie geschenkt, dass ich beschloss, meine Leidenschaft auch anderen
                  Hunden und ihren Besitzern zur Verfügung zu stellen – sei es beim Gassigehen oder
                  beim Hundesitting.
                </p>
              </div>
            </div>

            {/* Selbstständigkeit */}
            <div>
              <h3 className="mb-3 font-gluten text-[clamp(1.6rem,2.2vw,2.15rem)] leading-tight font-bold text-fern">
                Der Weg zur Selbstständigkeit
              </h3>
              <div className="space-y-4 text-[1rem] leading-[1.8] lg:text-[1.04rem]">
                <p>
                  Beruflich arbeite ich als Medizinisch-Technische Laboratoriumsassistentin. Seit
                  Januar 2025 bin ich in Teilzeit, um mehr Raum für mein Herzensprojekt zu schaffen.
                  Im Februar 2025 habe ich den Schritt in die Selbstständigkeit gewagt und
                  Pfotenpfadfinder gegründet – mit dem Ziel, Hunde und ihre Menschen zuverlässig,
                  liebevoll und individuell zu unterstützen. Seit Januar 2026 bin ich zudem in
                  Ausbildung zur Hundepsychologin und Hundetrainerin, um mein Wissen zu vertiefen
                  und meine Arbeit noch professioneller gestalten zu können.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div>
              <h3 className="mb-3 font-gluten text-[clamp(1.6rem,2.2vw,2.15rem)] leading-tight font-bold text-fern">
                Meine Vision
              </h3>
              <div className="space-y-4 text-[1rem] leading-[1.8] lg:text-[1.04rem]">
                <p>
                  Mein großer Traum ist es, eines Tages eine eigene Hundetagesstätte zu eröffnen –
                  einen Ort, an dem jeder Hund sicher betreut wird und sich rundum wohlfühlen kann.
                </p>
              </div>
            </div>

            <p className="border-t border-foreground/25 pt-7 font-note text-3xl leading-tight font-semibold lg:text-4xl">
              Bis dahin begleite ich Dich und Deinen Vierbeiner gerne mit Herz, Geduld und Spaß beim
              Hundesitting.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
