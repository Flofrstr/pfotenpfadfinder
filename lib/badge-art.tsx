// The site and its social previews use the same artwork and positions.
export const muzzlePatch = {
  source: '/illustrationen/rucksack.webp',
  x: 247,
  y: 334,
  radius: 37.5,
} as const

export function cabinDrawing(color: (name: string) => string) {
  return (
    <g>
      <circle cx="67" cy="27" r="8" fill={color('sunshine')} stroke="none" />
      <path d="M15 66Q30 57 53 62T85 66A39 39 0 0 1 15 66Z" fill={color('sage')} />
      <path d="M65 45V31H72V51M35 50L55 33L76 50V70H35Z" fill={color('color-coat-wheat')} />
      <path d="M32 52L55 31L79 52L75 56L55 39L36 56Z" fill={color('color-coat-chestnut')} />
      <path d="M54 70V62A6 6 0 0 0 42 62V70" fill={color('color-scout-coat')} />
      <path d="M60 54H70V63H60Z" fill={color('sunshine')} />
      <path d="M65 54V63M29 70H77M30 59V69" fill="none" />
      <path
        d="M30 27L20 45L25 44L17 56L23 55L16 65Q30 62 43 65L36 54L41 55L34 44L39 45Z"
        fill={color('color-pine')}
      />
    </g>
  )
}

export const sunRaysPath =
  'M4 28C1 28 3 19 6 6Q8 1 11 3T8 25Q7 29 4 28ZM17 33C14 31 22 22 35 12Q41 9 40 14L21 33Q18 35 17 33ZM25 45C23 41 36 38 47 37Q52 39 48 42Q28 48 25 45Z'
