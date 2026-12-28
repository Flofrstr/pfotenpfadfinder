import Image from 'next/image'
import michelle from '@/public/ueber_mich_michelle-plus-hunde.jpeg'
import { ArrowDown, Plus } from 'lucide-react'
import { HeartSketch, ScoutBadge } from '@/components/trail-art'
import { PhotoCollage } from '@/components/photo-viewer'
import waldweg from '@/public/pfoten/michelle-waldweg.webp'
import gassirunde from '@/public/pfoten/michelle-gassirunde.webp'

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
        <h2 id="about-title" className="section-title text-center">
          Über mich
        </h2>
        <div className="mx-auto mt-6 grid max-w-6xl items-start gap-y-8 md:mt-14 md:grid-cols-[.8fr_1.2fr] md:gap-x-[7%]">
          <div className="mx-auto w-full max-w-xl text-center md:col-start-2 md:row-start-1 md:text-left lg:pt-6 xl:pt-10">
            <p className="font-note text-[clamp(1.8rem,3vw,2.5rem)] leading-tight font-bold text-balance text-fern">
              Ich bin Michelle, 25 Jahre alt und Gründerin von Pfotenpfadfinder.
            </p>
            <p className="copy mt-4">
              Bei mir zu Hause in Gevelsberg betreue ich höchstens drei Hunde gleichzeitig. Bevor
              dein Hund zum ersten Mal bei mir bleibt, lernen wir uns bei einer gemeinsamen
              Gassirunde kennen.
            </p>
            <a href="#qualifikationen" className="text-link mt-2 text-sm text-fern">
              Zu meinen Qualifikationen <ArrowDown aria-hidden="true" className="size-4" />
            </a>
            <Story />
          </div>
          <div className="relative mx-auto mt-4 w-[94%] max-w-md md:sticky md:top-32 md:col-start-1 md:row-start-1 md:mt-0">
            <div className="print relative mx-auto w-[94%] -rotate-3 p-[3.6%]">
              <picture className="relative block aspect-[.98] overflow-hidden">
                {process.env.NETLIFY === 'true' && (
                  <source type="image/avif" srcSet={portraitSources} sizes={portraitSizes} />
                )}
                <Image
                  src={michelle}
                  placeholder="blur"
                  alt="Michelle sitzt mit drei Hunden auf einem Baumstamm im Wald."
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
          </div>
        </div>
      </div>
    </section>
  )
}

function Story() {
  return (
    <details
      id="geschichte"
      className="group mt-3 scroll-mt-4 border-y border-foreground/25 text-left"
    >
      <summary className="flex list-none items-center justify-between gap-4 py-4 font-bold hover:text-accent sm:text-xl [&::-webkit-details-marker]:hidden">
        Meine Geschichte
        <Plus
          aria-hidden="true"
          className="size-6 shrink-0 text-accent group-open:rotate-45 motion-safe:transition-transform"
        />
      </summary>
      <div className="space-y-9 pt-3 pb-7">
        {/* Geschichte */}
        <div>
          <h3 className="mb-3 font-gluten text-[clamp(1.6rem,2.2vw,2.15rem)] leading-tight font-bold text-fern">
            Meine Geschichte mit Hunden
          </h3>
          <div className="space-y-4 text-[1rem] leading-[1.8] lg:text-[1.04rem]">
            <p>
              Schon seit meiner Kindheit begleiten mich Hunde durchs Leben. Besonders geprägt hat
              mich unser Border Collie/Australian Shepherd-Mix. Später zog eine
              Bracke-Mischlingsdame aus dem russischen Tierschutz bei meinen Eltern ein, die bis
              heute Teil unserer Familie ist. Sie hat in mir den Wunsch geweckt, Hunde besser zu
              verstehen, ihr Verhalten zu ergründen und Wege zu finden, wie wir Menschen ihnen den
              Alltag erleichtern können.
            </p>
            <p>
              Während meiner Ausbildung zur Medizinisch-Technischen Laboratoriumsassistentin
              (2019–2022) durfte ich gemeinsam mit meinem Freund regelmäßig auf den Border Collie
              seiner Schwester aufpassen. Diese Erfahrung hat mir so viel Freude und Lebensenergie
              geschenkt, dass ich beschloss, meine Leidenschaft auch anderen Hunden und ihren
              Besitzern zur Verfügung zu stellen – sei es beim Gassigehen oder beim Hundesitting.
            </p>
          </div>
        </div>

        <PhotoCollage
          className="mx-auto aspect-[1.88] w-[96%]"
          sizes="auto, (min-width: 1280px) 350px, (min-width: 768px) 32vw, 56vw"
          photos={[
            {
              image: waldweg,
              alt: 'Michelle geht mit einem braunen Hund auf einem Waldweg spazieren.',
              frame: 'left-0 top-0 h-full w-[41%] -rotate-3',
            },
            {
              image: gassirunde,
              alt: 'Michelle mit zwei Hunden auf einem sonnigen Waldweg.',
              frame: 'right-0 top-[7%] h-[87%] w-[62%] rotate-3',
            },
          ]}
        />
        {/* Selbstständigkeit */}
        <div>
          <h3 className="mb-3 font-gluten text-[clamp(1.6rem,2.2vw,2.15rem)] leading-tight font-bold text-fern">
            Der Weg zur Selbstständigkeit
          </h3>
          <div className="space-y-4 text-[1rem] leading-[1.8] lg:text-[1.04rem]">
            <p>
              Beruflich arbeite ich als Medizinisch-Technische Laboratoriumsassistentin. Seit Januar
              2025 bin ich in Teilzeit, um mehr Raum für mein Herzensprojekt zu schaffen. Im Februar
              2025 habe ich den Schritt in die Selbstständigkeit gewagt und Pfotenpfadfinder
              gegründet – mit dem Ziel, Hunde und ihre Menschen zuverlässig, liebevoll und
              individuell zu unterstützen. Seitdem bilde ich mich regelmäßig weiter. Im Januar 2026
              habe ich meine Ausbildung zur Hundepsychologin und Hundetrainerin begonnen, um mein
              Wissen zu vertiefen und meine Arbeit noch professioneller gestalten zu können.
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
              Mein großer Traum ist es, eines Tages eine eigene Hundetagesstätte zu eröffnen – einen
              Ort, an dem jeder Hund sicher betreut wird und sich rundum wohlfühlen kann.
            </p>
          </div>
        </div>

        <p className="border-t border-foreground/25 pt-7 font-note text-3xl leading-tight font-semibold lg:text-4xl">
          Bis dahin begleite ich dich und deinen Vierbeiner gerne mit Herz, Geduld und Spaß beim
          Hundesitting.
        </p>
      </div>
    </details>
  )
}
