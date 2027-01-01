import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { parse } from 'node:path'
import sharp from 'sharp'

// The lightbox gets a separate full-resolution AVIF, never selected by a thumbnail.
const previews = [128, 208, 288, 320, 384, 480, 640, 828]
const panorama = [208, 256, 320, 400, 480, 640, 750, 828, 960, 1080, 1200, 1440, 1638]
const sources = {}
const jobs = []

async function enqueue(folder, pattern, widths, quality) {
  for (const file of (await readdir('public/' + folder)).filter(name => pattern.test(name))) {
    const name = parse(file).name
    if (Object.hasOwn(sources, name)) throw new Error('Duplicate photo name: ' + name)
    const input = await readFile('public/' + folder + '/' + file)
    const image = sharp(input).autoOrient()
    const { autoOrient } = await image.metadata()
    const sizes = [...new Set(widths.map(width => Math.min(width, autoOrient.width)))]
    const options = { quality, effort: 3 }
    const revision = createHash('sha256')
      .update(input)
      .update(JSON.stringify([options, sharp.versions.sharp]))
      .digest('hex')
      .slice(0, 12)
    const zoomable =
      folder === 'messanleitung' ||
      (folder === 'pfoten' && name !== 'maulkorb-beratung') ||
      file === 'ueber_mich_michelle-plus-hunde.jpeg'
    const fullWidth = zoomable ? autoOrient.width : undefined
    sources[name] = { revision, sizes, fullWidth }
    const outputs = new Set(sizes)
    if (fullWidth) outputs.add(fullWidth)
    for (const width of outputs) {
      const path = 'public/bilder/' + width + '-' + name + '.' + revision + '.avif'
      if (!existsSync(path)) jobs.push(() => image.clone().resize(width).avif(options).toFile(path))
    }
  }
}

await mkdir('public/bilder', { recursive: true })
await mkdir('build', { recursive: true })
await enqueue('album', /^(links|rechts)\.jpeg$/, panorama, 56)
await enqueue(
  'album',
  /^panorama\.webp$/,
  [360, 400, 480, 640, 750, 828, 960, 1080, 1200, 1440, 1600, 1920, 2048, 2560, 2880, 3276],
  53,
)
await enqueue('album', /^drahtmaulkorb\.jpg$/, [320, 480, 640, 864], 52)
await enqueue('pfoten', /\.webp$/, previews, 52)
await enqueue('', /\.jpeg$/, previews, 52)
await enqueue('messanleitung', /\.png$/, [128, 208, 288, 384, 540, 780], 64)
await enqueue('messanleitung', /^messblatt\.jpeg$/, [320, 384, 448, 640, 750, 896, 1026], 65)

console.log(
  'Preparing ' + jobs.length + ' AVIF previews for ' + Object.keys(sources).length + ' images',
)
// Bound concurrent encoding on smaller CI runners.
for (let i = 0; i < jobs.length; i += 4) {
  await Promise.all(jobs.slice(i, i + 4).map(run => run()))
}
await writeFile('build/photo-sources.json', JSON.stringify(sources))
