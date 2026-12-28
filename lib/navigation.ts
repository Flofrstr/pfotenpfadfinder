export interface NavigationItem {
  id: string
  label: string
  back?: boolean
}

const offer = { id: 'angebot', label: 'Angebote' }
const backToOffers = { ...offer, back: true }
const prices = { id: 'preise', label: 'Preise' }
const faq = { id: 'faq', label: 'Häufige Fragen' }

const home = [
  offer,
  { id: 'about', label: 'Über mich' },
  { id: 'qualifikationen', label: 'Qualifikationen' },
  { id: 'einblicke', label: 'Fotoalbum' },
  { id: 'stimmen', label: 'Kundenstimmen' },
]
const care = [
  backToOffers,
  { id: 'warum-ich', label: 'Betreuung' },
  { ...prices, label: 'Preise & Services' },
  faq,
]
const muzzle = [
  backToOffers,
  prices,
  { id: 'messanleitung', label: 'Messanleitung' },
  { id: 'passform', label: 'Passform' },
  faq,
]

export function navigationFor(path: string): readonly NavigationItem[] {
  if (path === '/hundebetreuung') return care
  if (path === '/maulkorbberatung') return muzzle
  return home
}
