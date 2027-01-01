import { PageSection } from '@/components/page-section'
import { MuzzleMeasurementSheet } from '@/components/muzzle-measurement-sheet'
import { ResponsiveImage } from '@/components/responsive-image'
import { ArrowDown, Download } from 'lucide-react'
import { contactFields } from '@/components/contact-form-fields'
import nasenpolster from '@/public/pfoten/nasenpolster.webp'

const fitPoints = [
  {
    label: 'Augen und Nase',
    description:
      'Der Blick bleibt frei. Die Nasenspitze stößt vorne nicht ans Gitter und das Polster liegt auf dem Nasenrücken, ohne zu drücken.',
  },
  {
    label: 'Platz zum Hecheln',
    description:
      'Dein Hund kann das Maul zum Hecheln weit öffnen und mit dem Korb trinken. Wie viel Platz er dafür braucht, siehst du erst, wenn er hechelt.',
  },
  {
    label: 'Halt in Bewegung',
    description:
      'Der Korb bleibt beim Schnüffeln an seinem Platz. Dein Hund kann ihn nicht abstreifen und die Riemen scheuern nicht hinter den Ohren.',
  },
] as const

const measures = contactFields('maulkorbberatung').filter(field => field.measurement)

export function MuzzleFitGuide() {
  return (
    <>
      <PageSection
        id="messanleitung"
        paws="right"
        headingId="measure-heading"
        title={<span>Messanleitung</span>}
        intro="Mit diesen vier Maßen kann ich passende Modelle für die Anprobe aussuchen. Du brauchst ein Lineal und ein weiches Maßband."
      >
        <div className="grid items-start gap-(--block-gap) @2xl/section:grid-cols-[1.1fr_1fr] @2xl/section:gap-x-[7%]">
          <MuzzleMeasurementSheet />
          <div>
            <ol className="space-y-6 leading-relaxed text-pretty">
              {measures.map(({ name, label, measurement }, index) => (
                <li className="relative pl-[3.4rem]" key={name}>
                  <span
                    aria-hidden="true"
                    className="trail-marker absolute top-0 left-0 size-10 bg-sunshine font-bold"
                  >
                    {index + 1}
                  </span>
                  <h3 className="mb-1 font-bold">{label}</h3>
                  {measurement}
                </li>
              ))}
            </ol>
            <p className="mt-6 leading-relaxed text-pretty">
              Miss jedes Maß zweimal und trage die Werte in Zentimetern ohne Zugaben ein. Für die
              Anfrage brauche ich außerdem je ein Foto von vorne, von oben und von der Seite.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 text-sm sm:text-base">
              <a className="text-link text-fern" href="#masse">
                Maße eintragen <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a
                className="text-link"
                href="/messanleitung/Pfotenpfadfinder-Messanleitung-Maulkorb.pdf"
                download
              >
                Messanleitung als PDF herunterladen{' '}
                <Download className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </PageSection>
      <PageSection
        id="passform"
        headingId="fit-heading"
        tone="sage"
        title={
          <>
            Sitzt der <span>Maulkorb</span> richtig?
          </>
        }
        intro="Auch zwei Hunde derselben Rasse können unterschiedliche Körbe brauchen. Entscheidend sind die Länge und Breite der Schnauze und wie weit dein Hund sein Maul öffnet."
      >
        <div className="grid items-center gap-(--block-gap) @2xl/section:grid-cols-[.9fr_1.1fr] @2xl/section:gap-x-[7%]">
          <div className="print relative mx-auto aspect-[1.14] w-[94%] max-w-[25rem] -rotate-2 rounded-sm p-2.5 lg:max-w-[31rem] @2xl/section:aspect-[.95]">
            <div className="relative size-full">
              <ResponsiveImage
                src={nasenpolster}
                alt="Ein brauner Hund trägt einen Drahtmaulkorb mit orangefarbenem Nasenpolster."
                placeholder="blur"
                sizes="auto, (min-width: 1600px) 476px, (min-width: 768px) 35vw, 82vw"
                fill
                className="rounded-xs object-cover object-[50%_64%]"
              />
            </div>
            <span className="tape tape-check" aria-hidden="true" />
          </div>
          <ol className="divide-y divide-foreground/20">
            {fitPoints.map(({ label, description }, i) => (
              <li key={label} className="py-6 first:pt-0 last:pb-0">
                <h3 className="subheading flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="trail-marker size-10 bg-sunshine text-base font-bold"
                  >
                    {i + 1}
                  </span>
                  {label}
                </h3>
                <p className="mt-3 leading-relaxed text-pretty text-foreground/90">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </PageSection>
    </>
  )
}
