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
  // Contact belongs to the service currently being viewed. Other links have an explicit page.
  if (href === '/#kontakt' && (path === '/hundebetreuung' || path === '/maulkorbberatung')) {
    return path + '#kontakt'
  }
  return href
}
