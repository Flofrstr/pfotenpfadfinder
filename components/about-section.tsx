import { PageSection } from '@/components/page-section'
import { ResponsiveImage } from '@/components/responsive-image'
import michelle from '@/public/ueber_mich_michelle-plus-hunde.jpeg'
import { ArrowDown, Plus } from 'lucide-react'
import { PhotoCollage } from '@/components/photo-viewer'
import waldweg from '@/public/pfoten/michelle-waldweg.webp'
import gassirunde from '@/public/pfoten/michelle-gassirunde.webp'

export function AboutSection() {
  return (
    <PageSection
      id="about"
      headingId="about-title"
      tone="sage"
      title="Über mich"
      portrait={
        <div className="paper-card relative mx-auto aspect-square w-full max-w-[28.5rem] overflow-hidden rounded-xl border-[6px] border-paper md:sticky md:top-32 md:self-start">
          <ResponsiveImage
            src={michelle}
            placeholder="blur"
            alt="Michelle sitzt mit drei Hunden auf einem Baumstamm im Wald."
            fill
            sizes="auto, (min-width: 1152px) 444px, (min-width: 768px) 39vw, (min-width: 510px) 444px, 88vw"
            className="object-cover object-[center_55%]"
          />
        </div>
      }
    >
      <div className="copy space-y-3">
        <p>Ich bin Michelle, 25 Jahre alt und Gründerin von Pfotenpfadfinder.</p>
        <p>
          In Gevelsberg betreue ich höchstens drei Hunde gleichzeitig. Bevor dein Hund zum ersten
          Mal bei mir bleibt, lernen wir uns bei einer gemeinsamen Gassirunde kennen.
        </p>
      </div>
      <a
        href="#qualifikationen"
        className="mt-5 flex min-h-12 items-center justify-between gap-3 border-t border-foreground/20 py-3 font-semibold text-fern hover:text-accent"
      >
        Zu meinen Qualifikationen <ArrowDown aria-hidden="true" className="size-5 shrink-0" />
      </a>
      <Story />
    </PageSection>
  )
}

function Story() {
  return (
    <details id="geschichte" className="group scroll-mt-4 border-y border-foreground/20 text-left">
      <summary className="flex min-h-12 list-none items-center justify-between gap-3 py-3 font-semibold text-fern hover:text-accent [&::-webkit-details-marker]:hidden">
        Zu meiner Geschichte
        <Plus
          aria-hidden="true"
          className="size-5 shrink-0 group-open:rotate-45 motion-safe:transition-transform"
        />
      </summary>
      <div className="space-y-9 pt-3 pb-7">
        {/* Geschichte */}
        <div>
          <h3 className="subheading mb-3 text-fern">Meine Geschichte mit Hunden</h3>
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
          <h3 className="subheading mb-3 text-fern">Der Weg zur Selbstständigkeit</h3>
          <div className="space-y-4 text-[1rem] leading-[1.8] lg:text-[1.04rem]">
            <p>
              Beruflich arbeite ich als Medizinisch-Technische Laboratoriumsassistentin. Seit Januar
              2025 bin ich in Teilzeit, um mehr Raum für mein Herzensprojekt zu schaffen. Im Februar
              2025 habe ich den Schritt in die Selbstständigkeit gewagt und Pfotenpfadfinder
              gegründet – mit dem Ziel, Hunde und ihre Menschen zuverlässig, liebevoll und
              individuell zu unterstützen. Seit Januar 2026 bin ich zudem in Ausbildung zur
              Hundepsychologin und Hundetrainerin, um mein Wissen zu vertiefen und meine Arbeit noch
              professioneller gestalten zu können.
            </p>
          </div>
        </div>

        {/* Vision */}
        <div>
          <h3 className="subheading mb-3 text-fern">Meine Vision</h3>
          <div className="space-y-4 text-[1rem] leading-[1.8] lg:text-[1.04rem]">
            <p>
              Mein großer Traum ist es, eines Tages eine eigene Hundetagesstätte zu eröffnen – einen
              Ort, an dem jeder Hund sicher betreut wird und sich rundum wohlfühlen kann.
            </p>
          </div>
        </div>

        <p className="copy border-t border-foreground/20 pt-6">
          Bis dahin begleite ich dich und deinen Vierbeiner gerne mit Herz, Geduld und Spaß beim
          Hundesitting.
        </p>
      </div>
    </details>
  )
}
