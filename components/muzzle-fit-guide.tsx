import { MuzzleDog } from '@/components/muzzle-dog'

const fitPoints = [
  {
    label: 'Augen und Nase',
    description:
      'Der Blick bleibt frei. Die Nasenspitze stößt vorne nicht ans Gitter und das Polster liegt auf dem Nasenrücken, ohne zu drücken.',
    x: 357,
    y: 44,
    arrow: 'M344 72Q328 87 328 115M317 101L328 115L338 100',
  },
  {
    label: 'Platz zum Hecheln',
    description:
      'Dein Hund kann das Maul zum Hecheln weit öffnen und mit dem Korb trinken. Wie viel Platz er dafür braucht, siehst du erst, wenn er hechelt.',
    x: 451,
    y: 310,
    arrow: 'M422 320Q385 337 362 303M362 320L362 303L379 307',
  },
  {
    label: 'Halt in Bewegung',
    description:
      'Der Korb bleibt beim Schnüffeln an seinem Platz. Dein Hund kann ihn nicht abstreifen und die Riemen scheuern nicht hinter den Ohren.',
    x: 47,
    y: 181,
    arrow: 'M47 151Q50 109 100 109M86 98L100 109L87 122',
  },
] as const

function FitDrawing() {
  return (
    <div aria-hidden="true" className="ink-drawing relative mx-auto w-full max-w-[31rem] text-ink">
      <MuzzleDog className="h-auto w-full" />
      <svg
        viewBox="0 0 500 360"
        className="pointer-events-none absolute inset-0 size-full"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {fitPoints.map(({ label, arrow, x, y }, index) => (
          <g key={label}>
            <path d={arrow} strokeWidth="3.4" />
            <circle className="fill-honey" cx={x} cy={y} r="23" strokeWidth="3.2" />
            <text
              className="fill-ink font-gluten text-[29px] font-extrabold"
              textAnchor="middle"
              stroke="none"
              x={x}
              y={y + 10}
            >
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
    </div>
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
