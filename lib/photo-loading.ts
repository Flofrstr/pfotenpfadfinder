interface PhotoSource {
  revision: string
  sizes: number[]
  fullWidth?: number
}

const sources: Record<string, PhotoSource> = JSON.parse(process.env.PHOTO_SOURCES ?? '{}')

export function photoSource(url: string) {
  let file: string
  try {
    file = decodeURIComponent(url.slice(url.lastIndexOf('/') + 1))
  } catch {
    // Let Next handle a URL that cannot be matched to the local catalogue.
    return undefined
  }
  const name = file.replace(url.startsWith('/_next/static/') ? /\.[^.]+\.[^.]+$/ : /\.[^.]+$/, '')
  const source = sources[name]
  if (!source) return undefined
  const filename = encodeURIComponent(name) + '.' + source.revision + '.avif'
  return {
    filename,
    sizes: source.sizes,
    fullSrc: source.fullWidth ? '/bilder/' + source.fullWidth + '-' + filename : undefined,
  }
}

export function canPrefetchPhotos() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  }
  return !connection?.saveData && !connection?.effectiveType?.endsWith('2g')
}

// Only called from an open viewer, after the selected image has loaded.
export function prefetchPhoto(current: HTMLImageElement, src: string) {
  if (!canPrefetchPhotos()) return
  const image = new Image()
  image.fetchPriority = 'low'
  // Match the viewer's format to avoid fetching the fallback as well.
  image.src = current.currentSrc.endsWith('.avif') ? (photoSource(src)?.fullSrc ?? src) : src
}
