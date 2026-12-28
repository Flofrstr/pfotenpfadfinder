interface NavigationItem {
  id: string
  label: string
  href?: string
}

const offer = { id: 'angebot', label: 'Mein Angebot' }
const prices = { id: 'preise', label: 'Preise' }
const faq = { id: 'faq', label: 'FAQ' }

const home: NavigationItem[] = [
  { id: 'about', label: 'Über mich' },
  offer,
  { id: 'einblicke', label: 'Einblicke' },
  { id: 'maulkorbberatung', label: 'Maulkorbberatung', href: '/maulkorbberatung' },
  { ...prices, href: '/preise' },
  faq,
]
const care = [offer, { id: 'warum-ich', label: 'Betreuung' }, prices, faq]
const muzzle = [
  offer,
  prices,
  { id: 'messanleitung', label: 'Messanleitung' },
  { id: 'passform', label: 'Passform' },
  faq,
]

export function navigationFor(path: string): NavigationItem[] {
  if (path === '/hundebetreuung') return care
  if (path === '/maulkorbberatung') return muzzle
  return home
}
