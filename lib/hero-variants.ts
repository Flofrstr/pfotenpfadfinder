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
  if (path === '/maulkorbberatung' && ['/#preise', '/#faq', '/#kontakt'].includes(href))
    return path + href.slice(1)
  return isDraft(path) && href.startsWith('/#') ? path + href.slice(1) : href
}
