export function canPrefetchPhotos() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  }
  return !connection?.saveData && !connection?.effectiveType?.endsWith('2g')
}

// Only called from an open viewer, after the selected image has loaded.
export function prefetchPhoto(src: string) {
  if (!canPrefetchPhotos()) return
  const image = new Image()
  image.fetchPriority = 'low'
  image.src = src
}
