import { PageSection } from '@/components/page-section'
import michelle from '@/public/ueber_mich_michelle-plus-hunde.jpeg'
import { ArrowDown } from 'lucide-react'
import { PhotoCollage } from '@/components/photo-viewer'
import { Button } from '@/components/ui/button'
import waldweg from '@/public/pfoten/michelle-waldweg.webp'
import gassirunde from '@/public/pfoten/michelle-gassirunde.webp'
import { SunRays } from '@/components/trail-art'

function WalkPhotos() {
  return (
    <div className="relative mx-auto w-full max-w-[36rem] @2xl/section:sticky @2xl/section:top-32 @2xl/section:max-w-[clamp(25rem,106svh_-_10rem,43rem)] @2xl/section:self-start">
      <PhotoCollage
        className="aspect-[1.14] @4xl/section:aspect-[1.06]"
        sizes="auto, (min-width: 1440px) 460px, (min-width: 768px) 31vw, (min-width: 625px) 400px, 62vw"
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
              'right-[3%] top-[3%] h-[48%] w-[34%] rotate-[6deg] rounded-sm lg:w-[36%] [&_img]:rounded-xs',
          },
          {
            image: gassirunde,
            alt: 'Michelle kniet zwischen zwei Hunden auf einem sonnigen Waldweg.',
            // The landscape original needs extra width to fill this almost square frame.
            sizes:
              '(min-width: 1440px) 352px, (min-width: 768px) 23vw, (min-width: 640px) 288px, 42vw',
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
      paws="left"
      headingId="about-title"
      tone="sage"
      title={
        <span className="relative inline-block">
          Über mich
          <SunRays />
        </span>
      }
      portrait={<WalkPhotos />}
    >
      <div className="copy space-y-4">
        <p className="text-[1.1em] leading-relaxed text-foreground">
          <strong>Ich bin Michelle,</strong> Gründerin von Pfotenpfadfinder.
        </p>
        <p>
          In Gevelsberg betreue ich bis zu drei Hunde gleichzeitig. Bevor dein Hund zum ersten Mal
          bei mir bleibt, lernen wir uns bei einer gemeinsamen Gassirunde kennen.
        </p>
      </div>
      <Story />
      <Button asChild size="lg" className="mt-7">
        <a href="#qualifikationen">
          Zu meinen Qualifikationen <ArrowDown aria-hidden="true" />
        </a>
      </Button>
    </PageSection>
  )
}

function Story() {
  return (
    <div id="geschichte" className="mt-9 scroll-mt-4 space-y-9 text-pretty wrap-anywhere">
      {/* Geschichte */}
      <div>
        <h3 className="subheading mb-3 text-fern">Meine Geschichte mit Hunden</h3>
        <div className="space-y-4 text-[1rem] leading-[1.8] lg:text-[1.04rem]">
          <p>
            Schon seit meiner Kindheit begleiten mich Hunde durchs Leben. Besonders geprägt hat mich
            unser Border Collie/Australian Shepherd-Mix. Später zog eine Bracke-Mischlingsdame aus
            dem russischen Tierschutz bei meinen Eltern ein, die bis heute Teil unserer Familie ist.
            Sie hat in mir den Wunsch geweckt, Hunde besser zu verstehen, ihr Verhalten zu ergründen
            und Wege zu finden, wie wir Menschen ihnen den Alltag erleichtern können.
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
            2025 habe ich den Schritt in die Selbstständigkeit gewagt und Pfotenpfadfinder gegründet
            – mit dem Ziel, Hunde und ihre Menschen zuverlässig, liebevoll und individuell zu
            unterstützen. Seit Januar 2026 bin ich zudem in Ausbildung zur Hundepsychologin und
            Hundetrainerin, um mein Wissen zu vertiefen und meine Arbeit noch professioneller
            gestalten zu können.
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
  )
}
