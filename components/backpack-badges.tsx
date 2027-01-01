import type { ReactNode } from 'react'
import { badgeColor, muzzleDrawing, patchRing } from '@/lib/badge-art'

interface RoundPatchProps {
  motif: string
  fill: string
  children: ReactNode
}

// Each seam and its motif share the local origin. Position the entire patch as a unit.
function RoundPatch({ motif, fill, children }: RoundPatchProps) {
  return (
    <g>
      {patchRing(badgeColor(fill), badgeColor('ink'))}
      <g data-motif={motif}>{children}</g>
    </g>
  )
}

const tree = 'M0 -19L8 -6H4L9 4H5L11 13H2V20H-2V13H-11L-5 4H-9L-4 -6H-8Z'

function PawPrint() {
  return (
    <g>
      <path d="M-7 6C-7 3 -3 -2 0 -2S7 3 7 6C7 10 3 8 0 8S-7 10 -7 6" />
      <ellipse cx="-8" cy="-2" rx="2.6" ry="3.2" transform="rotate(-24 -8 -2)" />
      <ellipse cx="-3.3" cy="-7.1" rx="2.7" ry="3.4" />
      <ellipse cx="3.3" cy="-7.1" rx="2.7" ry="3.4" />
      <ellipse cx="8" cy="-2" rx="2.6" ry="3.2" transform="rotate(24 8 -2)" />
    </g>
  )
}

function BackpackBadges() {
  return (
    <g className="fill-ink">
      <g transform="translate(129 208) scale(.725)">
        <RoundPatch motif="forest" fill="patch-olive">
          <path transform="translate(-8.6 1.9) scale(.96)" d={tree} />
          <path transform="translate(10.4 -5.9) scale(.8)" d={tree} />
        </RoundPatch>
      </g>
      <g transform="translate(192 208) scale(.725)">
        <RoundPatch motif="paws" fill="patch-gold">
          <g transform="translate(-10 9)">
            <PawPrint />
          </g>
          <g transform="translate(10 -7)">
            <PawPrint />
          </g>
        </RoundPatch>
      </g>
      <g transform="translate(255 208) scale(.725)">
        <RoundPatch motif="first-aid" fill="patch-rose">
          <path
            d="M-6 -19H6V-6H19V6H6V19H-6V6H-19V-6H-6Z"
            className="fill-coat-cream stroke-ink"
            strokeWidth="3.5"
          />
        </RoundPatch>
      </g>
      <g transform="translate(192 280) rotate(-2)">
        <rect
          x="-38"
          y="-23"
          width="76"
          height="46"
          rx="6"
          className="stroke-ink"
          strokeWidth="5"
          fill={badgeColor('patch-rose')}
        />
        <path
          data-motif="mountains"
          d="M-26 13L-7 -13L5 1L12 -7L26 13Z"
          strokeWidth="3.2"
          className="fill-coat-cream stroke-ink"
        />
      </g>
      <g transform="translate(236 342) scale(.875)">{muzzleDrawing(badgeColor)}</g>
      <g transform="translate(308 318) scale(.875)">
        <RoundPatch motif="chat" fill="patch-clay">
          <path
            d="M-15 10C-26 0 -19 -18 0 -18C27 -18 27 15 0 15Q-3 15 -6 14L-17 18Z"
            className="fill-paper stroke-ink"
            strokeWidth="3"
          />
          {[-8, 0, 8].map(x => (
            <circle key={x} cx={x} cy="-1" r="2.35" />
          ))}
        </RoundPatch>
      </g>
    </g>
  )
}

export function Backpack() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 384 384"
      strokeLinejoin="round"
      strokeLinecap="round"
      className="pointer-events-none absolute -top-6 right-0 size-28 rotate-6 select-none sm:-top-10 sm:right-1 sm:size-36 md:-top-9 md:right-0 md:size-32 lg:-top-14 lg:-right-4 lg:size-44"
    >
      <g className="fill-ivory stroke-ink" strokeWidth="6">
        <path
          className="fill-scout-fold"
          d="M92 121C18 157 19 265 76 300L80 263C49 236 61 182 88 159Z"
        />
        <path d="M91 123C75 159 68 269 75 310Q78 342 113 340L248 335Q292 331 294 278Q299 208 273 120Z" />
        <path d="M104 142Q82 232 95 315Q97 340 112 340" fill="none" strokeWidth="5" />
        <path d="M106 242 Q191 250 282 242 Q296 241 293 262 L287 312 Q284 336 252 339 L144 346 Q111 347 108 318 L100 254 Q98 242 106 242Z" />
        <path
          d="M113 254L120 311Q122 334 148 332L250 326Q273 325 275 304L281 254"
          fill="none"
          strokeWidth="2.6"
          strokeDasharray="7 7"
        />
      </g>
      {/* Only the original roll, flap and buckle. The front has no baked-in badges. */}
      <defs>
        <clipPath id="rucksack">
          <path d="M93 99C64 79 80 32 119 32L143 32Q156 26 172 33L215 31Q229 23 243 29C283 21 297 67 274 92C299 111 292 147 263 155Q251 159 208 159L207 169Q206 174 200 174H182Q176 174 176 168V160L125 160C85 161 76 111 93 99Z" />
        </clipPath>
      </defs>
      <image
        href="/illustrationen/rucksack.webp"
        width="384"
        height="384"
        clipPath="url(#rucksack)"
      />
      <BackpackBadges />
    </svg>
  )
}
