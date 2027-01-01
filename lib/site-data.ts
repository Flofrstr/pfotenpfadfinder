type ServiceArea = 'Gevelsberg' | 'Schwelm' | 'Ennepetal' | 'Haßlinghausen'

export interface TieredPrice {
  firstDog: number
  additionalDogs: readonly [number, number]
}

export interface PricingConfig {
  currency: 'EUR'
  dayCare: TieredPrice
  overnight: TieredPrice
  meetAndGreet: TieredPrice
  trialDay: TieredPrice
  trialOvernight: TieredPrice
  holidayMultiplier: number
  neverAlonePerBillingUnit: number
}

type FAQIcon = 'shield' | 'euro' | 'graduation-cap' | 'clock' | 'check-circle'

interface FAQItem {
  relatedLink?: { href: string; label: string }
  question: string
  answer: string
}

export interface FAQCategory {
  id: string
  title: string
  icon: FAQIcon
  items: readonly FAQItem[]
}

interface SiteService {
  id: string
  name: string
  description: string
  url: string
}

export interface SiteData {
  name: string
  legalName: string
  url: string
  description: string
  owner: string
  founded: string
  contact: {
    phone: string
    phoneDisplay: string
    email: string
  }
  address: {
    street: string
    postalCode: string
    locality: string
    region: 'Nordrhein-Westfalen'
    countryCode: 'DE'
    country: string
  }
  social: {
    instagram: string
    instagramHandle: string
  }
  serviceAreas: readonly ServiceArea[]
  services: readonly SiteService[]
  pricing: PricingConfig
  faqCategories: readonly FAQCategory[]
  availability: typeof CARE_AVAILABILITY
  requirements: readonly string[]
}

export const PRICING = {
  currency: 'EUR',
  dayCare: { firstDog: 35, additionalDogs: [25, 25] },
  overnight: { firstDog: 40, additionalDogs: [30, 30] },
  meetAndGreet: { firstDog: 25, additionalDogs: [0, 0] },
  trialDay: { firstDog: 45, additionalDogs: [10, 10] },
  trialOvernight: { firstDog: 50, additionalDogs: [15, 10] },
  holidayMultiplier: 1.5,
  neverAlonePerBillingUnit: 10,
} as const satisfies PricingConfig

export const MUZZLE_PRICING = {
  consultation: 35,
  muzzleFrom: 35,
  adjustments: [
    { name: 'Nasenpolster', price: 15 },
    { name: 'Nackenriemen', price: 20 },
    { name: 'Kehlriemen', price: 10 },
    { name: 'Fressschutz', price: 20 },
  ],
} as const

const SERVICE_AREAS = [
  'Gevelsberg',
  'Schwelm',
  'Ennepetal',
  'Haßlinghausen',
] as const satisfies readonly ServiceArea[]

export const CARE_FIRST_MEETING =
  'Vor der ersten Betreuung lernen wir uns bei einer gemeinsamen Gassirunde kennen.'

export const CARE_REPEAT_VISIT =
  'Bei einer erneuten Betreuung entfallen das Kennenlernen, der Probetag und die Probeübernachtung.'

export const CARE_AVAILABILITY = {
  headline: 'Nur noch vereinzelt freie Termine',
  detail:
    'Für die erste Betreuung brauche ich Vorlauf. Wenn ich deinen Hund schon betreut habe, kannst du auch kurzfristig oder im Notfall nach einem freien Platz fragen.',
}

export const FAQ_CATEGORIES = [
  {
    id: 'versicherung-sicherheit',
    title: 'Versicherung & Sicherheit',
    icon: 'shield',
    items: [
      {
        question: 'Ist mein Hund während der Betreuung versichert?',
        answer:
          'Ich habe für die Hundebetreuung eine Betriebshaftpflichtversicherung. Für deinen Hund brauchst du eine eigene Hundehaftpflicht. Bitte kläre vorab mit deiner Versicherung, ob sie auch die Betreuung durch Dritte abdeckt.',
      },
      {
        question: 'Was passiert im Notfall?',
        answer:
          'Im Notfall kontaktiere ich dich sofort und bringe deinen Hund bei Bedarf direkt zum Tierarzt. Ich bin in Erster Hilfe für Hunde geschult und habe immer die Kontaktdaten deines Tierarztes griffbereit.',
      },
    ],
  },
  {
    id: 'preise-buchung',
    title: 'Preise & Buchung',
    icon: 'euro',
    items: [
      {
        question: 'Was kostet die Hundebetreuung?',
        relatedLink: { href: '#preise', label: 'Zu den Preisen und zum Preisrechner' },
        answer: `Meine Preise für einen Hund\n\n• Tagesbetreuung (bis 12 Stunden) – ab ${PRICING.dayCare.firstDog} € pro Tag\n• Urlaubsbetreuung mit Übernachtung – ab ${PRICING.overnight.firstDog} € pro Nacht\n\nOnboarding\n\n• Kennenlernen mit Gassirunde (ca. 60 Minuten) – ${PRICING.meetAndGreet.firstDog} €\n• Probetag – ${PRICING.trialDay.firstDog} €\n• Probeübernachtung – ${PRICING.trialOvernight.firstDog} €\n\nFür jeden weiteren Hund aus demselben Haushalt zahlst du weniger.`,
      },
      {
        question: 'Wie läuft die Buchung für Neukunden ab?',
        relatedLink: {
          href: '/agb#paragraf-8',
          label: 'Stornofristen und Kosten je nach Betreuung (§ 8 AGB)',
        },
        answer:
          'Zuerst lernen wir uns bei einer gemeinsamen Gassirunde kennen. Vor der ersten regulären Betreuung braucht dein Hund einen erfolgreichen Probetermin. Für die Urlaubsbetreuung mit Übernachtung sind ein Probetag und eine Probeübernachtung nötig.',
      },
      {
        question: 'Wie lange im Voraus sollte ich eine Betreuung buchen?',
        answer: `Frag am besten früh an, denn es sind nur noch vereinzelt Termine frei. Du kannst dich auch ohne festen Zeitraum melden, damit wir uns in Ruhe kennenlernen können.\n\n${CARE_AVAILABILITY.detail} ${CARE_REPEAT_VISIT}`,
      },
    ],
  },
  {
    id: 'qualifikation-erfahrung',
    title: 'Qualifikation & Erfahrung',
    icon: 'graduation-cap',
    items: [
      {
        question: 'Welche Qualifikationen hast du als Hundesitter?',
        relatedLink: { href: '/#qualifikationen', label: 'Meine Lehrgänge und Seminare ansehen' },
        answer:
          'Ich bin mit Hunden aufgewachsen und habe dadurch viel Erfahrung im Umgang mit ihnen gesammelt. Ich verfüge über die erforderliche §11-Erlaubnis nach dem Tierschutzgesetz und bin in Erster Hilfe für Hunde geschult. Zudem bilde ich mich regelmäßig durch Seminare weiter und sammle bereits praktische Erfahrung durch Praktika. Seit Januar 2026 bin ich in Ausbildung zur Hundepsychologin und Hundetrainerin.',
      },
      {
        question: 'Kannst du auch mit ängstlichen oder schwierigen Hunden umgehen?',
        answer:
          'Ich habe bereits mehrfach positive Erfahrungen mit ängstlichen und unsicheren Hunden gesammelt und konnte dabei eine gute Bindung zu ihnen aufbauen. Auch wenn ich hierzu keine spezielle Ausbildung habe, gehe ich sehr einfühlsam und geduldig vor. Durch meine laufende Ausbildung zur Hundepsychologin vertiefe und professionalisiere ich dieses Wissen. Bei verhaltensauffälligen Hunden plane ich grundsätzlich mehr Zeit für das Kennenlernen ein und passe die Betreuung individuell an die Bedürfnisse des Hundes an.',
      },
    ],
  },
  {
    id: 'ablauf-organisation',
    title: 'Ablauf & Organisation',
    icon: 'clock',
    items: [
      {
        question: 'Kann ich dich und deinen Service vorher kennenlernen?',
        answer: `Ja, unbedingt! Ein persönliches Kennenlernen (ca. 60 Minuten inkl. gemeinsamer Gassirunde, ${PRICING.meetAndGreet.firstDog} €) ist der erste Schritt. Dabei lernen wir uns und deinen Hund in Ruhe kennen, besprechen alle Details und schauen, ob die Chemie stimmt. Für die Hundebetreuung findet das Kennenlernen bei mir statt, damit dein Hund die Umgebung erleben kann, in der er zukünftig betreut wird.`,
      },
      {
        question: 'Wie sieht ein Tag bei der Tagesbetreuung aus?',
        answer:
          'Bei der Tagesbetreuung (max. 12 Std) ist dein Hund bei mir und meinem Freund zu Hause. Dein Hund nimmt aktiv an unserem Familienleben teil. Da ich in Teilzeit arbeite, ist während meiner Arbeitszeiten mein Freund zu Hause, sodass (fast) immer jemand für deinen Vierbeiner da ist. Ich gebe mein Bestes, die bei euch zu Hause geltenden Regeln zu übernehmen, damit sich dein Hund wohlfühlt. Da dein Hund jedoch an unserem Alltag und Lebensstil teilnimmt, können wir nicht alle Routinen zu 100% beibehalten – wir passen uns gegenseitig an. Gerne sende ich dir zwischendurch Fotos und Updates, denn ich liebe es, diese besonderen Momente festzuhalten.',
      },
      {
        question: 'Wie viele Hunde betreust du gleichzeitig?',
        answer:
          'Ich betreue maximal 2-3 Hunde gleichzeitig, damit ich jedem ausreichend Aufmerksamkeit schenken kann. Wenn dein Hund sich in Gesellschaft anderer Hunde nicht wohlfühlt, nicht gut verträglich ist oder einfach die ungeteilte Aufmerksamkeit braucht, biete ich gerne eine exklusive Einzelbetreuung an. So kann ich mich voll und ganz auf die individuellen Bedürfnisse deines Vierbeiners konzentrieren. Für diese intensive 1:1-Betreuung zahlst du den Preis für 2 Hunde.\n\nWenn Hunde aus unterschiedlichen Haushalten zusammenkommen, werden alle Beteiligten vorab informiert. Vor der gemeinsamen Betreuung findet eine kontrollierte Zusammenführung statt, um sicherzustellen, dass sich die Hunde vertragen und miteinander harmonieren. Die Sicherheit und das Wohlbefinden aller Hunde haben dabei höchste Priorität.',
      },
      {
        question: 'Wo findet die Betreuung statt?',
        answer:
          'Die Tages- und Urlaubsbetreuung findet ausschließlich bei mir zu Hause in Gevelsberg statt, wo dein Hund aktiv an unserem Familienleben teilnimmt und gut betreut wird.',
      },
      {
        question: 'Bietest du auch Einzelbetreuung an?',
        answer:
          'Ja, auf jeden Fall! Wenn dein Hund sich in Gesellschaft anderer Hunde nicht wohlfühlt, nicht gut verträglich ist oder einfach die ungeteilte Aufmerksamkeit braucht, biete ich gerne eine exklusive Einzelbetreuung an. So kann ich mich voll und ganz auf die individuellen Bedürfnisse deines Vierbeiners konzentrieren. Für diese intensive 1:1-Betreuung zahlst du den Preis für 2 Hunde.',
      },
    ],
  },
  {
    id: 'voraussetzungen-praktisches',
    title: 'Voraussetzungen & Praktisches',
    icon: 'check-circle',
    items: [
      {
        question: 'Welche Voraussetzungen müssen erfüllt sein?',
        answer:
          'Für die Betreuung benötige ich von dir den Nachweis über gültige Impfungen deines Hundes (Tollwut, SHPPI, Zwingerhusten), einen aktuellen Parasitenschutz (Flöhe/Zecken, Entwurmung) und eine Hundehaftpflichtversicherung. Außerdem muss meine Checkliste mit allen wichtigen Informationen zu deinem Hund ausgefüllt werden. Dein Hund sollte gesund sein. Bei Gruppenspaziergängen oder gemeinsamer Betreuung mit anderen Hunden sollte dein Hund verträglich sein.',
      },
      {
        question: 'Was muss ich für die Betreuung mitbringen?',
        answer:
          'Für die Betreuung brauche ich ausreichend Futter für die Betreuungszeit, Medikamente mit Anleitung (falls nötig), Impfausweis, Kontaktdaten für Notfälle, Leine, Halsband/Geschirr und optional Lieblingsspielzeug oder Leckerlis. Bei Urlaubsbetreuung besprechen wir vorher eine detaillierte Checkliste.',
      },
      {
        question: 'Welche Informationen benötigst du vor der Betreuung?',
        answer:
          'Vor der ersten Betreuung bekommst du von mir eine Checkliste, die du bitte ausfüllst. Darin frage ich alle wichtigen Informationen zu deinem Hund ab: gewohnte Routinen und Fütterungszeiten, bekannte Kommandos, Verhaltensweisen und Besonderheiten, Tierarzt-Kontaktdaten, Notfallkontakte und vieles mehr. Diese Informationen helfen mir dabei, deinen Hund bestmöglich zu betreuen, seine Bedürfnisse zu verstehen und im Fall der Fälle schnell und richtig zu handeln. So kann ich sicherstellen, dass sich dein Vierbeiner bei mir wohlfühlt und gut aufgehoben ist.',
      },
    ],
  },
] as const satisfies readonly FAQCategory[]

export const CONTACT_PHONE = '+4915772199639'

const SITE_URL = 'https://pfotenpfadfinder-hundebetreuung.de'
const CARE_PRICES_URL = `${SITE_URL}/hundebetreuung#preise`

export const SITE_DATA = {
  name: 'Pfotenpfadfinder',
  legalName: 'Pfotenpfadfinder - Hundebetreuung Gevelsberg',
  url: SITE_URL,
  description:
    'Tagesbetreuung, Urlaubsbetreuung und individuelle Maulkorbberatung für deinen Hund in Gevelsberg und Umgebung.',
  owner: 'Michelle Wattenberg',
  founded: '2025-02',
  contact: {
    phone: CONTACT_PHONE,
    phoneDisplay: '0157 72199639',
    email: 'pfotenpfadfinder@gmail.com',
  },
  address: {
    street: 'Geerstraße 34',
    postalCode: '58285',
    locality: 'Gevelsberg',
    region: 'Nordrhein-Westfalen',
    countryCode: 'DE',
    country: 'Deutschland',
  },
  social: {
    instagram: 'https://www.instagram.com/pfotenpfadfinder',
    instagramHandle: '@pfotenpfadfinder',
  },
  serviceAreas: SERVICE_AREAS,
  services: [
    {
      id: 'tagesbetreuung',
      name: 'Tagesbetreuung',
      description: 'Liebevolle Tagesbetreuung für Hunde bis zu zwölf Stunden.',
      url: CARE_PRICES_URL,
    },
    {
      id: 'urlaubsbetreuung',
      name: 'Urlaubsbetreuung',
      description: 'Hundebetreuung mit Übernachtung während deines Urlaubs.',
      url: CARE_PRICES_URL,
    },
    {
      id: 'kennenlernen',
      name: 'Kennenlernen und Probetermine',
      description: 'Kennenlernen mit Gassirunde, Probetag und Probeübernachtung.',
      url: CARE_PRICES_URL,
    },
    {
      id: 'maulkorbberatung',
      name: 'Maulkorbberatung',
      description: 'Individuelle Maulkorbberatung, Anpassungen und Verkauf in Gevelsberg.',
      url: `${SITE_URL}/maulkorbberatung`,
    },
  ],
  pricing: PRICING,
  faqCategories: FAQ_CATEGORIES,
  availability: CARE_AVAILABILITY,
  requirements: [
    'Gültige Impfungen (Tollwut, SHPPI und Zwingerhusten)',
    'Aktueller Parasitenschutz',
    'Hundehaftpflichtversicherung',
    'Ausgefüllte Checkliste zum Hund',
    'Gesunder und für die jeweilige Betreuung geeigneter Hund',
  ],
} as const satisfies SiteData
