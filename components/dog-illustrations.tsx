import { useId, type ReactNode } from 'react'
import { ScoutBackpack, InkTexture, ScoutHead, ScoutLogoDrawing } from '@/components/brand'
import { Eye, Nose } from '@/components/dog-features'
import { cn } from '@/lib/utils'

interface DrawingProps {
  className?: string
}
interface IllustrationProps extends DrawingProps {
  viewBox: string
  children: ReactNode
}

function Illustration({ className, viewBox, children }: IllustrationProps) {
  const ink = useId()
  return (
    <svg
      aria-hidden="true"
      className={cn('ink-drawing text-ink', className)}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <InkTexture id={ink} large />
      <g filter={`url(#${ink})`}>{children}</g>
    </svg>
  )
}

export function TrailScout({ className }: DrawingProps) {
  const body =
    'M213 81L198 108C171 115 131 103 121 131Q116 142 116 159L99 182C91 196 104 202 113 200Q121 198 114 190L148 164Q173 169 204 162C219 181 234 192 247 194L263 193C277 193 271 181 259 183L233 148Q248 134 250 104Z'
  const tail = 'M136 136C103 144 87 111 99 104Q109 99 111 112Q112 122 134 121'
  return (
    <Illustration viewBox="0 0 363 215" className={className}>
      <path d="M289 185h29" strokeWidth="2.8" />
      <path className="fill-scout-coat" stroke="none" d={tail} />
      <path
        stroke="none"
        className="fill-paper"
        d="M97 118C93 108 103 98 108 111Q109 118 114 121Q107 120 103 126Q99 123 97 118Z"
      />
      <path d="M98 123Q100 119 105 120L111 123L104 129Z" className="fill-scout-tan" stroke="none" />
      <path d={tail} fill="none" />
      <path d="M89 114Q85 104 94 96M81 109q-1-8 5-15" strokeWidth="2.6" />
      {/* Far legs pass behind the belly and the two nearer limbs. */}
      <path
        d="M151 145Q164 174 176 188C188 186 194 199 184 200H171Q165 200 161 193L133 161ZM226 141Q236 157 214 189C225 187 230 199 221 200H206Q198 200 201 193Q205 175 206 149Z"
        className="fill-paper"
      />
      <path
        className="fill-scout-tan"
        stroke="none"
        d="M142 166L155 153L168 179Q160 174 156 185ZM205 179L208 154L218 158L221 169Q210 169 205 179Z"
      />
      <path className="fill-paper" stroke="none" d={body} />
      <path
        className="fill-scout-tan"
        stroke="none"
        d="M116 162Q118 137 130 127L151 139L151 161Q140 169 126 172L121 170L109 172ZM158 143L197 116L211 119L222 152Q219 167 231 181Q214 170 204 160Q181 166 157 164Z"
      />
      <path
        className="fill-scout-coat"
        stroke="none"
        d="M117 157Q118 120 137 117Q151 112 169 112L199 107L213 89L227 113Q223 131 212 143L208 140L201 148L189 141L184 151L165 141Q146 146 136 153L132 150Z"
      />
      <path d={body} fill="none" />
      <path
        d="M149 143Q158 160 137 172M202 143Q201 156 209 167M237 143L231 151M110 198l-2-4M182 199l-2-5M217 199l-1-4M262 193l-3-5"
        strokeWidth="2.5"
      />
      {/* The breast strap crosses the chest above the front leg. The belly band sits behind it. */}
      <g strokeWidth="2.65">
        <path
          className="fill-rosewood"
          d="M175 136L189 136Q188 152 194 165L182 167Q175 154 175 136Z"
        />
        <path
          className="fill-rosewood"
          d="M171 112Q189 107 207 118Q230 131 244 129L239 139Q219 139 201 127Q190 121 173 125Z"
        />
        <path className="fill-honey" d="M199 112L207 116L201 128L193 124Z" strokeWidth="2" />
        <path d="M211 125l8 3m4 1 4 1" className="stroke-petal" strokeWidth="1.7" />
      </g>
      <g
        transform="translate(162 126) rotate(-8) scale(.93) translate(-221 -171)"
        strokeWidth="3.3"
      >
        <ScoutBackpack />
      </g>
      <g transform="translate(173 3) scale(1.13) rotate(4 53 73)" strokeWidth="2.7">
        <ScoutHead />
      </g>
      <g transform="translate(10 0) rotate(-16 318 67)">
        <path
          className="fill-petal"
          d="M316 67C299 65 302 47 313 52Q318 54 318 62C323 45 339 61 321 68Q329 76 318 74Q310 78 316 67Z"
          strokeWidth="2.8"
        />
        <path
          d="M306 75Q296 79 302 91T322 92Q322 84 311 93Q304 102 317 111"
          strokeDasharray="3 7"
          strokeWidth="2.4"
        />
      </g>
      {/* The wiry black-and-tan dachshund from the bottom row of the panorama. */}
      <g data-dog="rauchhaar" strokeWidth="3" transform="translate(4 126)">
        <path className="fill-coat-black" d="M25 51Q3 45 4 25Q9 21 11 31Q15 40 27 41Z" />
        <path d="M5 16L4 10M13 17L16 9" strokeWidth="2.3" />
        <path
          className="fill-coat-cocoa"
          d="M24 55L39 59L44 70Q53 70 50 76H37L28 67M65 55L64 78H52Q49 73 56 70L54 58"
        />
        <path
          className="fill-coat-black"
          d="M64 28L53 39C43 44 31 34 19 42Q11 46 14 60L9 73Q6 81 23 78L30 64L57 65Q61 71 72 74L81 69L72 58Q76 46 78 35Z"
        />
        <path
          className="fill-coat-ginger"
          d="M12 68L23 72Q30 79 21 80L9 79Q6 76 12 68ZM65 69Q75 64 84 70Q92 79 76 78L70 78Z"
        />
        <path
          d="M24 52Q34 52 28 65M20 78L19 75M82 77L81 74M17 49Q20 42 31 44"
          className="stroke-coat-smoke"
          strokeWidth="2"
        />
        <path d="M42 40Q41 55 54 65M51 40L42 46" className="stroke-paper" strokeWidth="2.4" />
        <path className="fill-paper" d="M59 42L64 60L68 56L70 58L73 44Z" stroke="none" />
        <g transform="translate(27 -11) scale(.38)" strokeWidth="7.5">
          <path
            className="fill-coat-black"
            d="M37 67Q39 35 65 32L59 27Q72 20 85 25L83 19L106 24Q140 19 151 43L150 95L131 129L59 129L40 95Z"
          />
          <path
            className="fill-coat-black"
            d="M60 38Q24 35 17 81Q5 119 23 110Q45 109 52 68M141 42C179 52 191 75 174 114Q151 132 145 87L143 68"
          />
          <path
            className="stroke-coat-smoke"
            strokeWidth="5.6"
            d="M26 94Q22 73 38 56M36 88l4-16M160 65Q174 84 163 103M112 41l-6 28M88 37l4 24"
          />
          <path
            className="fill-coat-ginger"
            d="M77 81L64 94L65 86Q48 98 50 119L46 127L56 125L58 140L63 134L73 150L79 146L92 160L95 154L110 161L111 151L122 153L125 141L133 146L135 130L141 133L137 107L140 108Q131 83 117 82L106 97L82 98Z"
            strokeWidth="5.4"
          />
          <path className="fill-coat-smoke" d="M80 82Q94 71 110 82L120 106L70 106Z" stroke="none" />
          <path
            className="fill-coat-wheat"
            stroke="none"
            d="M52 50Q64 31 80 46L77 50L66 48L56 54ZM114 48Q123 36 142 47L136 48L137 53L126 47Z"
          />
          <Eye x={70} y={62} r={8.3} rim="amber" angle={-4} />
          <Eye x={126} y={64} r={8.4} rim="amber" angle={4} />
          <path
            d="M67 106l-5 12m14-4-3 15m46-19 4 13m-10 5 1 11m-30-10-2 9M78 120Q94 125 111 121"
            strokeWidth="4.3"
            className="stroke-coat-cocoa"
          />
          <Nose x={94} y={105} scale={1.6} />
        </g>
      </g>
      <path strokeWidth="2.6" d="M93 204l41-1m140-4 14 2" />
    </Illustration>
  )
}

export function SleepyDog({ className }: DrawingProps) {
  return (
    <Illustration viewBox="0 0 258 121" className={className}>
      <path
        d="M37 78C8 76 3 98 18 105Q29 111 59 109L227 109C254 109 255 79 228 81Z"
        className="fill-petal"
      />
      <path d="M19 97q2 5 10 5m199-1 8-3M86 104l39-1m5 0h8" strokeWidth="2.3" />
      <g data-dog="schlappohren">
        <path
          className="fill-coat-wheat"
          d="M72 76C100 27 171 10 219 46Q242 66 228 86C206 105 170 95 109 95Z"
        />
        <path
          className="fill-coat-ginger"
          stroke="none"
          d="M119 46Q157 11 210 42Q175 35 167 57Q144 47 119 46Z"
        />
        <path d="M147 73Q156 38 196 51M169 60l-6 7m13-8-6 7m-24-29q14-6 28-5" strokeWidth="2.45" />
        <path
          className="fill-coat-wheat"
          d="M215 61Q227 85 194 87C168 89 148 76 146 91C148 103 179 100 195 100Q241 102 230 62"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M166 87Q148 82 148 91Q149 98 174 98L167 93L176 92Z"
        />
        <path d="M227 78Q223 89 210 92" strokeWidth="2.3" />

        <path className="fill-ink" d="M116 54Q138 53 141 87L132 92Z" />
        <path className="fill-paper" d="M83 76Q116 66 149 84C160 98 138 104 118 101L62 99Z" />
        <path d="M137 100l-3-7m10 5-2-5" strokeWidth="2.4" />
        <g transform="translate(5 8) scale(.77)" strokeWidth="4.6">
          <path
            className="fill-coat-ginger"
            d="M140 30C180 21 198 61 199 75Q194 89 167 78L149 56Z"
          />
          <path
            className="fill-coat-chestnut"
            stroke="none"
            d="M144 40Q170 37 189 73Q175 86 149 53Z"
          />
          <path
            className="fill-coat-wheat"
            d="M74 46Q83 14 112 15C130 7 162 25 159 56L154 69L155 96Q152 108 142 108Q123 122 103 107Q89 102 83 85Z"
          />
          <path
            className="fill-coat-cream"
            stroke="none"
            d="M87 50L97 47L100 61L116 48L115 17L120 15L129 39Q147 46 151 59L148 69L154 81Q153 106 136 109L108 110L96 95L92 68Z"
          />
          <path
            className="fill-paper"
            d="M117 66Q133 50 148 67L153 85Q150 108 130 106L105 101L111 78Z"
            stroke="none"
          />
          <path
            className="fill-coat-ginger"
            d="M85 34Q70 43 63 42Q47 47 30 72Q24 78 9 84C-3 95 19 108 44 102Q69 97 81 63L82 52"
          />
          <path
            className="fill-coat-chestnut"
            d="M8 92Q28 95 59 63L74 54C71 77 40 112 8 92Z"
            stroke="none"
          />
          <path
            className="stroke-coat-cream"
            d="M30 78Q48 62 64 58M51 80l11-12M87 41Q92 37 101 40M135 34Q141 29 147 32"
            strokeWidth="4.5"
          />
          <path d="M86 46Q95 39 103 45M134 41Q140 35 148 37" strokeWidth="4.8" />
          <path
            d="M88 53l6 1M105 55l-1 7M156 39l3 5M115 95h.1m30-3h.1m-2 4h.1M108 101Q120 106 128 102Q139 105 145 100M128 94v7"
            strokeWidth="2.85"
          />
          <path
            className="fill-coat-night"
            d="M111 83Q112 69 129 68Q145 67 146 81Q145 94 130 98Q113 97 111 83Z"
            strokeWidth="3"
          />
          <path
            d="M113 79Q121 63 143 75L142 81Q132 76 129 90L123 79Z"
            className="fill-rosewood"
            stroke="none"
          />
          <path d="M117 81l5 4M141 79l-6 5" className="stroke-muzzle-ink" strokeWidth="6" />
          <path d="M120 75l7-1" className="stroke-nose-pink" strokeWidth="3" />
        </g>
        <path
          d="M94 84Q66 76 53 90Q44 105 72 102Q99 103 103 95Q104 87 94 84Z"
          className="fill-paper"
        />
        <path d="M62 101q-2-5 2-8m6 8q-1-5 2-7" strokeWidth="2.4" />
      </g>
      <path d="M25 37l10-4-7 12 11-2M39 19l12-3-6 14 11-2M60 6l12 1-11 12 12 1" strokeWidth="3.1" />
    </Illustration>
  )
}

function LetterPaw({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path
        className="fill-paper"
        d="M-17 1C-17-10-10-15-1-15C10-15 17-9 17 2Q17 16 6 14Q1 18-6 14C-14 16-18 10-17 1Z"
      />
      <path d="M-6 14Q-8 9-6 5M6 14Q8 10 6 5" strokeWidth="2.5" />
    </g>
  )
}

export function PostDog({ className }: DrawingProps) {
  return (
    <Illustration viewBox="0 0 400 180" className={className}>
      {/* The top of the meadow is at y=135. The letter and paws hang over it. */}
      <g strokeWidth="3.4">
        {/* The pair on the left side of the panorama, nose to nose with the camera. */}
        <g data-dog="weiss">
          <path
            className="fill-paper"
            d="M60 135C58 119 62 107 75 99L79 83Q113 71 155 79L161 96Q184 100 188 135"
          />
          <path
            className="fill-petal"
            d="M76 90C93 100 136 101 159 88Q164 88 164 93L166 101C152 115 93 119 72 104Q71 97 76 90Z"
          />
          <path d="M80 96Q80 102 76 106M88 99L85 109M149 99L152 108" strokeWidth="2.1" />
          <path
            d="M144 96L155 92L158 104L147 108ZM148 98L152 97L154 102L150 104Z"
            fillRule="evenodd"
            className="fill-honey"
            strokeWidth="1.7"
          />
          <path d="M72 120Q79 110 91 120M149 118Q161 107 173 119" strokeWidth="2.3" />
          {/* Short cream ears, a dark-rimmed pink nose and the open pant in the photo. */}
          <g transform="matrix(.93 0 0 .89 24 -11)">
            <path
              className="fill-paper"
              d="M126 26Q143 19 153 30C176 35 175 59 159 72Q155 79 154 84Q149 92 137 84Z"
            />
            <path
              className="fill-coat-cream"
              stroke="none"
              d="M139 34Q155 31 164 46Q164 56 154 66L155 58L148 69Z"
            />
            <path
              className="fill-paper"
              d="M60 49C64 28 78 31 92 27Q112 22 127 25C143 28 145 47 143 63Q146 86 135 96Q129 113 116 122Q101 133 84 119Q69 111 64 96Q51 75 60 49Z"
            />
            <path
              className="fill-coat-shade"
              stroke="none"
              d="M141 52Q143 72 134 89L131 90L123 100L119 94Q133 81 135 67Z M68 80L80 96L99 115L88 116L71 98L62 90Z"
            />
            <path
              d="M72 38Q59 33 49 40C23 48 24 68 45 87Q56 99 60 81Q59 55 68 47"
              className="fill-paper"
            />
            <path
              d="M38 61C34 52 49 43 63 43Q51 56 53 73L48 71L46 77Q40 73 38 61Z"
              className="fill-coat-cream"
              stroke="none"
            />
            <path
              d="M43 69Q44 61 49 62C53 63 55 71 50 72Q47 75 43 69ZM49 77Q54 73 54 80Q49 82 49 77ZM46 51L50 47L48 54Z"
              stroke="none"
              className="fill-taupe"
              opacity=".69"
            />
            <path
              d="M35 61Q34 57 41 51M151 38q9 2 11 10M145 46l4 12M69 55q4-6 10-6M116 47q7-5 13 0"
              className="stroke-coat-silver"
              strokeWidth="2.35"
            />
            <path
              d="M70 61Q72 50 82 54L87 61L82 65L75 65ZM112 55Q117 44 129 50L131 57L124 61L117 59Z"
              stroke="none"
              className="fill-coat-cream"
            />
            <Eye x={78} y={59} r={4.25} angle={-9} />
            <Eye x={122} y={54} r={4.7} angle={5} />
            <path
              d="M78 93Q87 102 104 98Q120 100 126 89C122 103 119 111 117 120Q115 129 102 128Q92 128 90 119Q84 108 78 93Z"
              className="fill-muzzle-ink"
              strokeWidth="2.7"
            />
            <path
              d="M88 103Q91 95 102 99Q111 96 117 101Q119 114 108 119Q100 124 94 118Q89 112 88 103Z"
              className="fill-tongue"
              stroke="none"
            />
            <path
              d="M102 100L102 110M89 103Q97 101 102 103L116 101"
              className="stroke-rosewood"
              strokeWidth="2.2"
            />
            <path
              d="M90 113L93 118L94 117M115 113L112 118L111 117M98 121l1 .5m4 0h1m4 0 1-.7"
              className="stroke-paper"
              strokeWidth="2.4"
            />
            <path
              d="M77 91C79 77 91 70 103 72Q119 67 126 89Q124 100 105 99Q84 104 77 91Z"
              className="fill-paper"
              stroke="none"
            />
            <path
              className="fill-coat-shade"
              stroke="none"
              d="M90 88Q103 101 117 86L120 92Q115 98 105 98Q94 101 87 95Z"
            />
            <path
              d="M78 90Q82 103 104 99Q122 101 126 88M104 91V98M86 89h.1m3 4h.1m31-7h.1m-2 5h.1"
              strokeWidth="2.5"
            />
            <path
              d="M92 82Q94 72 104 72C115 71 121 79 115 87Q111 92 104 92C98 92 90 89 92 82Z"
              className="fill-ink"
              strokeWidth="2.35"
            />
            <path
              className="fill-nose-pink"
              stroke="none"
              d="M94 81Q95 75 103 76L106 74Q115 75 115 81L111 80L108 85L105 88L102 86L98 81Z"
            />
            <path
              d="M94 82Q98 78 101 84L99 86ZM115 81Q109 78 108 84L111 85Z"
              className="fill-muzzle-ink stroke-muzzle-ink"
              strokeWidth="2"
            />
            <path d="M98 77l4-1" strokeWidth="1.6" className="stroke-ivory" />
          </g>
          <g transform="rotate(3 125 136) translate(0 4)">
            <path className="fill-paper" d="M85 114Q124 115 168 113L169 157Q121 159 84 157Z" />
            <path d="M87 116L125 141L166 115M87 155L111 133M166 155L142 132" strokeWidth="2.4" />
            <path
              className="fill-petal"
              d="M125 148C119 143 107 136 114 131Q119 126 125 133Q132 126 137 132C141 138 130 145 125 148Z"
              strokeWidth="2.4"
            />
          </g>
          <LetterPaw transform="translate(78 136) rotate(-8)" />
          <LetterPaw transform="translate(174 135) rotate(9)" />
        </g>

        <g data-dog="stehohren">
          <path
            className="fill-coat-chestnut"
            d="M234 135Q238 115 250 104Q254 94 253 78L306 69Q314 82 314 99Q336 110 334 135"
          />
          <path
            className="fill-paper"
            d="M256 135Q262 126 259 113Q271 115 264 90L300 79Q299 104 309 110Q302 117 307 135Z"
            stroke="none"
          />
          <path
            className="fill-coat-black"
            d="M251 103Q275 116 315 98L319 108Q290 128 249 114Z"
            strokeWidth="2.4"
          />
          <path
            className="fill-coat-chestnut"
            fillRule="evenodd"
            d="M257 106L267 108L266 119L255 117ZM260 110L264 111L263 115L259 114Z"
            strokeWidth="1.8"
          />
          <path d="M302 104L306 114M308 102L312 111" strokeWidth="2.3" className="stroke-sand" />
          <circle cx="293" cy="124" r="6.3" strokeWidth="2.5" className="fill-honey" />
          <path d="M291 117L293 121" strokeWidth="2.3" />
          {/* The same pair is visible without the overlapping dog in entdecker.webp. */}
          <g transform="matrix(.202 0 0 .174 192 -2)" strokeWidth="15.5">
            <path
              className="fill-coat-chestnut"
              d="M259 410Q233 394 204 387Q190 380 175 348C129 306 88 246 85 220C78 192 116 214 145 233C197 274 253 285 281 309Q359 258 439 255C453 211 451 137 497 75C507 57 523 51 538 79Q574 147 563 215Q581 249 568 270Q545 295 533 340C557 420 532 469 513 512Q503 552 493 600Q477 648 431 649Q370 649 357 584Q350 544 307 507Q282 482 259 410Z"
            />
            <path
              className="fill-rosewood"
              d="M259 365C206 375 171 313 119 247Q171 282 235 299L265 322ZM473 264Q446 183 516 95C569 198 527 236 514 280Z"
              stroke="none"
            />
            <path
              className="fill-nose-pink"
              d="M235 344Q196 339 154 281Q221 307 235 344ZM498 235Q475 193 521 129Q552 198 520 230Z"
              stroke="none"
            />
            <path d="M247 333Q237 304 162 271M483 268Q440 186 518 97" strokeWidth="10" />
            <path
              className="fill-coat-cocoa"
              stroke="none"
              d="M392 270Q452 250 485 296L497 284L508 306L526 295Q505 316 527 356L520 454L454 502L396 382Z"
            />
            <path
              className="fill-coat-cream"
              stroke="none"
              d="M273 438C280 391 356 385 370 428Q345 496 399 560L360 578Q349 546 316 503Z"
            />
            <path
              className="fill-coat-shade"
              stroke="none"
              d="M396 400C422 353 468 319 510 371Q526 406 503 472L510 466L490 552L482 610L441 623L420 533Z"
            />
            <path
              className="fill-paper"
              stroke="none"
              d="M348 306Q363 288 394 295Q400 369 426 426L424 445Q438 498 468 542L499 526L494 566Q486 643 428 640Q362 643 365 578L373 567L392 617L437 563L402 501L378 412Z"
            />
            <path
              d="M285 427Q315 390 362 423M431 388Q461 348 504 369"
              className="stroke-paper"
              strokeWidth="17"
            />
            <path
              className="fill-coat-cocoa"
              d="M289 445Q308 411 336 441Q313 471 289 445ZM452 402Q464 361 499 380Q488 417 452 402Z"
              strokeWidth="7.5"
            />
            <g fill="currentColor" stroke="none">
              <circle cx="314" cy="440" r="13" />
              <circle cx="476" cy="392" r="13.5" />
              <circle className="fill-paper" cx="310" cy="435" r="5.2" />
              <circle className="fill-paper" cx="471" cy="386" r="4.5" />
            </g>
            <path
              className="fill-rosewood"
              d="M375 601C366 553 410 554 434 548Q468 543 467 586C469 617 391 655 375 601Z"
              strokeWidth="8"
            />
            <path d="M387 583Q400 567 435 563" className="stroke-nose-pink" strokeWidth="9" />
            <path
              d="M389 605Q405 592 410 613Q400 621 389 605ZM452 587Q433 586 437 605Q451 601 452 587Z"
              strokeWidth="4"
              className="fill-ink"
            />
            <path d="M427 615L434 642" strokeWidth="7" />
          </g>
          <LetterPaw transform="translate(246 136) rotate(-6) scale(.81)" />
          <LetterPaw transform="translate(316 136) rotate(7) scale(.83)" />
        </g>
        <path
          className="fill-petal"
          d="M200 31C195 27 185 21 186 14Q188 8 196 13C200 6 208 7 208 14Q208 22 200 31Z"
          strokeWidth="2.8"
        />
        <path d="M26 39l-10-5m18-6-5-10M356 39l7-10m1 19 14-4" strokeWidth="3" />
        <path
          d="M29 135q-4-10-9-13m17 12q-1-14 5-23m1 23 7-9M351 134l-6-8m13 8q0-13 6-20m2 20 9-9"
          strokeWidth="3"
          className="stroke-fern"
        />
      </g>
    </Illustration>
  )
}

function FrontPaws() {
  return (
    <g strokeWidth="3.1">
      <path d="M14 85Q16 68 33 73C45 77 41 98 29 96Q14 98 14 85ZM79 83C81 66 105 68 106 84Q104 96 94 95Q79 97 79 83Z" />
      <path d="M23 94v-7m8 7-1-8m59 7 1-7m7 7-1-7" strokeWidth="2.25" />
    </g>
  )
}

function BlackLab() {
  return (
    <g data-puppy="" data-dog="rotes-halsband">
      <path className="fill-coat-black" d="M25 79Q27 50 58 48Q94 47 96 81Z" />
      <path className="fill-poppy" d="M25 59Q53 82 91 56L94 65Q61 94 25 69Z" />
      <circle cx="60" cy="79" r="5" className="fill-honey" strokeWidth="2.3" />
      <g transform="translate(-19 -13) scale(.8)" strokeWidth="3.9">
        <path
          className="fill-coat-night"
          d="M61 41C41 45 37 75 43 94Q44 103 76 103L82 81M113 28Q147 29 153 49Q160 65 146 82Q139 89 135 66L129 55"
        />
        <path
          className="fill-coat-black"
          d="M51 62C52 42 79 25 100 24Q129 20 132 55L132 75Q134 95 117 101L100 114Q83 119 75 104L66 91Q52 78 51 62Z"
        />
        <path
          className="fill-coat-night"
          stroke="none"
          d="M92 32Q110 18 123 36L130 54L129 84Q128 95 109 103L114 81L104 65Q84 47 92 32Z"
        />
        <path
          className="fill-coat-smoke"
          stroke="none"
          d="M59 60Q59 45 82 34L75 42L88 43L77 50L83 57L78 78L68 70L61 70ZM72 84L84 77L101 97L95 107Q76 110 72 84Z"
        />
        <path
          d="M49 85Q42 64 54 51M134 39q9 7 11 14M91 39L98 34M102 39Q108 35 113 37M57 53l7-6M83 65l13-6"
          className="stroke-coat-smoke"
          strokeWidth="3.1"
        />
        <Eye x={65} y={58} r={5.5} narrow rim="amber" angle={8} />
        <Eye x={106} y={46} r={6.4} rim="amber" angle={-17} />
        <path
          className="fill-coat-black"
          d="M77 72Q84 67 95 66L111 73Q121 87 111 97L91 108Q80 108 75 97L72 88Z"
          stroke="none"
        />
        <path d="M85 96L89 101M77 100Q87 102 94 97L111 89M105 82h.1m3 4h.1" strokeWidth="3" />
        <g transform="rotate(-15 88 81)">
          <Nose x={88} y={81} scale={1.29} />
        </g>
        <path className="stroke-coat-shade" d="M84 107L88 109L97 106" strokeWidth="2.7" />
      </g>
      <g className="fill-coat-black">
        <FrontPaws />
      </g>
    </g>
  )
}

function AutumnLab() {
  return (
    <g data-puppy="" data-dog="herbstblatt">
      <path className="fill-coat-wheat" d="M24 80L28 50L90 47L95 81Z" />
      <g transform="translate(9 1) scale(.55)" strokeWidth="5.6">
        <path
          className="fill-coat-chestnut"
          d="M53 59C17 58 19 118 36 144L40 157L57 132M133 53Q167 54 162 89Q170 130 143 149L123 123Z"
        />
        <path
          className="fill-coat-wheat"
          d="M38 81Q38 50 65 35C88 22 119 23 140 52Q157 70 146 112L131 144Q128 155 116 150L74 148Q60 157 54 142Z"
        />
        <path
          className="fill-coat-ginger"
          stroke="none"
          d="M46 69Q51 52 73 47L69 56L61 78L46 78ZM104 39Q132 35 140 63L129 82Q118 68 108 52Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M48 94Q54 77 78 77L110 70Q132 74 136 89L122 146L63 147Z"
        />
        <path d="M44 70Q47 107 52 116M144 62L150 76M50 54l12-9M111 41q9-2 17 6" strokeWidth="3.7" />
        <Eye x={56} y={63} r={7.8} angle={-12} />
        <Eye x={121} y={59} r={8.25} angle={6} />
        <path
          className="fill-coat-smoke"
          d="M58 93Q87 83 115 97Q116 108 122 130Q121 151 110 142Q89 131 68 142Q48 146 58 93Z"
          stroke="none"
        />
        <path
          d="M56 120Q55 132 61 141Q72 132 85 134Q100 130 118 140Q122 138 122 119M84 111L85 132M55 108h.1m3 8h.1m61-12h.1m-4 9h.1"
          strokeWidth="4"
        />
        <path
          className="fill-coat-night"
          d="M55 94C57 79 76 74 92 77Q116 77 108 98Q101 114 84 114Q55 111 55 94Z"
          strokeWidth="4.25"
        />
        <path d="M59 89Q74 73 104 85" className="stroke-rosewood" strokeWidth="5" />
        <path
          d="M62 93Q70 83 73 98M104 92Q95 84 94 97"
          className="stroke-muzzle-ink"
          strokeWidth="7.5"
        />
        <path d="M68 84l11-3" className="stroke-coat-cream" strokeWidth="3.3" />
      </g>
      <g transform="translate(0 3) rotate(-8 60 22)" strokeWidth="2.25">
        <path
          d="M59 21Q39 28 12 10Q33 15 47 13L44 10L55 13L63 19Q76 1 101 9L85 15L91 19Q82 22 70 21L78 25Q72 28 59 21Z"
          className="fill-sunshine"
        />
        <path d="M36 17L61 21Q69 14 84 12M61 21L65 5" />
      </g>
      <g className="fill-coat-wheat">
        <FrontPaws />
      </g>
    </g>
  )
}

export function PriceDogs({ count }: { count: number }) {
  return (
    <Illustration viewBox="0 0 360 102" className="w-full">
      {count >= 3 && <BlackLab />}
      {count >= 2 && (
        <g transform="translate(120 0)">
          <AutumnLab />
        </g>
      )}
      <g data-puppy="" transform="translate(245 -1) scale(.96)" strokeWidth="2.45">
        <ScoutLogoDrawing />
      </g>
    </Illustration>
  )
}

export function FetchDogs({ className }: DrawingProps) {
  return (
    <Illustration viewBox="0 0 560 158" className={className}>
      {/* The pair in the tilted print just above the dachshunds. */}
      <g data-dog="wald">
        <path className="fill-coat-black" d="M92 80C52 66 66 32 41 36C51 49 34 83 84 96Z" />
        <path
          d="M49 61Q44 54 44 39Q53 37 57 53L54 50L55 60L52 57L52 63Z"
          className="fill-paper"
          stroke="none"
        />
        <path d="M31 38q-6 7 0 18M22 44q-3 3-2 8M25 92h21m-7 9h17" strokeWidth="2.7" />
        <path
          className="fill-ivory"
          d="M102 95L75 118L53 110Q45 101 39 110L40 117Q59 127 78 132L118 115M165 86L208 107L229 105C242 106 240 121 229 122L197 123L162 109"
        />
        <path
          className="fill-paper"
          d="M171 50L153 66C130 77 103 58 79 78C63 91 71 106 65 116L37 132C25 130 23 146 37 146L74 136Q93 132 108 112C128 112 143 122 163 115L187 131L209 137Q215 150 224 143C229 137 226 127 219 124L204 114L193 92Q200 86 208 61Z"
        />
        <path
          className="fill-coat-wheat"
          stroke="none"
          d="M69 114Q72 74 105 81Q144 104 147 115L108 110L89 127L70 135L63 121Z"
        />
        <path
          d="M70 107Q68 83 87 76Q96 68 123 71Q158 76 160 60L169 77Q147 83 150 102L146 96L144 107Q122 98 110 102L95 95L82 99Z"
          className="fill-coat-black"
          stroke="none"
        />
        <path
          d="M86 82l6-3m-2 8 7-4M108 112Q119 97 110 89M163 115L155 100M192 92l-7 7M36 135l3 5m176-3 3-5"
          strokeWidth="2.65"
        />
        <path d="M155 69Q181 89 197 84L201 74L161 52Z" className="fill-olive" />
        <g transform="translate(116 -10) scale(.79) rotate(7 89 87)" strokeWidth="4.65">
          <path
            className="fill-coat-night"
            d="M66 39Q45 33 37 44Q29 54 11 57Q31 65 38 60L56 81ZM116 39Q149 38 167 57L149 56Q142 73 123 82Z"
          />
          <path
            className="fill-coat-black"
            d="M50 72C51 50 55 38 77 37Q100 36 118 42Q137 55 130 81L131 97L123 94L119 114L115 110Q105 126 86 130Q67 130 57 112L54 116L52 104L46 108Z"
          />
          <path
            className="fill-coat-wheat"
            stroke="none"
            d="M47 98Q50 71 60 59L72 52L80 108L64 113ZM113 67L126 72L121 102L106 104Z"
          />
          <path
            className="fill-coat-silver"
            stroke="none"
            d="M53 66Q57 44 76 41L91 61L101 54L109 45Q127 49 125 64L116 63L122 70L118 86L112 78L115 89L56 93Z"
          />
          <path
            d="M78 40L93 39L100 56Q91 62 105 83L115 96L113 110L103 122L85 129L64 118L54 105L55 87L65 85L64 74L77 73Z"
            className="fill-paper"
            stroke="none"
          />
          <path
            d="M54 49L45 64M45 46L34 55M127 49L139 54M69 51l6 1M105 54l6-2"
            className="stroke-coat-smoke"
            strokeWidth="3.1"
          />
          <Eye x={72} y={61} r={5.5} narrow angle={-10} />
          <Eye x={113} y={63} r={5.9} narrow angle={15} />
          <path
            className="fill-ink"
            d="M63 93Q87 98 114 94Q109 111 99 118Q91 136 78 125Q69 120 63 93Z"
          />
          <path
            className="fill-tongue"
            stroke="none"
            d="M71 108Q74 99 84 106Q96 100 101 109Q93 126 78 120Z"
          />
          <path
            d="M72 110L75 116L78 113M97 114L99 117L102 110"
            className="stroke-paper"
            strokeWidth="2.7"
          />
          <path
            d="M59 90Q61 75 82 75Q107 72 115 94Q104 107 86 99Q68 106 59 90Z"
            className="fill-paper"
            stroke="none"
          />
          <path
            d="M60 91Q70 107 86 99Q103 107 117 92M87 94L86 99M69 89h.1m3 5h.1m32-5h.1"
            strokeWidth="3.2"
          />
          <Nose x={87} y={86} scale={1.08} />
        </g>
      </g>
      <g transform="rotate(-24 291 68)">
        <circle cx="291" cy="68" r="15" className="fill-honey" />
        <path
          d="M282 56q12 11 0 24m18-24q-12 11 0 24"
          strokeWidth="2.35"
          className="stroke-paper"
        />
      </g>
      <path d="M262 61l-7 4m10 7-7 6m14-34-4-10m21 5 1-11" strokeWidth="3.2" />
      <g data-dog="fuchs">
        <path
          className="fill-coat-ginger"
          d="M475 64Q510 61 532 33L531 40L539 33Q547 54 531 64L539 63Q513 90 485 77Z"
        />
        <path
          d="M509 59Q526 49 536 41L526 59L532 56Q531 63 513 67L497 71Z"
          className="fill-coat-cream"
          stroke="none"
        />
        <path d="M542 26q6 4 7 12m-1-18 6 6" strokeWidth="2.7" />
        <path
          className="fill-ivory"
          d="M456 99L457 131Q442 133 446 145L469 144L482 86M392 110Q362 126 340 126C328 124 318 139 335 141L379 137L411 114"
        />
        <path
          className="fill-coat-ginger"
          d="M392 83C420 98 443 42 478 53Q492 58 493 71C497 99 500 122 508 135Q516 151 486 148Q480 146 485 136L470 108Q456 110 448 105Q441 122 413 125Q396 151 364 150C351 150 356 135 371 134L393 111L389 97Z"
        />
        <path
          d="M487 121L501 126Q501 134 508 140Q511 148 488 146Q482 145 487 136L484 127Z"
          className="fill-paper"
          stroke="none"
        />
        <path
          d="M391 86L414 84L422 96L421 91Q439 103 421 115L414 112L411 123Q393 149 364 148C354 147 357 137 372 136L395 111Z"
          className="fill-paper"
          stroke="none"
        />
        <path
          d="M449 106q12-25 25-12m-3 14-1-6m-3 33-2 7m30-2 1 7m-125-4 3 5m8-6 2 4M444 94l-6 12m0-11-4 7M476 65l7 6m-16-5 5 5"
          strokeWidth="2.55"
        />
        <path d="M378 70Q403 75 396 110L410 103Q416 74 390 62Z" className="fill-ink" />
        <g transform="translate(284 3) scale(.86) rotate(-8 101 83)" strokeWidth="4.2">
          <path
            d="M85 42Q67 28 41 50L48 51Q36 60 46 79L59 73L70 68M119 42Q144 32 156 78L149 74L152 84Q137 83 126 68Z"
            className="fill-coat-ginger"
          />
          <path
            d="M67 43Q82 33 109 40Q134 42 138 70L146 87L139 85L141 95L135 92Q134 111 113 121L94 127L72 110L66 115L64 105L60 108Q49 103 51 84L45 87L51 70Q52 53 67 43Z"
            className="fill-coat-ginger"
          />
          <path
            d="M55 65Q70 55 74 75L83 97L93 115L82 112L72 103L67 107L61 99L55 100L58 89L52 81ZM118 53Q135 56 136 82L140 92L132 87L128 100L121 97L114 108L106 101Z"
            className="fill-coat-chestnut"
            stroke="none"
          />
          <path
            className="fill-coat-wheat"
            d="M71 46L84 41L98 44L99 71L86 89L70 82L73 77L66 75L77 72Z"
            stroke="none"
          />
          <path
            d="M55 48L42 56M57 54L47 63M135 50l10 13M129 47l8 5M75 91l2 5M128 82l-3 7"
            className="stroke-coat-wheat"
            strokeWidth="3.1"
          />
          <path
            className="fill-paper"
            stroke="none"
            d="M98 41L105 43L105 58L101 70Q117 76 116 96L110 103L97 98L82 99L79 91L85 76L94 71L99 58Z"
          />
          <path d="M72 67Q78 61 85 67M111 67Q117 60 124 67" strokeWidth="4" />
          <path
            d="M73 87Q79 105 86 119Q96 135 106 129Q116 122 113 110Q124 105 125 92Q112 102 102 97Q82 101 73 87Z"
            className="fill-muzzle-ink"
            strokeWidth="3.3"
          />
          <path
            d="M86 100Q84 118 97 124Q108 129 108 118Q107 112 102 101Z"
            className="fill-tongue"
            strokeWidth="2.8"
          />
          <path d="M111 111l4-1 1-5M98 106l3 7" className="stroke-coat-cream" strokeWidth="2.3" />
          <path d="M101 90l1 7M84 90h.1M114 89h.1" strokeWidth="3" />
          <Nose x={102} y={85} scale={0.88} pink />
        </g>
      </g>
    </Illustration>
  )
}
