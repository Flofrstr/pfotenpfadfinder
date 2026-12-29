import { PageSection } from '@/components/page-section'
import michelle from '@/public/ueber_mich_michelle-plus-hunde.jpeg'
import { ArrowDown, ChevronDown } from 'lucide-react'
import { PhotoCollage } from '@/components/photo-viewer'
import { Button } from '@/components/ui/button'
import waldweg from '@/public/pfoten/michelle-waldweg.webp'
import gassirunde from '@/public/pfoten/michelle-gassirunde.webp'
import { TrailMargins } from '@/components/trail-art'

function WalkPhotos() {
  return (
    <div className="relative mx-auto w-full max-w-[36rem] md:sticky md:top-32 md:self-center md:group-has-[details[open]]/profile:self-start">
      <PhotoCollage
        className="aspect-[1.14]"
        sizes="auto, (min-width: 1280px) 415px, (min-width: 768px) 32vw, (min-width: 625px) 400px, 62vw"
        photos={[
          {
            image: michelle,
            alt: 'Michelle sitzt mit drei Hunden auf einem Baumstamm im Wald.',
            frame:
              'left-[1.5%] top-[4%] h-[92%] w-[68%] -rotate-[2.5deg] rounded-sm [&_img]:rounded-xs',
            position: 'object-[center_55%]',
          },
          {
            image: waldweg,
            alt: 'Michelle geht mit einem braunen Hund auf einem Waldweg spazieren.',
            frame:
              'right-[3%] top-[3%] h-[48%] w-[34%] rotate-[6deg] rounded-sm [&_img]:rounded-xs',
          },
          {
            image: gassirunde,
            alt: 'Michelle mit zwei Hunden auf einem sonnigen Waldweg.',
            frame:
              'right-[1%] bottom-[4%] h-[40%] w-[39%] rotate-[3deg] rounded-sm [&_img]:rounded-xs',
          },
        ]}
      />
    </div>
  )
}

export function AboutSection() {
  return (
    <PageSection
      id="about"
      headingId="about-title"
      tone="sage"
      title={
        <span className="relative inline-block">
          Über mich
          <svg
            aria-hidden="true"
            viewBox="0 0 52 49"
            className="absolute -top-[.31em] -right-[.81em] w-[.76em] fill-honey"
          >
            <path d="M4 28C1 28 3 19 6 6Q8 1 11 3T8 25Q7 29 4 28ZM17 33C14 31 22 22 35 12Q41 9 40 14L21 33Q18 35 17 33ZM25 45C23 41 36 38 47 37Q52 39 48 42Q28 48 25 45Z" />
          </svg>
        </span>
      }
      portrait={
        <>
          <TrailMargins />
          <WalkPhotos />
        </>
      }
    >
      <div className="copy space-y-4">
        <p className="text-[1.1em] leading-relaxed text-foreground">
          <strong>Ich bin Michelle,</strong> 25 Jahre alt und Gründerin von Pfotenpfadfinder.
        </p>
        <p>
          In Gevelsberg betreue ich höchstens drei Hunde gleichzeitig. Bevor dein Hund zum ersten
          Mal bei mir bleibt, lernen wir uns bei einer gemeinsamen Gassirunde kennen.
        </p>
      </div>
      <div className="mt-7 flow-root">
        <Button asChild size="lg" className="float-left mr-3 mb-2 sm:mr-6">
          <a href="#qualifikationen">
            Zu meinen Qualifikationen <ArrowDown aria-hidden="true" />
          </a>
        </Button>
        <Story />
      </div>
    </PageSection>
  )
}

function Story() {
  return (
    <details id="geschichte" className="group scroll-mt-4 text-left">
      <summary className="inline-flex min-h-11 list-none items-center gap-2 text-[.94rem] font-semibold text-fern hover:text-accent sm:min-h-12 [&::-webkit-details-marker]:hidden">
        Zu meiner Geschichte
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform"
        />
      </summary>
      <div className="clear-both space-y-9 pt-7">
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
