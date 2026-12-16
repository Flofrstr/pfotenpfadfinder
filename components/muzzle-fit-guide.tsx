import { useId } from 'react'
import { InkTexture } from '@/components/brand'
import { MuzzleDrawing } from '@/components/muzzle-dog'

const fitPoints = [
  {
    label: 'Augen und Nase',
    description:
      'Der Blick bleibt frei. Die Nasenspitze stößt vorne nicht ans Gitter und das Polster liegt auf dem Nasenrücken, ohne zu drücken.',
    x: 357,
    y: 44,
    arrow: 'M347 73Q335 88 337 111M326 99L337 112L345 97',
  },
  {
    label: 'Platz zum Hecheln',
    description:
      'Dein Hund kann das Maul zum Hecheln weit öffnen und mit dem Korb trinken. Wie viel Platz er dafür braucht, siehst du erst, wenn er hechelt.',
    x: 451,
    y: 303,
    arrow: 'M421 310Q390 323 369 292M369 308L368 291L384 293',
  },
  {
    label: 'Halt in Bewegung',
    description:
      'Der Korb bleibt beim Schnüffeln an seinem Platz. Dein Hund kann ihn nicht abstreifen und die Riemen scheuern nicht hinter den Ohren.',
    x: 47,
    y: 181,
    arrow: 'M47 151Q50 112 96 111M82 100L97 111L85 124',
  },
] as const

function FitDrawing() {
  const ink = useId()
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 500 360"
      className="ink-drawing mx-auto w-full max-w-[31rem] text-ink"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <InkTexture id={ink} large />
      <g filter={`url(#${ink})`}>
        <MuzzleDrawing panting />
        {fitPoints.map(point => (
          <g key={point.label}>
            <path d={point.arrow} strokeWidth="3.4" />
            <circle className="fill-honey" cx={point.x} cy={point.y} r="23" strokeWidth="3.2" />
          </g>
        ))}
      </g>
      {fitPoints.map((point, index) => (
        <text
          key={point.label}
          className="fill-ink font-gluten text-[29px] font-extrabold"
          textAnchor="middle"
          stroke="none"
          x={point.x}
          y={point.y + 10}
        >
          {index + 1}
        </text>
      ))}
    </svg>
  )
}

export function MuzzleFitGuide() {
  return (
    <section
      className="bg-background pt-14 pb-9 md:pt-22 md:pb-10"
      aria-labelledby="fit-heading"
      id="passform"
    >
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <h2
            className="section-title text-center max-sm:text-[clamp(2rem,8.5vw,2.4rem)]"
            id="fit-heading"
          >
            Sitzt der Maulkorb richtig?
          </h2>
          <p className="copy mx-auto mt-4 max-w-[60ch] text-center">
            Auch zwei Hunde derselben Rasse können unterschiedliche Körbe brauchen. Entscheidend
            sind die Länge und Breite der Schnauze und wie weit dein Hund sein Maul öffnet.
          </p>
          <div className="mt-7 grid items-center gap-8 md:mt-10 md:grid-cols-[.95fr_1.05fr] md:gap-[5%]">
            <FitDrawing />
            <ol className="space-y-6">
              {fitPoints.map(({ label, description }, i) => (
                <li className="flex items-start gap-4" key={label}>
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-honey pt-1 font-gluten text-xl leading-none font-extrabold text-ink"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-gluten text-[1.4rem] leading-tight font-bold sm:text-2xl">
                      {label}
                    </h3>
                    <p className="mt-1 text-[.975rem] leading-relaxed font-medium text-pretty text-foreground/90 sm:text-base">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
