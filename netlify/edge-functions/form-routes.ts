import type { Config } from '@netlify/edge-functions'

// The public site has one form target. All other pages are read-only.
// Do not intercept framework traffic or platform services.
export const config: Config = {
  path: '/*',
  excludedPath: ['/contact-form.html', '/.netlify/*', '/_next/*'],
  method: 'POST',
  onError: 'fail',
}

export default function rejectOtherFormPosts(request: Request) {
  if (request.method !== 'POST') return undefined
  const type = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase()
  if (type === 'multipart/form-data' || type === 'application/x-www-form-urlencoded') {
    return new Response(null, {
      status: 405,
      headers: { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' },
    })
  }
  return undefined
}
