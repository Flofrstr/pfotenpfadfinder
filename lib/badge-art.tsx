// The website uses CSS variables. Social cards resolve the same tokens at build time.
type BadgeColor = (name: string) => string
export const badgeColor: BadgeColor = name => `var(--${name})`

export function patchRing(fill: string, ink: string) {
  return (
    <g stroke={ink}>
      <circle r="37.5" fill={fill} strokeWidth="5" />
      <circle r="30.5" fill="none" strokeWidth="2" strokeDasharray="5 6.27" strokeLinecap="round" />
    </g>
  )
}

export function muzzleDrawing(color: BadgeColor) {
  const ink = color('ink')
  return (
    <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {patchRing(color('patch-olive'), ink)}
      <g data-motif="muzzle" transform="translate(-1 -.5)">
        <path d="M-5 -2 C-10 -14 -18 -17 -22 -9 Q-25 -4 -18 -2 L-6 2" />
        <path d="M-9 -3 Q-15 -13 -18 -8 Q-20 -6 -16 -5 L-5 -2" />
        <path d="M-15 -4 L-16 -2 M-11 -3 L-12 0" />
        <path
          d="M-6 2 L-3 -5 H1 L3 -11 Q12 -13 20 -11 Q23 0 19 11 Q13 14 4 13 L-2 5Z"
          fill={color('patch-olive')}
        />
        <path
          d="M2 -7 H21 M0 -2 H21 M-4 3 H20 M1 8 H19 M5 -11 L4 12 M11 -11 V13 M17 -11 L16 12"
          strokeWidth="1.2"
        />
        <path d="M-2 -6 H4 V-2 H-3Z" fill={color('paper')} />
      </g>
    </g>
  )
}

export function cabinDrawing(color: BadgeColor) {
  return (
    <g transform="translate(6 9) scale(.88)">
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
