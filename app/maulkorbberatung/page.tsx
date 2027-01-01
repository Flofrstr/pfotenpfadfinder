import type { Metadata } from 'next'
import Link from 'next/link'
import { MuzzleFitGuide } from '@/components/muzzle-fit-guide'
import { MuzzlePrices } from '@/components/muzzle-prices'
import { ContactSection } from '@/components/contact-section'
import { ArrowDown, ArrowLeft } from 'lucide-react'
import { FAQSection } from '@/components/faq-section'
import { Daisies } from '@/components/meadow-edge'
import { MuzzleVideo } from '@/components/muzzle-video'
import { ScrollProgress } from '@/components/scroll-progress'
import { ServiceIntro } from '@/components/service-intro'
import { Button } from '@/components/ui/button'
import { pageRobots } from '@/lib/deploy-preview'
import { MUZZLE_PRICING, SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'

const title = 'Maulkorbberatung in Gevelsberg | Pfotenpfadfinder'
const description = `Individuelle Maulkorbberatung ab ${MUZZLE_PRICING.consultation} €. Michelle passt deinen Maulkorb an und bietet neue Maulkörbe ab ${MUZZLE_PRICING.muzzleFrom} € an.`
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

const questions: [string, string][] = [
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
        badge="muzzle"
        title="Maulkorbberatung"
        artworkClassName="max-w-[min(75vw,39svh,22rem)] @2xl/intro:w-[85%] @2xl/intro:max-w-[clamp(22rem,55svh,30rem)]"
        artwork={
          <>
            <MuzzleVideo />
            <Daisies className="meadow-flowers pointer-events-none absolute -right-[10%] bottom-[14%] w-[14%]" />
          </>
        }
      >
        <p className="copy max-w-lg">
          Gemeinsam finden wir einen Maulkorb, der zu deinem Hund passt. Wir probieren verschiedene
          Modelle an oder schauen, wie sich euer bisheriger Korb anpassen lässt.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 min-[24rem]:mt-7 min-[24rem]:gap-y-3 lg:gap-x-6">
          <Button asChild size="lg" className="max-lg:px-3">
            <a href="#preise">
              Preise ansehen <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </Button>
          <a href="#messanleitung" className="text-link max-lg:text-sm">
            Zur Messanleitung <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </ServiceIntro>
      <MuzzlePrices />
      <MuzzleFitGuide />
      <FAQSection questions={questions}>
        <Link prefetch={false} href="/#einblicke" className="text-link mt-(--block-gap) text-fern">
          <ArrowLeft className="size-5" aria-hidden="true" />
          Zum Fotoalbum
        </Link>
      </FAQSection>
      <ContactSection initialForm="maulkorbberatung" />
    </main>
  )
}
