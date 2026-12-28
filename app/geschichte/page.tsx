import { PhotoCollage } from '@/components/photo-viewer'
import { ProfilePage, profileMetadata } from '@/components/profile-page'
import michelle from '@/public/ueber_mich_michelle-plus-hunde.jpeg'
import waldweg from '@/public/pfoten/michelle-waldweg.webp'
import gassirunde from '@/public/pfoten/michelle-gassirunde.webp'

export const metadata = profileMetadata(
  'geschichte',
  'Michelle erzählt, welche Hunde sie geprägt haben und wie sie in Gevelsberg mit Pfotenpfadfinder ihre eigene Hundebetreuung gegründet hat.',
)

export default function Geschichte() {
  return (
    <ProfilePage page="geschichte">
      <div className="grid items-start gap-y-8 md:grid-cols-[44%_minmax(0,1fr)] md:gap-x-[6%]">
        <figure className="mx-auto w-full max-w-[25rem] md:top-[calc(var(--header-height)+2rem)] md:max-w-[30rem] md:[@media(min-height:765px)]:sticky">
          <PhotoCollage
            eager
            className="isolate aspect-[100/117]"
            sizes="auto, (min-width:1220px) 342px, (min-width:768px) 29vw, (min-width:450px) 288px, 66vw"
            photos={[
              {
                image: michelle,
                alt: 'Michelle mit drei Hunden im Wald',
                position: 'object-[50%_55%]',
                frame: 'left-[2%] top-[2%] z-1 h-[54%] w-[56%] -rotate-4 rounded-sm p-[1.45%]',
              },
              {
                image: waldweg,
                alt: 'Michelle geht mit einem braunen Hund auf einem Waldweg spazieren.',
                frame: 'right-[2%] top-[6.5%] h-[53%] w-[46%] rotate-[5deg] rounded-sm p-[1.45%]',
              },
              {
                image: gassirunde,
                alt: 'Michelle mit zwei Hunden auf einem sonnigen Waldweg.',
                frame:
                  'left-[14%] top-[51%] z-2 h-[47%] w-[74%] rotate-[2.5deg] rounded-sm p-[1.45%]',
              },
            ]}
          />
          <figcaption className="mt-4 text-center text-sm text-fern">
            <strong className="block font-gluten text-[1.65rem] leading-tight font-semibold">
              Michelle
            </strong>
            Gründerin von Pfotenpfadfinder
          </figcaption>
        </figure>
        <article className="leading-[1.8] text-pretty [&_h2]:text-[clamp(1.55rem,2.55vw,2rem)] [&_h2]:leading-[1.13] [&_h2]:font-bold [&_h2]:text-balance [&_h2]:text-fern [&_section_p]:mt-3.5 [&_section+section]:mt-10">
          <section>
            <h2>Meine Geschichte mit Hunden</h2>
            <p>
              Schon seit meiner Kindheit begleiten mich Hunde durchs Leben. In meiner Kindheit war
              es ein Border Collie/Australian Shepherd-Mix, der mich geprägt hat. Später zog eine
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
          </section>
          <section>
            <h2>Der Weg zur Selbstständigkeit</h2>
            <p>
              Beruflich arbeite ich als Medizinisch-Technische Laboratoriumsassistentin. Seit Januar
              2025 bin ich in Teilzeit, um mehr Raum für mein Herzensprojekt zu schaffen. Im Februar
              2025 habe ich den Schritt in die Selbstständigkeit gewagt und Pfotenpfadfinder
              gegründet – mit dem Ziel, Hunde und ihre Menschen zuverlässig, liebevoll und
              individuell zu unterstützen. Seit Januar 2026 bin ich zudem in Ausbildung zur
              Hundepsychologin und Hundetrainerin, um mein Wissen zu vertiefen und meine Arbeit noch
              professioneller gestalten zu können.
            </p>
          </section>
          <section>
            <h2>Meine Vision</h2>
            <p>
              Mein großer Traum ist es, eines Tages eine eigene Hundetagesstätte zu eröffnen – einen
              Ort, an dem jeder Hund sicher betreut wird und sich rundum wohlfühlen kann.
            </p>
          </section>
          <p className="mt-7 border-t border-fern/35 pt-7 font-gluten text-[clamp(1.32rem,2vw,1.62rem)] leading-snug font-semibold text-fern">
            Bis dahin begleite ich Dich und Deinen Vierbeiner gerne mit Herz, Geduld und Spaß beim
            Hundesitting.
          </p>
        </article>
      </div>
    </ProfilePage>
  )
}
