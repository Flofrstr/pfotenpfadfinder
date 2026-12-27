import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { MUZZLE_PRICING } from '@/lib/site-data'
import type { SocialCard } from '@/lib/social-metadata'

const designs = {
  home: {
    heading: 'Dein Hund.\nIn guten Händen.',
    description: 'Hundebetreuung und Maulkorbberatung',
    size: 60,
    tint: 'grass',
  },
  care: {
    heading: 'Hunde-\nbetreuung',
    description: 'Für den Tag oder über Nacht',
    size: 86,
    tint: 'ivory',
  },
  muzzle: {
    heading: 'Maulkorb-\nberatung',
    description: `Individuelle Beratung ab ${MUZZLE_PRICING.consultation} €`,
    size: 86,
    tint: 'petal',
  },
  imprint: {
    heading: 'Impressum',
    description: 'Die Menschen hinter Pfotenpfadfinder.',
    size: 85,
    tint: 'ivory',
  },
  terms: {
    heading: 'AGB',
    description: 'Allgemeine Geschäftsbedingungen für die Hundebetreuung',
    size: 96,
    tint: 'ivory',
  },
  privacy: {
    heading: 'Datenschutz',
    description: 'Deine Daten in guten Händen.',
    size: 77,
    tint: 'grass',
  },
}

const svg = (data: Buffer) => 'data:image/svg+xml;base64,' + data.toString('base64')

async function illustration(card: SocialCard, logo: string) {
  switch (card) {
    case 'home':
    case 'care':
      return {
        src: svg(await readFile(join(process.cwd(), 'public/pfadfinder-rudel.svg'))),
        width: 540,
        height: 308,
        top: 191,
      }
    case 'muzzle':
      return {
        src: svg(await readFile(join(process.cwd(), 'public/pfadfinder-maulkorb.svg'))),
        width: 574,
        height: 414,
        top: 91,
      }
    case 'imprint':
      return {
        src:
          'data:image/jpeg;base64,' +
          (await readFile(join(process.cwd(), 'public/pfotenpfadfinder.jpg'))).toString('base64'),
        width: 409,
        height: 447,
        top: 58,
      }
  }
  return { src: logo, width: 328, height: 281, top: 82 }
}

export async function createSocialImage(card: SocialCard) {
  const { heading, description, size, tint } = designs[card]
  const showsPack = card === 'home' || card === 'care'
  // ImageResponse needs a static font. Montserrat SemiBold is the 600 instance of montserrat.woff2.
  const [mark, headingFont, bodyFont, css] = await Promise.all([
    readFile(join(process.cwd(), 'public/pfadfinder.svg')),
    readFile(join(process.cwd(), 'public/fonts/Gluten-Bold.ttf')),
    readFile(join(process.cwd(), 'public/fonts/Montserrat-SemiBold.ttf')),
    readFile(join(process.cwd(), 'app/globals.css'), 'utf8'),
  ])
  const logo = svg(mark)
  const art = await illustration(card, logo)
  // ImageResponse has no stylesheet context: resolve the site's light-theme tokens.
  const lightTheme = css.match(/:root\s*\{([^}]+)\}/)?.[1] ?? ''
  const color = (name: string) => {
    const value = lightTheme.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1]
    if (!value) throw new Error(`Missing social image color token: ${name}`)
    return value.trim()
  }
  const ink = color('ink')
  const fern = color('fern')
  const paper = color('paper')
  const petal = color('petal')
  const honey = color('honey')
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: color('background'),
        color: ink,
        fontFamily: 'Montserrat',
        fontWeight: 600,
      }}
    >
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        fill="none"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <path
          d="M892-21C854 82 722 32 702 181C693 250 641 258 658 361C673 452 725 529 879 563H1220V-21Z"
          fill={color(tint)}
        />
        <path
          d="M0 508C188 463 345 546 571 491C791 437 963 394 1200 457V630H0Z"
          fill={color('grass')}
        />
        <path
          d="M0 560C248 576 318 506 561 531C741 550 942 573 1200 500V630H0Z"
          fill={color('sage')}
          opacity=".42"
        />
        <g stroke={ink} strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round">
          <g transform="translate(579 55) rotate(-10 56 56)">
            <path fill={honey} d="M92 57C92 105 19 102 21 55C23 8 95 11 92 57Z" />
            <path d="M57 5l1 9M78 11l-5 8M94 24l-7 6M105 44l-9 2M108 66l-10-2M99 84l-8-6M80 99l-5-8M57 105l1-9M34 99l4-9M16 85l7-7M6 65l9-2M6 44l10 2M16 26l7 6M35 10l5 8" />
            <path d="M37 53q5 8 11 0m18 0q5 8 11 0M51 64q6 6 13-1" />
            <path stroke={paper} d="M32 43q3-9 15-12" />
          </g>
          <g transform="translate(491 451) rotate(-7)">
            <path d="M54 88Q53 51 35 31M67 89Q68 67 85 51M19 85l-9-9m16 7-5-12m77 13 7-10m1 11 12-5" />
            <path
              fill={color('sage')}
              d="M52 78Q32 78 30 55Q50 62 52 78ZM51 66Q48 42 65 39Q65 55 51 66ZM70 83Q76 67 92 71Q85 85 70 83Z"
            />
            <path
              fill={paper}
              d="M22 18C17 3 35 0 37 16C44 2 58 16 45 24C65 24 59 44 43 34C49 51 31 54 30 37C22 53 7 39 22 31C4 33 4 14 22 18ZM78 39C77 26 90 26 90 38C100 28 108 41 96 45C109 49 103 61 91 54C91 68 78 65 79 53C65 62 62 46 75 46Q61 34 78 39Z"
            />
            <circle cx="33" cy="27" r="7" fill={honey} />
            <circle cx="85" cy="46" r="5.6" fill={honey} />
          </g>
          {showsPack && (
            <g>
              <path
                d="M1142 52C1095 135 994 90 1015 61C1033 33 1077 102 988 109Q934 113 901 137"
                strokeDasharray="5 11"
              />
              <path
                d="M876 137C835 162 831 103 862 121C859 89 909 105 884 133Q904 142 881 144Q871 157 876 137Z"
                fill={petal}
              />
            </g>
          )}
          {(card === 'privacy' || card === 'terms') && (
            <g>
              <path d="M713 311L1074 311L1074 485Q896 494 713 485Z" fill={paper} strokeWidth="7" />
              <path
                d="M716 314L892 425L1072 314M715 482L832 389M1072 482L954 389"
                strokeWidth="6"
              />
              <path
                d="M893 445C871 427 833 405 855 383Q870 367 893 388Q921 363 936 386C950 407 910 432 893 445Z"
                fill={petal}
                strokeWidth="6"
              />
              <path d="M699 252l-24-11m35-6-10-20M1074 238l13-21m1 36 27-9" strokeWidth="5" />
            </g>
          )}
        </g>
      </svg>
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          left: 59,
          top: 47,
          alignItems: 'center',
          gap: 13,
        }}
      >
        {/* oxlint-disable-next-line nextjs/no-img-element */}
        <img alt="" src={logo} width={110} height={94} />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'Gluten',
            fontWeight: 700,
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
          top: 155,
          left: 63,
          width: 592,
          height: 300,
        }}
      >
        <div
          style={{
            display: 'flex',
            fontFamily: 'Gluten',
            fontWeight: 700,
            whiteSpace: 'pre',
            fontSize: size,
            letterSpacing: '-0.032em',
            lineHeight: 1.04,
          }}
        >
          {heading}
        </div>
        <svg
          width="230"
          height="19"
          viewBox="0 0 230 19"
          fill="none"
          stroke={card === 'muzzle' ? honey : petal}
          strokeWidth="6"
          strokeLinecap="round"
        >
          <path d="M4 13Q75 -1 226 8M44 16Q110 9 166 12" />
        </svg>
        <div
          style={{
            display: 'flex',
            marginTop: 21,
            fontSize: card === 'home' ? 26 : 28,
            letterSpacing: '-0.018em',
            lineHeight: 1.28,
            color: fern,
          }}
        >
          {description}
        </div>
      </div>
      {/* oxlint-disable-next-line nextjs/no-img-element */}
      <img
        alt=""
        src={art.src}
        width={art.width}
        height={art.height}
        style={{
          position: 'absolute',
          left: (showsPack ? 904 : 894) - art.width / 2,
          top: art.top,
          ...(card === 'imprint'
            ? {
                objectFit: 'cover',
                border: '10px solid ' + paper,
                borderRadius: 32,
                transform: 'rotate(4deg)',
                boxShadow: '0 7px 16px ' + color('border'),
              }
            : {}),
        }}
      />
      <div
        style={{
          display: 'flex',
          position: 'absolute',
          left: 63,
          right: 64,
          bottom: 40,
          alignItems: 'center',
          gap: 11,
          color: fern,
          fontSize: 24,
        }}
      >
        <svg
          width="28"
          height="32"
          viewBox="0 0 28 32"
          fill="none"
          stroke={fern}
          strokeWidth="2.8"
          strokeLinejoin="round"
        >
          <path d="M25 13C25 19 17 26 14 30C11 27 3 20 3 13A11 11 0 1 1 25 13Z" />
          <circle cx="14" cy="13" r="4" />
        </svg>
        Gevelsberg &amp; Umgebung
        <span
          style={{
            display: 'flex',
            marginLeft: 'auto',
            fontFamily: 'Gluten',
            fontWeight: 700,
            fontSize: 27,
          }}
        >
          Wohlfühlen. Dazugehören.
        </span>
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
}
