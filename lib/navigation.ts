export interface NavigationItem {
  id: string
  label: string
}

export const serviceLinks = [
  { href: '/hundebetreuung', label: 'Hundebetreuung' },
  { href: '/maulkorbberatung', label: 'Maulkorbberatung' },
]
const prices = { id: 'preise', label: 'Preise' }
const faq = { id: 'faq', label: 'Häufige Fragen' }

const home = [
  { id: 'about', label: 'Über mich' },
  { id: 'qualifikationen', label: 'Qualifikationen' },
  { id: 'einblicke', label: 'Fotoalbum' },
  { id: 'stimmen', label: 'Kundenstimmen' },
]
const care = [
  { id: 'warum-ich', label: 'Was mir wichtig ist' },
  { ...prices, label: 'Preise & Services' },
  faq,
]
const muzzle = [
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
