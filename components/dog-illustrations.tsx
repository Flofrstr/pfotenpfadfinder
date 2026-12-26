import { ScoutGreeting } from '@/components/scout-greeting'
import { DogPortrait } from '@/components/dog-portrait'
import type { ReactNode } from 'react'
import { ScoutBackpack, ScoutHead } from '@/components/brand'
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
  return (
    <svg
      shapeRendering="geometricPrecision"
      role="group"
      aria-label="Hundezeichnungen"
      className={cn('ink-drawing overflow-visible text-ink', className)}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

export function TrailScout({ className }: DrawingProps) {
  const body =
    'M206 77C198 109 173 101 146 111Q115 119 116 159L99 182C91 196 104 202 113 200Q121 198 114 190L148 164Q173 169 204 162C219 181 234 192 247 194L263 193C277 193 271 181 259 183L233 148C248 132 253 107 252 81Z'
  const tail = 'M136 136C103 144 87 111 99 104Q109 99 111 112Q112 122 134 121'
  return (
    <Illustration viewBox="0 0 363 215" className={className}>
      <path d="M289 185h29" strokeWidth="2.8" />
      <ScoutGreeting>
        <g className="trail-tail">
          <path className="fill-scout-coat" stroke="none" d={tail} />
          <path
            stroke="none"
            className="fill-paper"
            d="M97 118C93 108 103 98 108 111Q109 118 114 121Q107 120 103 126Q99 123 97 118Z"
          />
          <path
            d="M98 123Q100 119 105 120L111 123L104 129Z"
            className="fill-scout-tan"
            stroke="none"
          />
          <path d={tail} fill="none" />
          <path d="M89 114Q85 104 94 96M81 109q-1-8 5-15" strokeWidth="2.6" />
        </g>{' '}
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
          d="M117 157Q118 120 147 111C175 102 199 109 206 77L234 84C225 104 229 125 213 143L209 139L201 148L189 141L184 151L165 141Q146 146 136 153L132 150Z"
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
            d="M171 110C195 104 212 129 244 127L239 139C210 140 198 119 173 124Z"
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
          <ScoutHead onBody />
        </g>
      </ScoutGreeting>{' '}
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
      <DogPortrait dog="langhaar">
        <g transform="translate(247 70) scale(-.49 .49)" strokeWidth="5.4">
          <path d="M488 138l5-12m-20 13-7-11" strokeWidth="4.3" />
          <path
            className="fill-coat-black"
            d="M450 207C465 195 476 184 470 169L475 173Q478 164 472 156C486 161 492 175 486 187L492 183Q482 212 454 222Z"
          />
          <path
            className="fill-coat-cocoa"
            d="M334 215Q326 224 331 239L330 251C318 257 319 266 328 266L343 266Q349 266 349 259L356 220ZM407 220C402 231 413 244 409 250C398 253 398 262 407 262L420 262Q426 262 426 256L436 227Z"
          />
          <path
            className="fill-coat-chestnut"
            strokeWidth="2.5"
            d="M330 251Q340 248 349 254L349 259Q349 266 343 266H328C319 266 318 257 330 251ZM409 250Q418 248 427 253L426 256Q426 262 420 262H407C398 262 398 253 409 250Z"
          />
          <path
            className="fill-coat-black"
            d="M331 192C333 208 325 229 340 240Q350 251 370 244C393 244 408 241 427 237Q445 233 463 226C472 204 450 191 412 196Q392 199 382 174L350 161Z"
          />
          <path
            className="fill-coat-cocoa"
            stroke="none"
            d="M333 219Q344 227 357 222Q352 229 355 235L349 233L345 241Q336 238 333 219Z"
          />
          <path
            className="fill-coat-black"
            d="M362 222Q365 235 364 245L364 255C353 259 352 273 364 273Q373 275 383 272Q388 270 387 262L389 240Q393 230 389 223M435 216C417 215 416 249 444 256C433 261 432 273 443 273L458 273Q470 273 466 261Q462 249 464 242Q468 230 464 219"
          />
          <path
            d="M364 255Q375 252 387 259C389 269 385 275 377 274Q369 276 365 273C351 276 352 259 364 255ZM444 256Q453 261 464 255Q471 266 461 272Q453 276 447 273C432 275 431 260 444 256Z"
            className="fill-coat-ginger"
            strokeWidth="2.7"
          />
          <path
            d="M328 265q0-4 2-7m6 7q0-4 2-6M365 272q-1-5 2-8m7 9q0-6 2-8M407 261q0-4 2-6m6 6q0-3 2-5M444 272q-1-4 2-8m7 8q-1-5 2-7"
            strokeWidth="2.45"
          />
          <path
            d="M403 204Q434 199 447 208M408 210l13-3M458 240q5-13-3-18M378 228q2 6 0 11M481 176q1 7-3 14"
            className="stroke-coat-smoke"
            strokeWidth="2.8"
          />
          <path
            d="M333 204Q351 221 379 198L384 206Q361 232 332 216Z"
            className="fill-sage"
            strokeWidth="2.8"
          />
          <circle cx="345" cy="223" r="4.7" className="fill-honey" strokeWidth="2.1" />
        </g>
        <g transform="translate(42 129) scale(.29)" strokeWidth="8.3">
          <path
            d="M68 32C28 25 15 66 12 102Q8 135 18 153L21 146Q34 163 55 142L62 122M130 31Q177 34 183 92Q191 119 178 158L174 151Q151 174 129 157L121 124Z"
            className="fill-coat-night"
          />
          <path
            d="M50 53Q54 24 90 23L87 20Q127 15 146 38Q163 66 137 101L131 118L120 128Q99 149 77 139L60 128Q48 118 50 53Z"
            className="fill-coat-black"
          />
          <path
            d="M62 36Q49 59 50 86Q48 140 25 155M132 31Q158 39 167 79Q177 139 157 159L157 150Q149 160 140 161L143 150Q126 153 119 140Q147 113 142 83"
            className="fill-coat-black"
          />
          <path
            d="M40 60Q26 87 28 122M32 130L28 141M36 116l8-40M154 71q9 28-2 64M142 143l6-27M167 102l-4 40M75 41l-14 10"
            className="stroke-coat-smoke"
            strokeWidth="3.6"
          />
          <path
            className="fill-coat-cocoa"
            stroke="none"
            d="M66 37Q73 25 86 31L84 36Q76 34 66 37ZM117 39Q127 24 141 42L137 47Q130 39 117 39ZM61 84Q84 80 114 93L131 88Q131 111 112 123L96 136L71 123L56 115Z"
          />
          <path
            className="fill-coat-smoke"
            stroke="none"
            d="M56 96Q57 69 84 69C104 69 120 85 115 102Q100 128 64 111Z"
          />
          <Eye x={73} y={51} r={9} rim="amber" angle={-10} />
          <Eye x={128} y={61} r={9.1} rim="amber" angle={18} />
          <path
            d="M88 51l-5 9M96 62l-8 7M67 100l3 5M103 106l3-4"
            className="stroke-coat-silver"
            strokeWidth="3.6"
          />
          <path
            d="M59 113Q68 120 84 118Q95 127 112 121M86 109L84 118M94 133Q87 134 82 131"
            strokeWidth="4"
          />
          <g transform="rotate(10 86 91)">
            <Nose x={86} y={91} scale={2.03} />
          </g>
        </g>
      </DogPortrait>
      <path strokeWidth="2.6" d="M93 204l41-1m140-4 14 2" />
    </Illustration>
  )
}

export function CaneCorso({ className }: DrawingProps) {
  return (
    <Illustration viewBox="0 0 208 178" className={className}>
      <DogPortrait dog="cane-corso">
        <path
          className="fill-coat-black"
          d="M37 151Q40 126 60 108L148 96Q154 117 168 126Q178 136 178 151Z"
        />
        <path
          className="fill-coat-night"
          stroke="none"
          d="M62 112L142 105Q151 124 157 136Q134 145 106 144L79 143Z"
        />
        <path className="fill-paper" d="M95 149L104 145L111 136L117 145L131 149Z" stroke="none" />
        <path className="fill-sage" d="M55 111Q93 153 153 108L160 119Q108 162 48 124Z" />
        <path className="stroke-olive" strokeWidth="2.5" d="M137 123l3 5m4-9 3 5" />
        <g transform="translate(-2 -9) rotate(-20 102 78)" strokeWidth="4">
          <path
            className="fill-coat-night"
            d="M57 30C41 24 16 28 11 45C7 60 11 94 18 105C24 113 35 99 40 87L53 58M145 27C161 23 189 26 195 42C201 56 198 88 193 100Q188 111 177 97Q165 83 159 58"
          />
          <path
            className="fill-coat-black"
            d="M39 64C38 34 56 16 80 15Q93 14 103 16C123 11 150 14 161 33Q170 47 166 75C164 95 158 111 141 123Q120 139 87 134Q62 132 51 111C39 95 38 81 39 64Z"
          />
          <path
            className="fill-coat-night"
            stroke="none"
            d="M132 18Q163 23 164 55C164 80 159 97 147 106L135 88L145 71Q121 69 122 54L139 43Q149 31 132 18ZM48 57Q59 45 80 55Q79 70 53 73Z"
          />
          <path
            className="stroke-coat-smoke"
            d="M20 79Q15 45 33 39M173 36Q188 44 188 68M54 43Q62 29 77 28M97 29L98 41M106 36L104 48M61 75L53 82M145 75L150 83"
            strokeWidth="3"
          />
          <path
            d="M50 53Q61 40 77 47M124 47Q136 38 149 47"
            className="stroke-coat-smoke"
            strokeWidth="3.3"
          />
          <Eye x={66} y={60} r={9.1} rim="amber" angle={-6} />
          <Eye x={137} y={60} r={9.2} rim="amber" angle={5} />
          <path d="M76 111Q76 147 104 144Q131 144 133 109Z" className="fill-coat-night" />
          <path
            d="M89 133Q100 124 117 133L113 134L115 136Q105 141 94 138L96 136Z"
            className="fill-coat-shade"
            stroke="none"
          />
          <path
            className="fill-coat-smoke"
            d="M61 94C63 79 78 69 86 68Q102 61 118 67C139 75 145 87 144 111Q144 135 134 137C122 140 117 123 103 124C91 125 86 140 73 137Q58 135 61 94Z"
            strokeWidth="3.7"
          />
          <path
            className="fill-coat-black"
            d="M66 103Q70 73 100 73Q136 71 139 106L135 102Q138 119 131 126L130 122Q122 126 104 117Q92 119 75 128L77 121Q66 119 68 100Z"
            stroke="none"
          />
          <path
            d="M102 97L103 124M78 108h.1m-5 5h.1m9 2h.1M124 106h.1m6 5h.1m-10 3h.1"
            strokeWidth="3.1"
          />
          <path
            d="M66 111Q66 124 73 128M137 114l-2 9"
            className="stroke-coat-silver"
            strokeWidth="3"
          />
          <Nose x={101} y={91} scale={1.84} />
        </g>
        <g className="fill-coat-black" strokeWidth="4">
          <path d="M28 153Q28 130 48 129C65 127 77 137 77 155Q78 167 66 167Q58 173 48 169Q28 171 28 153Z" />
          <path d="M131 155C130 139 143 129 157 129Q180 128 181 153Q181 170 165 168Q157 173 146 168Q131 169 131 155Z" />
        </g>
        <path
          d="M46 169q-4-5-2-14m20 13q-4-5-2-13M147 168q-2-6 1-13m17 13q-3-7 0-13"
          strokeWidth="3.1"
        />
        <path d="M37 146q2-7 11-9m94 8q5-7 12-8" strokeWidth="3" className="stroke-coat-smoke" />
      </DogPortrait>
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
      <DogPortrait dog="schlappohren">
        <path
          className="fill-coat-wheat"
          d="M72 76C103 16 205 6 227 57Q242 85 217 94C183 101 144 94 109 95Z"
        />
        <path
          className="fill-coat-ginger"
          stroke="none"
          d="M119 46Q157 11 210 42Q175 35 167 57Q144 47 119 46Z"
        />
        <path d="M147 73Q156 38 196 51M169 60l-6 7m13-8-6 7m-24-29q14-6 28-5" strokeWidth="2.45" />
        <path
          className="fill-coat-wheat"
          d="M215 61Q227 85 194 87C168 89 147 76 146 91C148 103 179 100 195 100Q237 102 230 65"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M166 87Q148 82 148 91Q149 98 174 98L167 93L176 92Z"
        />
        <path d="M227 78Q223 89 210 92" strokeWidth="2.3" />

        <path
          className="fill-coat-chestnut"
          stroke="none"
          d="M117 54Q137 55 146 81Q134 75 119 83Z"
        />
        <path
          className="fill-paper"
          d="M83 76Q116 66 146 84C161 95 148 105 119 102Q101 105 88 100Z"
        />
        <path d="M137 100l-3-7m10 5-2-5" strokeWidth="2.4" />
        <g transform="translate(5 8) scale(.77)" strokeWidth="4.6">
          <path
            className="fill-coat-ginger"
            d="M140 30C160 25 188 52 199 67Q208 80 189 82C173 82 158 69 149 56Z"
          />
          <path
            className="fill-coat-chestnut"
            stroke="none"
            d="M144 40Q161 37 194 73Q175 86 149 53Z"
          />
          <path
            className="fill-coat-wheat"
            d="M74 46C86 5 154 3 159 53Q160 62 155 71C154 94 159 105 142 111Q124 120 103 107Q89 102 83 85Z"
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
          <path d="M85 44Q94 52 104 44M133 39Q141 46 150 38" strokeWidth="4.8" />
          <path
            d="M114 94h.1m30-3h.1m-2 4h.1M108 101Q120 106 128 102Q139 105 145 100M128 94v7"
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
          d="M94 84Q66 76 53 90C46 102 58 106 66 103Q76 105 81 102C104 104 110 88 94 84Z"
          className="fill-paper"
        />
        <path d="M66 103q-2-6 2-9m12 8q-1-4 2-7" strokeWidth="2.4" />
      </DogPortrait>
      <path d="M25 37l10-4-7 12 11-2M39 19l12-3-6 14 11-2M60 6l12 1-11 12 12 1" strokeWidth="3.1" />
    </Illustration>
  )
}

export function PostDog({ className }: DrawingProps) {
  // Both portraits share one print. Separate silhouettes preserve their individual
  // hit areas and let the photo dialog reuse either dog without its neighbour.
  return (
    <Illustration viewBox="0 -14 1870 939" className={className}>
      <defs>
        <pattern id="briefmotiv" patternUnits="userSpaceOnUse" width="1870" height="841">
          <image href="/illustrationen/brief.webp" width="1870" height="841" />
        </pattern>
      </defs>
      <g>
        <DogPortrait dog="weiss">
          <path
            stroke="none"
            fill="url(#briefmotiv)"
            d="M253 336Q224 292 285 247L246 269Q249 250 279 230L266 233C286 209 314 213 341 189L319 186Q345 168 378 167L354 160Q380 130 436 141Q503 94 575 98Q610 64 649 71L629 89Q662 70 683 84L663 92C698 88 722 77 743 88L720 97Q764 101 793 124L783 120Q809 145 798 178L791 165Q804 183 789 214L785 202Q783 228 770 247C755 287 786 346 710 308Q705 329 721 359Q725 372 708 365L719 402Q720 412 709 405L717 431Q717 438 708 432L719 467Q720 480 710 470L718 510Q730 508 741 558Q788 589 795 610L789 611L806 639C896 671 870 794 802 774Q783 786 760 776L760 807Q761 818 748 818Q570 824 397 817Q387 817 389 782Q366 788 351 776C291 794 270 704 307 665Q314 627 336 607L325 609Q330 583 377 554Q391 503 406 509L419 482Q397 496 420 460Q390 473 417 440Q396 446 411 413L411 399C391 452 350 453 324 407C308 374 283 382 267 348L268 361Q254 350 259 320Z"
          />
        </DogPortrait>
        <DogPortrait dog="stehohren">
          <path
            stroke="none"
            fill="url(#briefmotiv)"
            d="M1211 210Q1266 181 1326 185C1328 143 1396 -6 1429 10C1451 19 1469 124 1455 170Q1472 206 1432 250L1417 288Q1419 335 1402 380Q1393 449 1419 535Q1435 536 1448 569C1501 606 1542 672 1537 744Q1531 792 1486 784Q1458 796 1434 779Q1404 783 1388 742Q1296 755 1194 742Q1184 784 1149 779Q1120 797 1096 781C1051 791 1027 735 1054 693Q1073 626 1141 577Q1150 531 1172 531Q1202 442 1185 395C1156 342 1174 337 1151 320Q1132 309 1119 292Q1071 283 1071 246C1036 219 1000 91 1041 103Q1105 112 1211 210Z"
          />
        </DogPortrait>
        <path
          stroke="none"
          fill="url(#briefmotiv)"
          d="M916 59C960 -1 1024 93 926 154C808 82 871 15 916 59Z"
        />
      </g>
      <path d="M74 158l51 27m12-103 27 51M1699 135l-37 49m38 46 69-25" strokeWidth="16" />
      <path
        d="M94 586q29 23 43 65m36-6q-4-60 25-109m4 110 35-45M1608 611l32 40m33 0q1-54 32-95m5 95 44-43"
        strokeWidth="15"
        className="stroke-fern"
      />
    </Illustration>
  )
}

export function PriceDogs({ children }: { children: ReactNode }) {
  return (
    <Illustration viewBox="0 0 360 102" className="w-full">
      {children}
    </Illustration>
  )
}

export function FetchDogs({ className }: DrawingProps) {
  return (
    <Illustration viewBox="0 0 560 158" className={className}>
      {/* The pair in the tilted print just above the dachshunds. */}
      <DogPortrait dog="wald">
        <path className="fill-coat-black" d="M92 80C52 66 66 32 41 36C51 49 34 83 84 96Z" />
        <path
          d="M49 61Q44 54 44 39Q53 37 57 53L54 50L55 60L52 57L52 63Z"
          className="fill-paper"
          stroke="none"
        />
        <path d="M31 38q-6 7 0 18M22 44q-3 3-2 8M18 86h21m-29 11h13" strokeWidth="2.7" />
        <path
          className="fill-ivory"
          d="M100 88Q77 94 68 108L52 100C46 90 34 92 32 99Q29 107 41 112L63 125Q78 133 104 111ZM165 86Q192 100 207 103L226 100C236 96 242 103 240 110Q238 120 224 118L203 122Q179 118 162 109"
        />
        <path
          className="fill-paper"
          d="M174 44Q159 71 131 69C112 69 96 64 79 78C63 91 71 106 64 115L42 128C31 125 23 134 28 142Q34 151 47 144L73 136Q93 132 108 112C128 112 143 122 163 115Q182 131 203 136C205 148 217 151 223 142C230 133 224 125 217 122L202 111Q194 97 194 82L208 61Z"
        />
        <path
          className="fill-coat-wheat"
          stroke="none"
          d="M69 114Q72 74 105 81Q144 104 147 115L108 110Q98 125 69 135L63 121Z"
        />
        <path
          d="M69 108C69 95 69 86 79 78C96 64 112 69 131 69Q152 70 166 53L165 76Q146 83 150 102L146 96L144 107Q122 98 110 102L95 95L82 99Z"
          className="fill-coat-black"
          stroke="none"
        />
        <path
          d="M86 82l6-3m-2 8 7-4M108 112Q119 97 110 89M163 115Q156 108 155 99M34 134q4 2 4 7m3-10q4 1 4 7M210 141q0-5 5-7m1 11q0-5 5-7M38 109l3-5M231 116l-1-4M224 117l-1-4"
          strokeWidth="2.65"
        />
        <path d="M150 69Q164 93 195 88L196 96C175 104 154 90 144 72Z" className="fill-olive" />
        <g transform="translate(116 -10) scale(.79) rotate(7 89 87)" strokeWidth="4.65">
          <path
            className="fill-coat-night"
            d="M69 39Q47 27 33 41Q22 51 9 53C15 61 25 61 34 59Q39 73 55 81ZM112 40Q133 31 146 40Q156 47 170 49Q163 57 150 56Q144 73 125 81Z"
          />
          <path
            className="fill-coat-black"
            d="M49 73C48 50 61 35 82 35Q123 30 132 64Q134 73 130 81L131 97L125 94Q120 122 89 130Q67 130 57 112L54 116L52 104L47 106Z"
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
            d="M79 38L96 37Q100 46 95 59Q92 69 106 77Q118 87 117 100L105 117Q96 130 84 127Q68 125 58 100Q55 85 67 79Q79 67 79 38Z"
            className="fill-paper"
            stroke="none"
          />
          <path
            d="M54 49L45 56M45 46L34 50M127 49L139 52M65 51q3-2 7-1M106 52q6-3 10-1"
            className="stroke-coat-smoke"
            strokeWidth="3.1"
          />
          <Eye x={69} y={62} r={5.65} rim="amber" angle={-9} />
          <Eye x={111} y={62} r={6} rim="amber" angle={7} />
          <path
            className="fill-ink"
            d="M62 93Q87 98 114 94Q109 111 99 118C91 132 80 131 73 119Q69 115 62 93Z"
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
          <Nose x={87} y={84} scale={1.12} />
        </g>
      </DogPortrait>
      <g transform="rotate(-24 291 68)">
        <circle cx="291" cy="68" r="15" className="fill-honey" />
        <path
          d="M282 56q12 11 0 24m18-24q-12 11 0 24"
          strokeWidth="2.35"
          className="stroke-paper"
        />
      </g>
      <path d="M262 61l-7 4m10 7-7 6m14-34-4-10m21 5 1-11" strokeWidth="3.2" />
      <DogPortrait dog="fuchs">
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
          d="M447 96Q456 107 450 128C436 131 436 145 448 145L460 145Q466 145 467 137L479 90M392 102C375 117 364 123 344 124C335 122 326 126 326 134Q326 143 342 141L378 136L411 114"
        />
        <path
          className="fill-coat-ginger"
          d="M382 69C414 116 444 42 478 53Q492 58 493 71C496 95 499 121 508 135C514 150 501 151 495 148Q483 151 484 137L470 108Q456 110 448 105Q441 122 413 125Q397 144 374 149Q353 154 356 142Q357 134 371 132Q383 123 389 110Q378 103 368 93Z"
        />
        <path
          d="M487 121L501 126Q501 134 508 140Q511 148 488 146Q482 145 487 136L484 127Z"
          className="fill-paper"
          stroke="none"
        />
        <path
          d="M370 91L386 76Q396 85 411 86Q425 92 428 103L422 99Q433 108 416 117L414 114C406 136 386 147 365 148Q347 143 372 134Q386 125 392 111Z"
          className="fill-paper"
          stroke="none"
        />
        <path
          d="M449 106q12-25 25-12m-3 14-1-6M448 144l2-5m5 5 1-4M493 141l-1 6m7-5-1 5M337 140l2-5m6 4 1-4M367 144l3 5m6-7 2 5M444 94l-6 12m0-11-4 7M476 65l7 6m-16-5 5 5"
          strokeWidth="2.55"
        />
        <path
          d="M389 72Q407 96 383 109L392 114Q421 102 410 77Z"
          className="fill-coat-night"
          strokeWidth="2.8"
        />
        <g transform="translate(284 3) scale(.86) rotate(-8 101 83)" strokeWidth="4.2">
          <path
            d="M85 42Q63 30 39 48L45 51Q32 61 39 81L55 72L70 68M118 40Q144 29 162 74L154 71L154 82Q137 83 126 68Z"
            className="fill-coat-ginger"
          />
          <path
            d="M67 43Q82 33 109 40Q134 42 138 70L146 87L139 85L141 95L135 92Q134 111 113 121Q89 135 72 110L66 115L64 105L60 108Q49 103 51 84L45 87L51 70Q52 53 67 43Z"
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
            d="M85 103Q98 98 104 104Q119 119 110 128C101 137 87 120 85 103Z"
            className="fill-tongue"
            strokeWidth="2.8"
          />
          <path d="M114 110l1-5M98 107q2 6 6 9" className="stroke-coat-cream" strokeWidth="2.3" />
          <path d="M101 90l1 7M84 90h.1M114 89h.1" strokeWidth="3" />
          <Nose x={102} y={85} scale={0.88} pink />
        </g>
      </DogPortrait>
    </Illustration>
  )
}
