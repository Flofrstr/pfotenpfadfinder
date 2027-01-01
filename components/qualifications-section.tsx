import { PageSection } from '@/components/page-section'
import { Backpack } from '@/components/backpack-badges'
import { BookOpen, GraduationCap, HeartPulse, Award, ShieldCheck } from 'lucide-react'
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
    icon: Award,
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
    datePrefix: 'Bescheid aus',
    date: '2025-08',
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
    provider: 'Let the Dogs Out & Mittehunde',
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
    format: 'Online-Workshop',
    instructors: 'Tina Werner',
    provider: 'Dog around the Blog',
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
    provider: 'Let the Dogs Out & Mittehunde',
    startDate: '2026-10',
    date: '2026-11',
  },
  {
    title: 'Hundekontakt planvoll zusammenstellen',
    format: 'Online-Seminar',
    instructors: 'Alexander Schillack',
    provider: 'Underdogs',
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

export function QualificationsSection() {
  return (
    <PageSection
      id="qualifikationen"
      paws="right"
      headingId="qualifications-title"
      tone="sage"
      title={
        <>
          Meine <span>Qualifikationen</span>
        </>
      }
    >
      <div className="paper-card field-notes relative grid rounded-xl border border-foreground/10 bg-card @2xl/section:grid-cols-2">
        <div className="flex flex-col px-5 pt-7 sm:px-9 sm:pt-10 @2xl/section:border-r @2xl/section:border-foreground/15 @2xl/section:px-6 @2xl/section:pb-10 @4xl/section:px-12">
          <h3 className="subheading text-balance text-fern">Erlaubnis &amp; Weiteres</h3>
          <ul className="mt-8 flex grow flex-col justify-between gap-8">
            {qualifications.map(
              ({ title, detail, person, provider, date, datePrefix, icon: Icon, color }) => (
                <li
                  key={title}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 sm:gap-x-4"
                >
                  <span
                    className={cn(
                      'trail-marker size-10 sm:size-11 @4xl/section:row-span-3 @4xl/section:self-start',
                      color,
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5 sm:size-6" />
                  </span>
                  <h4 className="leading-snug font-bold text-pretty">{title}</h4>
                  {detail && (
                    <p className="mt-1 text-sm leading-relaxed text-pretty @max-4xl/section:col-span-2 @4xl/section:col-start-2">
                      {detail}
                      {person && <span className="block">{person}</span>}
                    </p>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground @max-4xl/section:col-span-2 @4xl/section:col-start-2">
                    {provider && <span className="block">{provider}</span>}
                    <CourseDate date={date} prefix={datePrefix} />
                  </p>
                </li>
              ),
            )}
          </ul>
        </div>
        <div className="relative px-5 py-7 sm:px-9 sm:py-10 @max-2xl/section:mt-10 @max-2xl/section:border-t @max-2xl/section:border-dashed @max-2xl/section:border-foreground/25 @2xl/section:px-6 @4xl/section:px-12">
          <Backpack />
          <h3 className="subheading pr-24 text-balance text-fern sm:pr-28 @2xl/section:pr-24 @4xl/section:pr-32">
            Seminare &amp; Workshops
          </h3>
          <ul className="mt-8 divide-y divide-foreground/15 @4xl/section:mt-10">
            {courses.map(({ title, format, instructors, provider, date, startDate }) => (
              <li key={`${date}-${title}`} className="py-5 first:pt-0 last:pb-0">
                <h4 className="leading-snug font-bold text-pretty">{title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-pretty">
                  {format} mit {instructors}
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
    </PageSection>
  )
}
