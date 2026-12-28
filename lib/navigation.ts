const offer = { id: 'angebot', label: 'Angebot' }
const prices = { id: 'preise', label: 'Preise' }
const faq = { id: 'faq', label: 'FAQ' }

const home = [
  offer,
  { id: 'about', label: 'Über mich' },
  { id: 'einblicke', label: 'Einblicke' },
  { id: 'stimmen', label: 'Kundenstimmen' },
]
const care = [offer, { id: 'warum-ich', label: 'Betreuung' }, prices, faq]
const muzzle = [
  offer,
  prices,
  { id: 'messanleitung', label: 'Messanleitung' },
  { id: 'passform', label: 'Passform' },
  faq,
]

export function navigationFor(path: string) {
  if (path === '/hundebetreuung') return care
  if (path === '/maulkorbberatung') return muzzle
  return home
}
