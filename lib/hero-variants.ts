import { navigationFor } from '@/lib/navigation'

export const variants = [
  { id: '0', name: 'Collage' },
  { id: '1', name: 'Michelle' },
  { id: '2', name: 'Panorama' },
  { id: '3', name: 'Fotobuch' },
] as const

export function isDraft(path: string) {
  return variants.some(({ id }) => path === '/entwurf/' + id)
}

export function previewLink(path: string, href: string) {
  if (!href.startsWith('/#')) return href
  if (isDraft(path)) return path + href.slice(1)
  if (path !== '/hundebetreuung' && path !== '/maulkorbberatung') return href

  const id = href.slice(2)
  if (id === 'angebot') return href
  const local = id === 'kontakt' || navigationFor(path).some(item => item.id === id)
  return local ? path + href.slice(1) : href
}
