import type { Config, Context } from '@netlify/edge-functions'
import fields from '../../lib/contact-form-fields.json' with { type: 'json' }
import limits from '../../lib/contact-limits.json' with { type: 'json' }

export const config: Config = {
  path: '/contact-form.html',
  method: 'POST',
  onError: 'fail',
  rateLimit: { windowLimit: 6, windowSize: 60, aggregateBy: ['ip', 'domain'] },
}

const cm = new RegExp(limits.measurement)
const urlEncoded = 'application/x-www-form-urlencoded'
const multipart = 'multipart/form-data'

function reject(status: number) {
  return new Response(null, { status, headers: { 'cache-control': 'no-store' } })
}

function fromSite(request: Request) {
  const origin = request.headers.get('origin')
  const site = request.headers.get('sec-fetch-site')
  return origin === new URL(request.url).origin && (!site || site === 'same-origin')
}

// The browser exports JPEGs from canvas. Check frame size and file markers
// without decoding large bitmaps in the edge runtime. This is not a malware scan.
async function validPhoto(file: File) {
  if (file.type !== 'image/jpeg' || file.size < 16 || file.size > limits.photoBytes) return false
  const head = new DataView(await file.slice(0, 65_536).arrayBuffer())
  const tail = new DataView(await file.slice(-2).arrayBuffer())
  if (head.getUint16(0) !== 0xffd8 || tail.getUint16(0) !== 0xffd9) return false
  let offset = 2
  while (offset + 9 <= head.byteLength) {
    if (head.getUint8(offset) !== 0xff) return false
    const marker = head.getUint8(offset + 1)
    const length = head.getUint16(offset + 2)
    if (length < 2 || offset + 2 + length > head.byteLength) return false
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      const height = head.getUint16(offset + 5)
      const width = head.getUint16(offset + 7)
      return (
        length >= 11 &&
        width > 0 &&
        height > 0 &&
        width <= limits.photoEdge &&
        height <= limits.photoEdge
      )
    }
    if (marker === 0xda || marker === 0xd9) return false
    offset += 2 + length
  }
  return false
}

function validText(field: (typeof fields)[number], value: string) {
  if (field.type === 'radio') return field.options?.some(option => option.value === value) === true
  if (field.type === 'checkbox') return value === field.value
  if (value.length > (field.maxLength ?? 0) || (field.required && !value.trim())) return false
  if (value.includes('\0') || (field.type !== 'textarea' && /[\r\n]/.test(value))) return false
  if (field.type === 'email') return /^[^\s@<>]+@[^\s@<>]+$/.test(value)
  if (field.measurement) return cm.test(value)
  return true
}

async function validatedBody(input: FormData, type: string) {
  const name = input.get('form-name')
  if (name !== 'contact' && name !== 'maulkorbberatung') return null
  if ((name === 'contact' ? urlEncoded : multipart) !== type) return null
  if (input.get('bot-field') !== '') return null

  if (name === 'contact') {
    const period = input.get('zeitraum')
    if (input.get('anfrageart') === 'zeitraum') {
      if (typeof period !== 'string' || !period.trim()) return null
    } else if (period !== null) return null
  }

  const schema = fields.filter(f => !f.form || f.form === name)
  const allowed = new Set(['form-name', 'bot-field', ...schema.map(f => f.name)])
  for (const key of input.keys()) {
    if (!allowed.delete(key)) return null
  }

  // Rebuild the request, never passing on untrusted file names or extra fields.
  const body = type === urlEncoded ? new URLSearchParams() : new FormData()
  body.set('form-name', name)
  body.set('bot-field', '')
  for (const field of schema) {
    const value = input.get(field.name)
    if (value === null && !field.required) continue
    if (field.type === 'file') {
      if (
        !(body instanceof FormData) ||
        !value ||
        typeof value === 'string' ||
        !(await validPhoto(value))
      )
        return null
      body.set(field.name, value, field.name + '.jpg')
    } else {
      if (typeof value !== 'string' || !validText(field, value)) return null
      body.set(field.name, value)
    }
  }
  return body
}

type FormContext = Pick<Context, 'deploy'> & { next: (request: Request) => Promise<Response> }

export default async function handleContact(request: Request, context: FormContext) {
  if (request.method !== 'POST' || new URL(request.url).pathname !== config.path) return reject(405)
  if (context.deploy.context !== 'production' || !context.deploy.published || !fromSite(request))
    return reject(403)
  const type = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
  if ((type !== urlEncoded && type !== multipart) || request.headers.has('content-encoding'))
    return reject(415)

  const maxBytes = type === multipart ? 7_500_000 : 80_000
  if (Number(request.headers.get('content-length')) > maxBytes) return reject(413)
  if (!request.body) return reject(400)
  let size = 0
  let body: FormData | URLSearchParams | null
  try {
    // Limit the actual stream as well, including requests without Content-Length.
    const capped = request.body.pipeThrough(
      new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          size += chunk.byteLength
          if (size > maxBytes) throw new RangeError('form size')
          controller.enqueue(chunk)
        },
      }),
    )
    const input = await new Response(capped, {
      headers: { 'content-type': request.headers.get('content-type') ?? '' },
    }).formData()
    body = await validatedBody(input, type)
  } catch {
    return reject(size > maxBytes ? 413 : 400)
  }
  if (!body) return reject(422)

  // Fetch generates the correct multipart boundary and payload length.
  const headers = new Headers(request.headers)
  headers.delete('content-type')
  headers.delete('content-length')
  headers.delete('transfer-encoding')
  const destination = new URL(request.url)
  destination.search = ''
  return context.next(new Request(destination, { method: 'POST', headers, body }))
}
