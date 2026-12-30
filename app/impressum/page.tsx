import type { Metadata } from 'next'
import { pageRobots } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'

const title = 'Impressum | Pfotenpfadfinder'
const description =
  'Impressum und Anbieterinformationen von Pfotenpfadfinder, Hundebetreuung in Gevelsberg.'
const images = [socialImage('imprint')]

export const metadata: Metadata = {
  robots: pageRobots,
  title: {
    absolute: title,
  },
  description,
  alternates: {
    canonical: `${SITE_DATA.url}/impressum`,
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: `${SITE_DATA.url}/impressum`,
    siteName: SITE_DATA.name,
    title,
    description,
    images,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images,
  },
}

export default function Impressum() {
  return (
    <div className="min-h-screen bg-background">
      <main id="main-content" tabIndex={-1} className="legal-page container">
        <div className="legal-copy">
          <h1>Impressum</h1>

          <div className="prose prose-lg max-w-none">
            <h2>Informationspflicht nach § 5 DDG</h2>

            <div className="mb-12 rounded-lg bg-accent/5 p-6">
              <p className="mb-2 font-semibold text-foreground">Pfotenpfadfinder</p>
              <p className="text-foreground/90">Michelle Wattenberg</p>
              <p className="text-foreground/90">Geerstraße 34</p>
              <p className="mb-4 text-foreground/90">58285 Gevelsberg</p>
            </div>

            <h2>Kontakt</h2>

            <div className="mb-12 rounded-lg bg-accent/5 p-6">
              <p className="text-foreground/90">
                Mobil:{' '}
                <a href="tel:+4915772199639" className="text-accent underline underline-offset-4">
                  0157 72199639
                </a>
              </p>
              <p className="text-foreground/90">
                E-Mail:{' '}
                <a
                  href="mailto:pfotenpfadfinder@gmail.com"
                  className="text-accent underline underline-offset-4"
                >
                  pfotenpfadfinder@gmail.com
                </a>
              </p>
            </div>

            <h2>Erlaubnis und Aufsichtsbehörde</h2>
            <p className="mb-4 text-foreground/90">
              Erlaubnis zum Betrieb einer Hundepension nach § 11 Abs. 1 Satz 1 Nr. 8 Buchstabe a
              Tierschutzgesetz.
            </p>
            <address className="mb-12 text-foreground/90 not-italic">
              Ennepe-Ruhr-Kreis
              <br />
              Veterinär- und Lebensmittelüberwachungsamt
              <br />
              Hauptstraße 92
              <br />
              58332 Schwelm
              <br />
              <a
                className="text-accent underline underline-offset-4"
                href="https://www.en-kreis.de/"
              >
                www.en-kreis.de
              </a>
            </address>

            <h2>Haftung für Inhalte und Links</h2>
            <p className="mb-6 text-foreground/90">
              Ich erstelle die Inhalte dieser Website mit Sorgfalt. Falls dir ein Fehler auffällt,
              freue ich mich über eine Nachricht.
            </p>
            <h3 className="mb-3 text-xl font-bold text-foreground">Haftung für Links</h3>
            <p className="mb-6 text-foreground/90">
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir
              keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
              übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt
              der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum
              Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der
              verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht
              zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend
              entfernen.
            </p>

            <h3 className="mb-3 text-xl font-bold text-foreground">Urheberrecht</h3>
            <p className="mb-12 text-foreground/90">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung
              und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien
              dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit
              die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die
              Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
              gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam
              werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von
              Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
