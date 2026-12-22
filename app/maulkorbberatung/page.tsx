import type { Metadata } from 'next'
import Link from 'next/link'
import { MuzzleFitGuide } from '@/components/muzzle-fit-guide'
import { MuzzlePrices } from '@/components/muzzle-prices'
import { ContactSection } from '@/components/contact-section'
import { ArrowDown, ArrowLeft, ChevronDown } from 'lucide-react'
import { MuzzleDog } from '@/components/muzzle-dog'
import { ScrollProgress } from '@/components/scroll-progress'
import { SkyToggle } from '@/components/sky-toggle'
import { Daisies, MeadowEdge } from '@/components/picnic'
import { DogDivider } from '@/components/trail-art'
import { pageRobots } from '@/lib/deploy-preview'
import { MUZZLE_PRICING, SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'

const title = 'Maulkorbberatung | Pfotenpfadfinder'
const description = `Individuelle Maulkorbberatung in Gevelsberg ab ${MUZZLE_PRICING.consultation} €. Michelle passt deinen Maulkorb an und bietet neue Maulkörbe ab ${MUZZLE_PRICING.muzzleFrom} € an.`
const url = SITE_DATA.url + '/maulkorbberatung'
const images = [socialImage('muzzle')]
export const metadata: Metadata = {
  robots: pageRobots,
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: SITE_DATA.name,
    locale: 'de_DE',
    type: 'website',
    images,
  },
  twitter: { card: 'summary_large_image', title, description, images },
}

const questions = [
  [
    'Wir suchen unseren ersten Maulkorb.',
    'Was habt ihr zusammen vor? Vielleicht steht die erste gemeinsame Zugreise an oder ihr wollt euch auf einen Tierarztbesuch vorbereiten. Mich interessiert, wann dein Hund seinen Korb tragen soll und wie er auf neue Dinge reagiert.',
  ],
  [
    'Wir haben schon einen Korb. Passt der überhaupt?',
    'Was beobachtest du, wenn dein Hund ihn trägt? Sitzt er beim Laufen anders als im Stehen? Ich möchte mit dir genau hinschauen, wie der Korb auf der Schnauze liegt und wie viel Platz dein Hund beim Hecheln hat.',
  ],
  [
    'Mein Hund dreht den Kopf weg, sobald er den Korb sieht.',
    'Was hat dein Hund mit dem Maulkorb schon erlebt? Und bis zu welchem Moment bleibt er entspannt? Genau da möchte ich mit euch ansetzen. Mir ist wichtig, dass ihr euch dafür Zeit nehmen könnt.',
  ],
  [
    'Was hilft dir bei meiner Anfrage?',
    'Schreib mir, wann dein Hund den Korb tragen soll und ob ihr schon einen ausprobiert habt. Sag mir auch gern, wenn dein Hund bei fremden Menschen Abstand braucht oder sich ungern am Kopf anfassen lässt. Trage im Formular alle vier Maße ein und lade je ein Foto von vorne, von oben und von der Seite hoch. Für die Anprobe sind euer bisheriger Korb und ein paar Lieblingsleckerlis hilfreich.',
  ],
  [
    'Was bringen Polster und Riemen?',
    'Das Nasenpolster macht die Auflage am Nasenrücken weicher. Der Nackenriemen hält den Korb hinter den Ohren. Der Kehlriemen gibt zusätzlichen Halt, damit dein Hund den Korb nicht so leicht nach vorne abstreifen kann. Ist der Korb zum Hecheln zu flach, helfen andere Riemen allein nicht weiter.',
  ],
  [
    'Hilft ein Fressschutz beim Spaziergang?',
    'Manche Hunde angeln sich selbst durch das Gitter noch einen Happen vom Boden. Ein Fressschutz erschwert ihnen das. Kleine Stücke können trotzdem durchkommen. Schau deshalb auch mit Fressschutz, was vor der Nase deines Hundes liegt.',
  ],
  [
    'Wie fange ich mit der Gewöhnung an?',
    'Halte den Korb ruhig hin und belohne schon ein neugieriges Schnuppern. Lass deinen Hund die Nase selbst hineinstecken. Die Riemen bleiben offen, bis er die Schnauze entspannt im Korb lässt. Übe dann erst die Bewegung der Riemen und später das kurze Schließen. Dreht er sich weg, gönn ihm eine Pause und fang beim nächsten Mal einen Schritt früher an.',
  ],
]

export default function Maulkorbberatung() {
  return (
    <main id="main-content" tabIndex={-1} className="overflow-clip">
      <ScrollProgress />
      <div className="container">
        <Link
          prefetch={false}
          href="/#warum-ich"
          className="my-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Zurück zur Hundebetreuung
        </Link>
        <div className="mx-auto grid max-w-6xl items-center gap-y-6 pt-2 pb-10 md:grid-cols-[1.2fr_1fr] md:gap-x-16 md:pt-5 lg:py-12">
          <div className="self-end">
            <p className="mb-4 inline-block -rotate-3 font-note text-3xl font-bold text-berry lg:text-4xl">
              In Gevelsberg
            </p>
            <h1
              aria-label="Maulkorbberatung"
              className="text-[clamp(2.4rem,14vw,5.8rem)] leading-[.93] font-extrabold tracking-[-.04em] md:text-[min(7.08vw,5.9rem)]"
            >
              Maulkorb&shy;
              <wbr />
              <span className="pen-mark text-fern">beratung</span>
            </h1>
          </div>
          <div className="self-start">
            <p className="copy max-w-lg">
              Kurze Schnauze, lange Nase, schmaler Kopf, breite Backen. Jeder Hund sieht anders aus.
              Und das macht die Suche nach einem passenden Maulkorb manchmal ganz schön knifflig.
            </p>
            <p className="copy mt-4 max-w-lg">
              Gemeinsam schauen wir, welcher Korb zu deinem Hund passt. Du kannst bei mir einen
              neuen Maulkorb kaufen oder euren vorhandenen Korb individuell anpassen lassen.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
              <a href="#preise" className="text-link">
                Zur Preisliste <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a href="#passform" className="text-link">
                Zur Passform <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="relative row-start-2 mx-auto aspect-[1.04] w-[76%] max-w-[17rem] md:col-start-2 md:row-span-2 md:row-start-1 md:w-full md:max-w-[25rem]">
            <svg
              viewBox="0 0 420 410"
              className="absolute inset-0 w-full -rotate-6 fill-petal"
              aria-hidden="true"
            >
              <path d="M94 85C45-8 168-23 184 45C215-36 325 14 288 79C371 0 434 109 365 146C458 148 427 254 378 249C449 308 350 389 305 329C336 418 220 432 200 369C146 445 70 392 94 322C-7 367-35 239 49 237C-24 220-7 108 77 146Q23 88 94 85Z" />
            </svg>
            <MuzzleDog className="absolute top-[10%] -left-[3%] w-[112%]" />
            <SkyToggle className="-top-[5%] right-0 w-[25%] rotate-6" />
            <Daisies className="picnic-flowers absolute bottom-[13%] -left-[10%] w-[22%]" />
          </div>
        </div>
      </div>
      <MeadowEdge />
      <MuzzlePrices />
      <MuzzleFitGuide />
      <DogDivider className="mt-0 bg-background text-meadow" />
      <section
        className="-mt-px bg-meadow pt-16 pb-6 text-paper md:pt-24"
        id="faq"
        aria-labelledby="questions-title"
      >
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h2 id="questions-title" className="section-title mb-9">
              Kommt dir das bekannt vor?
            </h2>
            {questions.map(([question, answer]) => (
              <details
                key={question}
                className="group border-t border-paper/40 last-of-type:border-b"
              >
                <summary className="flex list-none items-center justify-between gap-5 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown
                    className="size-6 shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="max-w-[65ch] pb-6 leading-relaxed">{answer}</p>
              </details>
            ))}
            <Link
              prefetch={false}
              href="/#einblicke"
              className="mt-12 inline-flex min-h-11 items-center gap-3 font-semibold hover:underline"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
              Zum Fotoalbum
            </Link>
          </div>
        </div>
      </section>
      <ContactSection initialForm="maulkorbberatung" />
    </main>
  )
}
