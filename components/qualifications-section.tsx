import { BookOpen, GraduationCap, HeartPulse, PawPrint, ShieldCheck } from 'lucide-react'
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
    <span className="font-semibold text-fern">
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

export function QualificationsSection() {
  return (
    <div className="grid rounded-[1.3rem] border bg-card text-pretty min-[59rem]:grid-cols-2 [&_h2]:text-[clamp(1.25rem,5.5vw,1.65rem)] [&_h2]:leading-[1.13] [&_h2]:font-bold [&_h2]:text-balance [&_h2]:text-fern md:[&_h2]:text-[clamp(1.55rem,2.55vw,2rem)] [&_h3]:leading-snug [&_h3]:font-bold [&_p]:mt-1 [&_p]:text-[.91rem] [&_p]:leading-relaxed">
      <div className="px-4 py-6 md:p-[clamp(1.4rem,3.4vw,3rem)]">
        <h2>Erlaubnis &amp; Weiteres</h2>
        <ul className="mt-6 divide-y">
          {qualifications.map(
            ({ title, detail, person, provider, date, datePrefix, icon: Icon, color }) => (
              <li
                key={title}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2.5 py-4 first:pt-0 last:pb-0 md:items-start md:gap-x-4"
              >
                <span
                  className={cn(
                    'grid size-8.5 place-items-center self-start rounded-full text-ink md:row-span-3 md:size-10.5',
                    color,
                  )}
                >
                  <Icon aria-hidden="true" className="size-5 md:size-6" />
                </span>
                <h3>{title}</h3>
                {detail && (
                  <p className="max-md:col-span-2 md:col-start-2">
                    {detail}
                    {person && <span className="block">{person}</span>}
                  </p>
                )}
                <p className="text-muted-foreground max-md:col-span-2 md:col-start-2">
                  {provider && <span className="block">{provider}</span>}
                  <CourseDate date={date} prefix={datePrefix} />
                </p>
              </li>
            ),
          )}
        </ul>
      </div>
      <div className="relative border-dashed px-4 py-6 max-[59rem]:mt-6 max-[59rem]:border-t md:p-[clamp(1.4rem,3.4vw,3rem)] min-[59rem]:border-l">
        <svg
          aria-hidden="true"
          viewBox="0 0 1254 1254"
          className="pointer-events-none absolute -top-8 right-[.6%] w-[clamp(6.7rem,30vw,7.6rem)] rotate-[5deg] select-none md:top-[clamp(-3.35rem,-3.9vw,-2.7rem)] md:w-[clamp(8.15rem,12.5vw,10.6rem)]"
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
        <h2 className="min-h-14 pr-[clamp(5.3rem,24vw,6.45rem)] md:min-h-17 md:pr-28 min-[59rem]:min-h-[clamp(2.95rem,3.8vw,3.5rem)] min-[59rem]:pr-[clamp(5.65rem,9vw,8.15rem)]">
          Seminare &amp; Workshops
        </h2>
        <ul className="mt-6 divide-y">
          {courses.map(({ title, format, instructors, provider, date, startDate }) => (
            <li key={`${date}-${title}`} className="py-4 first:pt-0 last:pb-0">
              <h3>{title}</h3>
              <p>
                {format ? `${format} mit` : 'Mit'} {instructors}
              </p>
              <p className="text-muted-foreground">
                {provider && `${provider} · `}
                <CourseDate date={date} startDate={startDate} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
