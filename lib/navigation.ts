export interface NavigationItem {
  id: string
  label: string
}

const offer = { id: 'angebot', label: 'Angebote' }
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
  offer,
  { id: 'warum-ich', label: 'Betreuung' },
  { ...prices, label: 'Preise & Services' },
  faq,
]
const muzzle = [
  offer,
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
