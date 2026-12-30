import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { CSSProperties } from 'react'
import sharp from 'sharp'
import { cabinDrawing, muzzlePatch, sunRaysPath } from '@/lib/badge-art'
import { MUZZLE_PRICING, SITE_DATA } from '@/lib/site-data'
import type { SocialCard } from '@/lib/social-metadata'

// Keep these file paths literal so Next traces only the assets used by the cards.
const designs = {
  home: {
    lines: ['Der familiäre', 'Wohlfühlort', 'für deinen Hund'],
    caption: 'Hundebetreuung und Maulkorbberatung',
    size: 69,
    photo: join(process.cwd(), 'public/album/panorama.webp'),
  },
  care: {
    lines: ['Hundebetreuung'],
    caption: 'Für den Tag oder über Nacht',
    size: 54,
    photo: join(process.cwd(), 'public/pfoten/wiese.webp'),
  },
  muzzle: {
    lines: ['Maulkorb', 'beratung'],
    caption: `Individuelle Beratung ab ${MUZZLE_PRICING.consultation} €`,
    size: 74,
    photo: join(process.cwd(), 'public/pfoten/maulkorb.webp'),
  },
  imprint: {
    lines: ['Impressum'],
    caption: SITE_DATA.owner,
    size: 88,
    photo: join(process.cwd(), 'public/ueber_mich_michelle-plus-hunde.jpeg'),
  },
  terms: {
    lines: ['AGB'],
    caption: 'Allgemeine Geschäftsbedingungen\nfür die Hundebetreuung',
    size: 102,
    photo: join(process.cwd(), 'public/pfoten/freunde.webp'),
  },
  privacy: {
    lines: ['Datenschutz'],
    caption: 'Wie ich deine Daten verarbeite',
    size: 75,
    photo: join(process.cwd(), 'public/pfoten/doesen.webp'),
  },
} satisfies Record<SocialCard, { lines: string[]; caption: string; size: number; photo: string }>

const svg = (data: Buffer) => 'data:image/svg+xml;base64,' + data.toString('base64')

// Size the local photos once during static generation. ImageResponse needs JPEG or PNG.
async function photo(
  file: string,
  width: number,
  height: number,
  position: 'centre' | 'north' = 'centre',
) {
  const data = await sharp(file)
    .autoOrient()
    .resize(width, height, { position })
    .jpeg({ quality: 94 })
    .toBuffer()
  return 'data:image/jpeg;base64,' + data.toString('base64')
}

async function extras(card: SocialCard) {
  if (card === 'care')
    return { second: await photo(join(process.cwd(), 'public/pfoten/pause.webp'), 282, 181) }
  if (card === 'muzzle') {
    const { x, y } = muzzlePatch
    const radius = Math.round(muzzlePatch.radius)
    const [dog, badge] = await Promise.all([
      readFile(join(process.cwd(), 'public/pfadfinder-maulkorb.svg')),
      sharp(join(process.cwd(), 'public/illustrationen/rucksack.webp'))
        .extract({ left: x - radius, top: y - radius, width: 2 * radius, height: 2 * radius })
        .png()
        .toBuffer(),
    ])
    return { dog: svg(dog), badge: 'data:image/png;base64,' + badge.toString('base64') }
  }
  return {}
}

// ImageResponse embeds the assets in the PNG and cannot use next/image.
function Picture({
  src,
  width,
  height,
  style,
}: {
  src: string
  width: number
  height: number
  style?: CSSProperties
}) {
  // oxlint-disable-next-line nextjs/no-img-element
  return <img alt="" src={src} width={width} height={height} style={style} />
}

export async function createSocialImage(card: SocialCard) {
  const design = designs[card]
  const home = card === 'home'
  const care = card === 'care'
  const width = home ? 948 : care ? 514 : 466
  const height = home ? 756 : care ? 386 : 458
  const [mark, headingFont, bodyFont, css, image, extra] = await Promise.all([
    readFile(join(process.cwd(), 'public/pfadfinder.svg')),
    readFile(join(process.cwd(), 'public/fonts/Gluten-Bold.ttf')),
    readFile(join(process.cwd(), 'public/fonts/Montserrat-SemiBold.ttf')),
    readFile(join(process.cwd(), 'app/globals.css'), 'utf8'),
    photo(design.photo, width, height, card === 'muzzle' ? 'north' : 'centre'),
    extras(card),
  ])
  // ImageResponse has no stylesheet context. Use the same light theme as the website.
  const lightTheme = css.split(/\.dark\s*\{/)[0]
  const color = (name: string) => {
    const value = lightTheme.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1]
    if (!value) throw new Error(`Missing social image color token: ${name}`)
    return value.trim()
  }
  const ink = color('ink')
  const fern = color('fern')
  const paper = color('paper')
  const shade = color('forest-shadow')
  const display = { fontFamily: 'Gluten', fontWeight: 700 } as const
  const print = {
    position: 'absolute',
    border: '9px solid ' + paper,
    borderRadius: 19,
    boxShadow: '0 10px 24px ' + ink + '30',
  } as const
  const response = new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: home ? shade : color('background'),
        color: home ? paper : ink,
        fontFamily: 'Montserrat',
        fontWeight: 600,
      }}
    >
      {home ? (
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
          }}
        >
          <Picture
            src={image}
            width={width}
            height={height}
            style={{ position: 'absolute', right: 0, top: -87 }}
          />
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1200,
              height: 630,
              backgroundImage: `linear-gradient(90deg, ${shade} 21%, ${shade}e6 34%, ${shade}af 49%, ${shade}00 65%)`,
            }}
          />
        </div>
      ) : (
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
          }}
        >
          <svg
            width="1200"
            height="630"
            viewBox="0 0 1200 630"
            style={{ position: 'absolute', left: 0, top: 0 }}
          >
            <path
              d="M0 500C210 539 350 464 611 494C843 523 980 546 1200 480V630H0Z"
              fill={color('grass')}
            />
          </svg>
          <Picture
            src={image}
            width={width + 18}
            height={height + 18}
            style={{
              ...print,
              right: care ? 61 : 75,
              top: care ? 74 : 75,
              transform: care ? 'rotate(3deg)' : 'rotate(2.5deg)',
            }}
          />
          {extra.second && (
            <Picture
              src={extra.second}
              width={300}
              height={199}
              style={{ ...print, right: 100, top: 378, transform: 'rotate(-5deg)' }}
            />
          )}
          {care && (
            <svg
              width="106"
              height="106"
              viewBox="0 0 100 100"
              style={{ position: 'absolute', right: 35, top: 44, transform: 'rotate(-6deg)' }}
              fill="none"
              stroke={ink}
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <circle
                cx="50"
                cy="50"
                r="48"
                strokeWidth="3.5"
                stroke={paper}
                fill={color('color-pine')}
              />
              <circle
                cx="50"
                cy="50"
                r="42.5"
                stroke={paper}
                strokeWidth="1.6"
                strokeDasharray="3.3 4.1"
              />
              <circle cx="50" cy="50" r="38" strokeWidth="2" fill={color('color-coat-cream')} />
              {cabinDrawing(color)}
            </svg>
          )}
          {extra.badge && (
            <Picture
              src={extra.badge}
              width={104}
              height={104}
              style={{
                ...print,
                right: 40,
                top: 48,
                borderRadius: 52,
                border: '4px solid ' + paper,
                transform: 'rotate(6deg)',
              }}
            />
          )}
        </div>
      )}
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          left: 61,
          top: 47,
          alignItems: 'center',
          gap: 13,
        }}
      >
        <Picture src={svg(mark)} width={110} height={94} />
        <div
          style={{
            ...display,
            display: 'flex',
            flexDirection: 'column',
            fontSize: 43,
            lineHeight: 0.85,
            marginTop: 8,
          }}
        >
          PFOTEN<span style={{ fontSize: 29 }}>PFADFINDER</span>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          top: home ? 158 : 144,
          left: 63,
          height: home ? 338 : 329,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              ...display,
              display: 'flex',
              flexDirection: 'column',
              fontSize: design.size,
              letterSpacing: '-.032em',
              lineHeight: 1.04,
            }}
          >
            {design.lines.map((line, i) => (
              <span
                key={line}
                style={{
                  whiteSpace: 'pre',
                  color: i === 1 ? (home ? color('sunshine') : fern) : undefined,
                }}
              >
                {line}
              </span>
            ))}
          </div>
          {care && (
            <svg
              width="40"
              height="38"
              viewBox="0 0 52 49"
              fill={color('honey')}
              style={{ position: 'absolute', right: -39, top: -17 }}
            >
              <path d={sunRaysPath} />
            </svg>
          )}
          {extra.dog && <Picture src={extra.dog} width={186} height={134} />}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 22,
            whiteSpace: 'pre',
            fontSize: home ? 26 : 29,
            letterSpacing: '-.018em',
            lineHeight: 1.32,
            color: home ? paper : fern,
          }}
        >
          {design.caption}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          display: 'flex',
          left: 63,
          bottom: 45,
          alignItems: 'center',
          gap: 11,
          color: home ? paper : fern,
          fontSize: 26,
        }}
      >
        <svg
          width="28"
          height="32"
          viewBox="0 0 28 32"
          fill="none"
          stroke={home ? color('sunshine') : fern}
          strokeWidth="2.8"
          strokeLinejoin="round"
        >
          <path d="M25 13C25 19 17 26 14 30C11 27 3 20 3 13A11 11 0 1 1 25 13Z" />
          <circle cx="14" cy="13" r="4" />
        </svg>
        Gevelsberg &amp; Umgebung
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Gluten', data: headingFont, style: 'normal', weight: 700 },
        { name: 'Montserrat', data: bodyFont, style: 'normal', weight: 600 },
      ],
    },
  )
  // Keep the photo cards light enough for messaging previews.
  const png = await sharp(await response.arrayBuffer())
    .png({ palette: true, effort: 7, compressionLevel: 9, dither: 0.55 })
    .toBuffer()
  return new Response(new Uint8Array(png), { headers: response.headers })
}
