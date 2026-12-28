import type { Metadata } from 'next'
import Link from 'next/link'
import { MuzzleFitGuide } from '@/components/muzzle-fit-guide'
import { MuzzlePrices } from '@/components/muzzle-prices'
import { ContactSection } from '@/components/contact-section'
import { ArrowDown, ArrowLeft, ChevronDown } from 'lucide-react'
import { MuzzleDog } from '@/components/muzzle-dog'
import { MuzzleVideo } from '@/components/muzzle-video'
import { ServiceIntro } from '@/components/service-intro'
import { ScrollProgress } from '@/components/scroll-progress'
import { SkyToggle } from '@/components/sky-toggle'
import { Daisies, MeadowEdge } from '@/components/meadow-edge'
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
      <ServiceIntro
        title="Maulkorb"
        accent="beratung"
        artworkClassName="mt-6 max-w-[min(76vw,38svh,22rem)] md:mt-3 md:w-[85%] md:max-w-[24rem]"
        artwork={
          <>
            <MuzzleVideo />
            <MuzzleDog className="ink-drawing pointer-events-none absolute -top-[11%] -left-[12%] w-[34%] -rotate-6" />
            <SkyToggle className="-top-[7%] -right-[9%] w-[20%] rotate-6" />
            <Daisies className="meadow-flowers pointer-events-none absolute right-[-14%] bottom-[25%] w-[17%]" />
          </>
        }
      >
        <p className="copy max-w-lg">
          Wir probieren gemeinsam verschiedene Modelle an und schauen, welcher Maulkorb zu deinem
          Hund passt. Du kannst bei mir einen neuen Korb kaufen oder euren bisherigen anpassen
          lassen.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
          <a href="#preise" className="text-link">
            Zur Preisliste <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <a href="#passform" className="text-link">
            Zur Passform <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <a href="#messanleitung" className="text-link">
            Zur Messanleitung <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </ServiceIntro>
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
