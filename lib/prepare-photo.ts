import limits from '@/lib/contact-limits.json'

// Leave room for all three files and the text within Netlify's 8 MB request limit.
export async function preparePhoto(file: File, name: string) {
  const image = await createImageBitmap(file)
  try {
    const scale = Math.min(1, limits.photoEdge / Math.max(image.width, image.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(image.width * scale)
    canvas.height = Math.round(image.height * scale)
    const context = canvas.getContext('2d')
    if (!context) return null
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob | null>(resolve =>
      canvas.toBlob(resolve, 'image/jpeg', 0.83),
    )
    if (!blob || !blob.size || blob.type !== 'image/jpeg' || blob.size > limits.photoBytes)
      return null
    // Keep only a small, local thumbnail in React state. The file stays in the input.
    const ratio = Math.min(1, 168 / Math.max(image.width, image.height))
    canvas.width = Math.max(1, Math.round(image.width * ratio))
    canvas.height = Math.max(1, Math.round(image.height * ratio))
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    return {
      file: new File([blob], name + '.jpg', { type: 'image/jpeg' }),
      thumbnail: canvas.toDataURL('image/jpeg', 0.8),
    }
  } finally {
    image.close()
  }
}
