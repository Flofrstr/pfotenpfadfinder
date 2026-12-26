import { BookOpen, GraduationCap, HeartPulse, PawPrint, ShieldCheck } from 'lucide-react'
import { ScoutLogoDrawing } from '@/components/brand'
import { cn } from '@/lib/utils'

// Keep the originals private. The operating permit is separate from the theory exam.
const qualifications = [
  {
    title: 'Erste Hilfe am Hund',
    detail: 'Lehrgang mit vier Unterrichtseinheiten',
    person: 'Geleitet von Thomas Grethe',
    provider: 'DRK Kreisverband Wuppertal',
    date: '2024-10',
    icon: HeartPulse,
    color: 'bg-petal -rotate-6',
  },
  {
    title: 'Sachkunde für große Hunde',
    detail: 'Nach § 11 Landeshundegesetz NRW',
    person: 'Tierärztin Yvonne Hehlke',
    provider: 'Im Auftrag der Tierärztekammer Westfalen-Lippe',
    date: '2025-01',
    icon: PawPrint,
    color: 'bg-sage rotate-6',
  },
  {
    title: 'Sachkunde Hundehaltung',
    detail: 'Theoretische Prüfung bestanden (§ 11 TierSchG)',
    person: 'Seminar mit Susanne Ronneberg',
    provider: 'Kölner Hunde-Akademie',
    date: '2025-03',
    icon: GraduationCap,
    color: 'bg-honey -rotate-6',
  },
  {
    title: 'Erlaubnis zum Betrieb einer Hundepension',
    detail: 'Nach § 11 Abs. 1 Nr. 8 Buchstabe a TierSchG',
    provider: 'Ennepe-Ruhr-Kreis',
    datePrefix: 'Erstmals erteilt im',
    date: '2025-05',
    icon: ShieldCheck,
    color: 'bg-sand rotate-6',
  },
  {
    title: 'Laufende Ausbildung zur Hundepsychologin und Hundetrainerin',
    datePrefix: 'Seit',
    date: '2026-01',
    icon: BookOpen,
    color: 'bg-petal -rotate-6',
  },
]

const courses = [
  {
    title: 'Mehrhundehaltung – Stolpersteine und Lösungen',
    format: 'Online-Seminar',
    instructors: 'Sarah Kopmann',
    provider: 'KOSMOS',
    date: '2025-09',
  },
  {
    title: 'Frustrationstoleranz – starke Nerven, weniger Stress',
    format: 'Webinar-Aufzeichnung',
    instructors: 'Maren Grote',
    provider: 'KOSMOS',
    date: '2026-02',
  },
  {
    title: 'Angsthunden wirklich helfen!',
    format: 'Fachwebinar',
    instructors: 'Jörg Ziemer',
    provider: 'Ziemer & Falke',
    date: '2026-02',
  },
  {
    title: 'Dogwalking Details',
    format: 'Webinar',
    instructors: 'Theresa Möhn und Marielle Mertins',
    date: '2026-02',
  },
  {
    title: 'Erfolgreich eine Hundepension führen – Von der Leidenschaft zum Beruf',
    format: 'Online-Seminar',
    instructors: 'Marion Lindhof',
    provider: 'Ziemer & Falke',
    date: '2026-07',
  },
  {
    title: 'How to Maulkorb',
    instructors: 'Tina Werner',
    date: '2026-08',
  },
  {
    title: 'Von Hund zu Hund – Ausdrucksverhalten und Kommunikation',
    format: 'Workshop und Webinar',
    instructors: 'Theresa Möhn und Clara Wolf',
    provider: 'Let the Dogs Out & Wolfshunde',
    date: '2026-10',
  },
  {
    title: 'Dogwalking Details',
    format: 'Praxisworkshop (12 Stunden)',
    instructors: 'Theresa Möhn und Marielle Mertins',
    startDate: '2026-10',
    date: '2026-11',
  },
]

const month = new Intl.DateTimeFormat('de-DE', { month: 'long', timeZone: 'UTC' })
const monthYear = new Intl.DateTimeFormat('de-DE', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

interface CourseDateProps {
  date: string
  startDate?: string
  prefix?: string
}

function CourseDate({ date, startDate, prefix }: CourseDateProps) {
  return (
    <span className="font-medium whitespace-nowrap text-fern">
      {prefix && `${prefix} `}
      {startDate && (
        <>
          <time dateTime={startDate}>{month.format(new Date(startDate))}</time>/
        </>
      )}
      <time dateTime={date}>{monthYear.format(new Date(date))}</time>
    </span>
  )
}

function ReadingScout() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 230 138"
      className="ink-drawing mx-auto mt-5 w-36 text-ink lg:w-44"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
    >
      <path d="M14 128q88 3 202-1" className="stroke-coat-silver" />
      <path
        d="M30 90Q76 86 115 102Q150 84 201 90L209 124Q159 117 115 132Q76 118 21 124Z"
        className="fill-sage"
      />
      <path
        d="M34 84Q81 78 115 100Q154 78 196 85L202 117Q151 111 115 126Q81 111 29 117Z"
        className="fill-paper"
      />
      <path d="M115 100v26m-75-16q32-3 50 3m46 2q20-8 51-6" className="stroke-coat-silver" />
      <path d="M151 109l12-1 2 24-6-4-6 5Z" className="fill-petal" />
      <g transform="translate(62 1)" strokeWidth="2.45">
        <ScoutLogoDrawing />
      </g>
      <path d="M42 67l-10-4m17-5-7-10m146 14 9-7m-6 16 13-2" />
    </svg>
  )
}

export function QualificationsSection() {
  return (
    <section
      id="qualifikationen"
      aria-labelledby="qualifications-title"
      className="overflow-clip bg-grass pt-14 md:pt-20"
    >
      <div className="container">
        <h2
          id="qualifications-title"
          className="section-title text-center max-sm:text-[min(9.2vw,2.4rem)]"
        >
          Meine <span className="pen-mark text-fern">Qualifikationen</span>
        </h2>
        <div className="paper-card relative mx-auto mt-9 grid max-w-6xl rounded-3xl border border-foreground/10 bg-card md:mt-12 md:grid-cols-2">
          <div className="flex flex-col px-5 pt-7 sm:px-9 sm:pt-10 md:border-r md:border-dashed md:border-foreground/25 md:pb-6 lg:px-12">
            <h3 className="font-gluten text-[clamp(1.35rem,5.75vw,1.65rem)] leading-tight font-bold text-balance text-fern sm:text-3xl">
              Erlaubnis &amp; Weiteres
            </h3>
            <ul className="mt-6 flex grow flex-col justify-between gap-6">
              {qualifications.map(
                ({ title, detail, person, provider, date, datePrefix, icon: Icon, color }) => (
                  <li
                    key={title}
                    className="grid grid-cols-[auto_1fr] items-center gap-x-3 sm:gap-x-4"
                  >
                    <span
                      className={cn(
                        'grid size-9 shrink-0 place-items-center rounded-full text-ink sm:size-11 lg:row-span-3 lg:self-start',
                        color,
                      )}
                    >
                      <Icon aria-hidden="true" className="size-5 sm:size-6" />
                    </span>
                    <h4 className="leading-snug font-bold text-pretty">{title}</h4>
                    {detail && (
                      <p className="mt-1 text-sm leading-relaxed text-pretty max-lg:col-span-2 lg:col-start-2">
                        {detail}
                        {person && <span className="block">{person}</span>}
                      </p>
                    )}
                    <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground max-lg:col-span-2 lg:col-start-2">
                      {provider && <span className="block">{provider}</span>}
                      <CourseDate date={date} prefix={datePrefix} />
                    </p>
                  </li>
                ),
              )}
            </ul>
            <div className="mt-auto">
              <ReadingScout />
            </div>
          </div>
          <div className="relative px-5 py-7 max-md:mt-5 max-md:border-t max-md:border-dashed max-md:border-foreground/25 sm:px-9 sm:py-10 lg:px-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 1254 1254"
              className="pointer-events-none absolute -top-3 right-1 size-22 rotate-6 select-none sm:-top-6 sm:right-3 sm:size-30 md:-top-10 md:right-0 lg:-top-14 lg:right-3 lg:size-37"
            >
              <defs>
                <clipPath id="rucksack">
                  <path
                    clipRule="evenodd"
                    d="M303 324C210 257 262 103 388 105L467 106Q511 86 560 107L702 102Q749 74 793 94C923 70 970 220 893 301C945 344 967 430 913 474L939 616Q970 681 937 730Q951 828 940 933C1094 874 1200 1117 1045 1175Q976 1202 910 1165C851 1255 712 1234 678 1122L486 1134Q435 1141 398 1120Q240 1136 230 980C62 874 61 526 275 398Q275 345 303 324ZM251 550C193 640 181 759 232 833Z"
                  />
                </clipPath>
              </defs>
              <image
                href="/illustrationen/rucksack.webp"
                width="1254"
                height="1254"
                clipPath="url(#rucksack)"
              />
            </svg>
            <h3 className="pr-20 font-gluten text-[clamp(1.35rem,5.75vw,1.65rem)] leading-tight font-bold text-balance text-fern sm:pr-24 sm:text-3xl md:pr-20 lg:pr-28">
              Seminare &amp; Workshops
            </h3>
            <ul className="mt-6 divide-y divide-foreground/15">
              {courses.map(({ title, format, instructors, provider, date, startDate }) => (
                <li key={`${date}-${title}`} className="py-3 first:pt-0 last:pb-0">
                  <h4 className="leading-snug font-bold text-pretty">{title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-pretty">
                    {format ? `${format} mit` : 'Mit'} {instructors}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">
                    {provider && `${provider} · `}
                    <CourseDate date={date} startDate={startDate} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <svg
        viewBox="0 0 1440 67"
        preserveAspectRatio="none"
        className="relative top-px mt-10 h-10 w-full fill-background md:h-16"
        aria-hidden="true"
      >
        <path d="M0 25C305 100 492 -20 846 19S1205 78 1440 5V73H0Z" />
      </svg>
    </section>
  )
}
