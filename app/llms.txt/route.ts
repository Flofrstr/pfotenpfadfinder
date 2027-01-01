import { CARE_REPEAT_VISIT, MUZZLE_PRICING, SITE_DATA } from '@/lib/site-data'

export const dynamic = 'force-static'

const euro = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: SITE_DATA.pricing.currency,
})

function formatEuro(amount: number) {
  return euro.format(amount)
}

function createLlmsText(): string {
  const { pricing, availability } = SITE_DATA

  return `# ${SITE_DATA.name} – Hundebetreuung und Maulkorbberatung

> ${SITE_DATA.description}

## Anbieter

- Inhaberin: ${SITE_DATA.owner}
- Adresse: ${SITE_DATA.address.street}, ${SITE_DATA.address.postalCode} ${SITE_DATA.address.locality}, ${SITE_DATA.address.country}
- Telefon: ${SITE_DATA.contact.phoneDisplay}
- E-Mail: ${SITE_DATA.contact.email}
- Instagram: ${SITE_DATA.social.instagram}

## Servicegebiet

${SITE_DATA.serviceAreas.map(area => `- ${area}`).join('\n')}

## Verfügbarkeit der Hundebetreuung

${availability.headline}. ${availability.detail}

## Hundebetreuung und Preise

- Tagesbetreuung bis 12 Stunden: ${formatEuro(pricing.dayCare.firstDog)}, jeder weitere Hund ${formatEuro(pricing.dayCare.additionalDogs[0])}
- Urlaubsbetreuung mit Übernachtung: ${formatEuro(pricing.overnight.firstDog)}, jeder weitere Hund ${formatEuro(pricing.overnight.additionalDogs[0])}
- Kennenlernen mit Gassirunde: ${formatEuro(pricing.meetAndGreet.firstDog)}
- Probetag: ab ${formatEuro(pricing.trialDay.firstDog)}
- Probeübernachtung: ab ${formatEuro(pricing.trialOvernight.firstDog)}
- An Feiertagen gilt der Faktor ${pricing.holidayMultiplier.toLocaleString('de-DE')}.
- Die Nie-allein-Pauschale beträgt ${formatEuro(pricing.neverAlonePerBillingUnit)} je abrechenbarem Tag oder Nacht.

## Maulkorbberatung in Gevelsberg

- Individuelle Beratung: ab ${formatEuro(MUZZLE_PRICING.consultation)}
- Maulkorb: ab ${formatEuro(MUZZLE_PRICING.muzzleFrom)}
${MUZZLE_PRICING.adjustments.map(({ name, price }) => `- ${name}: ab ${formatEuro(price)}`).join('\n')}

Für die Anfrage zur Maulkorbberatung sind Schnauzenlänge, Schnauzenbreite, Kopfbreite und Schnauzenumfang in Zentimetern sowie je ein Foto von vorne, von oben und von der Seite erforderlich.

## Voraussetzungen für die Hundebetreuung

${SITE_DATA.requirements.map(requirement => `- ${requirement}`).join('\n')}

Vor der ersten Betreuung mit Übernachtung sind ein Kennenlernen, ein Probetag und eine Probeübernachtung erforderlich. ${CARE_REPEAT_VISIT} Termine werden nach Verfügbarkeit vereinbart.

## Direkte Links

- [Homepage](${SITE_DATA.url}/)
- [Angebot](${SITE_DATA.url}/#angebot)
- [Über mich](${SITE_DATA.url}/#about)
- [Geschichte](${SITE_DATA.url}/#geschichte)
- [Qualifikationen](${SITE_DATA.url}/#qualifikationen)
- [Hundebetreuung](${SITE_DATA.url}/hundebetreuung)
- [Preise und Preisrechner für die Hundebetreuung](${SITE_DATA.url}/hundebetreuung#preise)
- [Häufige Fragen zur Hundebetreuung](${SITE_DATA.url}/hundebetreuung#faq)
- [Maulkorbberatung](${SITE_DATA.url}/maulkorbberatung)
- [Messanleitung](${SITE_DATA.url}/maulkorbberatung#messanleitung)
- [Preise für die Maulkorbberatung](${SITE_DATA.url}/maulkorbberatung#preise)
- [Häufige Fragen zur Maulkorbberatung](${SITE_DATA.url}/maulkorbberatung#faq)
- [Kontakt](${SITE_DATA.url}/#kontakt)
- [Impressum](${SITE_DATA.url}/impressum)
- [Datenschutz](${SITE_DATA.url}/datenschutz)
- [AGB für die Hundebetreuung](${SITE_DATA.url}/agb)
`
}

export function GET() {
  return new Response(createLlmsText(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    },
  })
}
