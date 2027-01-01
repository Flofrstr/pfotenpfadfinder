import { FAQ_CATEGORIES, MUZZLE_PRICING, SITE_DATA } from '@/lib/site-data'

const organizationId = `${SITE_DATA.url}/#organization`
const websiteId = `${SITE_DATA.url}/#website`

export const LOCAL_BUSINESS_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': organizationId,
  name: SITE_DATA.name,
  description: SITE_DATA.description,
  image: `${SITE_DATA.url}/pfotenpfadfinder.jpg`,
  logo: `${SITE_DATA.url}/pfadfinder.svg`,
  url: SITE_DATA.url,
  telephone: SITE_DATA.contact.phone,
  email: SITE_DATA.contact.email,
  foundingDate: SITE_DATA.founded,
  founder: {
    '@type': 'Person',
    name: SITE_DATA.owner,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE_DATA.address.street,
    addressLocality: SITE_DATA.address.locality,
    addressRegion: SITE_DATA.address.region,
    postalCode: SITE_DATA.address.postalCode,
    addressCountry: SITE_DATA.address.countryCode,
  },
  areaServed: SITE_DATA.serviceAreas.map(name => ({
    '@type': 'Place',
    name,
  })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    '@id': `${SITE_DATA.url}/#angebot`,
    name: 'Hundebetreuung und Maulkorbberatung',
    itemListElement: SITE_DATA.services.map(service => ({
      '@type': 'Offer',
      url: service.url,
      ...(service.id === 'maulkorbberatung'
        ? {
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: MUZZLE_PRICING.consultation,
              priceCurrency: SITE_DATA.pricing.currency,
            },
          }
        : {}),
      itemOffered: {
        '@type': 'Service',
        name: service.name,
        description: service.description,
        provider: {
          '@id': organizationId,
        },
        areaServed: SITE_DATA.serviceAreas.map(name => ({
          '@type': 'Place',
          name,
        })),
      },
    })),
  },
  sameAs: [SITE_DATA.social.instagram],
} as const

export const WEBSITE_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': websiteId,
  url: SITE_DATA.url,
  name: SITE_DATA.name,
  alternateName: 'Pfotenpfadfinder Hundebetreuung',
  inLanguage: 'de-DE',
  publisher: {
    '@id': organizationId,
  },
} as const

export const FAQ_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_DATA.url}/hundebetreuung#faq`,
  mainEntity: FAQ_CATEGORIES.flatMap(category =>
    category.items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  ),
} as const

export function serializeStructuredData(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
