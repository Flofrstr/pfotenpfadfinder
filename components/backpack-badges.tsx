import { badgeColor, muzzleDrawing, patchRing } from '@/lib/badge-art'

function ChatPatch() {
  const ink = badgeColor('ink')
  return (
    <g transform="translate(304 324)">
      {patchRing(badgeColor('patch-clay'), ink)}
      {/* Centre the bubble in the portion left visible by the green patch. */}
      <g transform="translate(6 0)">
        <path
          d="M-14 10 C-25 0 -18 -17 0 -17 C26 -17 26 15 0 15 Q-3 15 -6 14 L-16 18Z"
          stroke={ink}
          fill={badgeColor('paper')}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {[-8, 0, 8].map(x => (
          <circle key={x} cx={x} cy="-1" r="2.35" fill={ink} />
        ))}
      </g>
    </g>
  )
}

const tree = 'M0 -19L8 -6H4L9 4H5L11 13H2V20H-2V13H-11L-5 4H-9L-4 -6H-8Z'

function PawPrint() {
  return (
    <g className="fill-ink">
      <path d="M-7 6C-7 3 -3 -2 0 -2S7 3 7 6C7 10 3 8 0 8S-7 10 -7 6" />
      <ellipse cx="-8" cy="-2" rx="2.6" ry="3.2" transform="rotate(-24 -8 -2)" />
      <ellipse cx="-3.3" cy="-7.1" rx="2.7" ry="3.4" />
      <ellipse cx="3.3" cy="-7.1" rx="2.7" ry="3.4" />
      <ellipse cx="8" cy="-2" rx="2.6" ry="3.2" transform="rotate(24 8 -2)" />
    </g>
  )
}

// Use the original backpack's 384px coordinate space. Keep the pocket in front
// of the paw patch, and leave the visible stitching around the two side motifs.
export function BackpackBadges() {
  return (
    <svg viewBox="0 0 384 384" width="100%" height="100%" strokeLinejoin="round">
      <path
        fill={badgeColor('patch-olive')}
        d="M118 206L122 196 136 183 151 182 162 193 166 221 153 235 146 237 145 241 129 238 119 229Z"
      />
      <g transform="rotate(-15 133 210)" className="fill-ink stroke-ink">
        <path transform="translate(126 212) scale(.76)" d={tree} />
        <path transform="translate(142 206.5) scale(.67)" d={tree} />
      </g>
      <g transform="translate(254 204.5)">
        <path
          fill={badgeColor('patch-rose')}
          d="M-26 -13 Q-20 -21 0 -22.5 Q22 -22 22 0 Q22 22 0 23 Q-21 22 -26 13Z"
        />
        <path
          d="M-5 -16H5V-5H16V5H5V16H-5V5H-16V-5H-5Z"
          transform="translate(1.3 -.5)"
          className="fill-coat-cream stroke-ink"
          strokeWidth="3.3"
        />
      </g>
      <g transform="translate(193 217)">
        <path
          d="M-29 29C-52 3 -34 -36 0 -36C33 -36 52 2 29 26Q0 30 -29 29Z"
          className="stroke-ink"
          strokeWidth="4.6"
          fill={badgeColor('patch-gold')}
        />
        <path
          d="M-20 27A32 32 0 1 1 21 25"
          className="stroke-ink"
          strokeWidth="2.2"
          fill="none"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <g transform="translate(-10 9)">
          <PawPrint />
        </g>
        <g transform="translate(10 -6.5) rotate(6)">
          <PawPrint />
        </g>
      </g>
      <ChatPatch />
      <g transform="translate(247 334)">{muzzleDrawing(badgeColor)}</g>
    </svg>
  )
}
