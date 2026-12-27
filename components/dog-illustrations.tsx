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

function LetterPaw({ transform }: { transform: string }) {
  return (
    <g transform={transform}>
      <path
        className="fill-paper"
        d="M-17 1C-18-10-10-16 0-16C11-16 18-9 17 2Q17 16 6 14Q0 19-6 14C-14 16-18 10-17 1Z"
      />
      <path d="M-6 14Q-8 9-6 5M6 14Q8 10 6 5" strokeWidth="2.55" />
    </g>
  )
}

function LetterCarrier() {
  return (
    <DogPortrait dog="weiss">
      <path
        className="fill-paper"
        d="M62 149Q63 136 73 127L69 128Q72 122 82 117Q92 108 87 78L141 61Q143 100 154 112Q165 116 171 126L166 125Q179 136 178 151Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M93 89Q123 93 143 77Q142 101 117 112L118 108Q107 113 95 108L98 106Z"
      />
      <path
        className="fill-petal"
        d="M86 108C101 122 136 119 152 108Q156 110 157 119C139 132 95 132 81 118Q82 111 86 108Z"
      />
      <g transform="rotate(-17 147 118)" strokeWidth="2.5">
        <rect x="138" y="110" width="18" height="15" rx="3" className="fill-honey" />
        <path d="M143 115h8v5h-8Z" className="fill-petal" strokeWidth="1.8" />
      </g>
      {/* The head follows the landmarks in the square portrait, including the uneven ears. */}
      <g transform="translate(34 -15) scale(.278)" strokeWidth="12">
        <path
          className="fill-paper"
          d="M325 142Q355 110 404 100L393 112Q433 113 459 137L450 135Q490 149 504 177L494 173Q515 205 479 238C448 269 454 311 430 311Q398 312 395 260Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M388 125Q431 130 467 159L451 154Q500 185 471 218L468 200Q457 217 451 250Q429 184 388 125Z"
        />
        <path
          d="M449 160Q473 169 477 184M420 168Q433 179 436 196"
          className="stroke-sand"
          strokeWidth="8"
        />
        <path
          className="fill-paper"
          d="M122 176Q166 118 245 128C283 129 341 102 375 145Q401 171 405 225Q417 259 400 292L410 286Q397 322 364 343C340 367 345 403 321 427Q293 455 258 428C225 400 232 363 193 345Q163 327 157 307L163 309Q128 276 122 176Z"
        />
        <path
          className="fill-coat-shade"
          stroke="none"
          d="M368 153Q394 175 398 230Q405 278 377 301L380 283Q394 213 368 153ZM167 252Q172 303 209 315L224 343Q177 325 167 252Z"
        />
        <path
          className="fill-paper"
          d="M199 128Q166 117 140 126L153 131Q112 134 88 168L102 164Q59 189 52 228L63 216C39 271 82 271 104 312C125 350 158 324 154 281Q146 209 166 181"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M142 151Q107 166 81 210L96 201Q74 228 80 255Q98 229 108 224L104 241Q115 241 123 260Q121 206 148 179L130 190Z"
        />
        <path
          className="fill-taupe"
          opacity=".7"
          stroke="none"
          d="M90 254Q96 233 108 237Q118 246 123 267Q112 276 90 254ZM106 280Q116 276 121 288Q125 301 113 295ZM102 203Q105 193 120 192L111 205Z"
        />
        <path
          className="fill-coat-shade"
          stroke="none"
          d="M176 231Q190 179 224 207L236 235Q211 250 176 231ZM319 214Q327 170 359 183Q383 190 384 215Q362 237 332 227L343 246Q321 232 319 214Z"
        />
        <Eye x={209} y={223} r={16} rim="brown" angle={-6} />
        <Eye x={351} y={207} r={16.5} rim="brown" angle={5} />
        <path
          className="fill-muzzle-ink"
          d="M209 326Q237 354 294 340Q336 349 358 321Q353 358 338 387C329 402 341 442 293 444C247 445 257 422 242 392Q214 351 209 326Z"
          strokeWidth="9"
        />
        <path
          className="fill-rosewood"
          stroke="none"
          d="M236 373Q255 339 285 354Q312 336 336 363L326 405Q299 450 254 415Z"
        />
        <path
          className="fill-tongue"
          stroke="none"
          d="M242 385Q253 354 288 365Q328 350 329 381Q319 412 287 405Q257 411 242 385Z"
        />
        <path d="M287 360L286 386" className="stroke-rosewood" strokeWidth="7" />
        <path
          d="M267 419Q251 418 247 387Q262 398 270 415Q295 427 312 413Q322 391 333 385Q331 412 318 418Q295 442 267 419Z"
          className="fill-paper"
          stroke="none"
        />
        <path d="M280 421v5m11-4v7m12-8v4" className="stroke-rosewood" strokeWidth="4" />
        <path
          className="fill-coat-shade"
          stroke="none"
          d="M211 324Q251 350 295 322Q325 343 352 319Q346 351 294 344Q239 358 211 324Z"
        />
        <path d="M209 326Q237 360 295 344Q338 353 358 321M295 344L294 325" strokeWidth="9" />
        <Nose x={293} y={297} scale={3.02} />
        <path
          d="M261 293Q266 277 282 278L295 275Q318 273 325 290Q314 285 306 298Q290 317 282 299Q277 291 261 293Z"
          className="fill-nose-pink"
          stroke="none"
        />
        <path d="M271 285l10-3" strokeWidth="6" className="stroke-paper" />
      </g>
      <path className="fill-paper" d="M84 134Q126 135 162 133L163 181Q120 183 84 181Z" />
      <path d="M86 136L122 161L160 135M86 179L108 155M162 179L139 155" strokeWidth="2.65" />
      <path
        className="fill-petal"
        d="M122 164C116 160 105 152 112 147Q116 143 122 149Q129 142 134 148C138 153 127 162 122 164Z"
        strokeWidth="2.8"
      />
      <LetterPaw transform="translate(78 154) rotate(-7)" />
      <LetterPaw transform="translate(167 154) rotate(7)" />
    </DogPortrait>
  )
}

function PointyEars() {
  return (
    <DogPortrait dog="stehohren">
      <path
        className="fill-coat-chestnut"
        d="M224 153Q225 134 246 119Q255 103 255 68L298 65Q295 102 307 118Q325 129 327 154Q282 165 224 153Z"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M265 87L292 88L294 116L299 136L295 134Q301 141 302 156Q280 159 257 157L261 142L257 144Q266 121 265 87Z"
      />
      <circle cx="286" cy="142" r="7.5" className="fill-honey" strokeWidth="2.8" />
      <path
        className="fill-scout-coat"
        d="M249 113Q275 132 305 113Q309 114 310 122Q281 145 244 124Q244 117 249 113Z"
      />
      <path d="M286 132v7M251 125l4-10 10 4-4 11Z" className="fill-taupe" strokeWidth="2.6" />
      <g transform="translate(201 -13) scale(.242)" strokeWidth="14">
        <path
          className="fill-coat-chestnut"
          d="M216 265C185 241 129 222 91 192Q49 168 73 215Q99 274 140 304C149 327 176 329 206 348Q224 407 260 435C284 456 272 503 308 528C332 548 378 538 393 508Q401 456 417 422C434 373 438 329 424 283Q437 251 450 234Q462 212 445 193C456 171 441 61 410 67C382 73 361 175 350 222Q280 221 216 265Z"
        />
        <path
          className="fill-coat-cocoa"
          stroke="none"
          d="M213 276Q163 243 92 213L164 300L195 331Q190 297 213 276ZM355 237Q365 142 414 86L420 201L396 244Q419 272 419 318Q398 272 355 267L366 264Q334 235 297 237L327 232Z"
        />
        <path
          className="fill-nose-pink"
          stroke="none"
          d="M190 306Q167 290 160 301Q107 264 90 207Q160 243 178 279L168 276ZM377 230C376 180 395 112 414 98Q438 142 425 199Q441 216 420 233L410 226L408 245Z"
        />
        <path
          className="fill-petal"
          stroke="none"
          d="M152 280Q113 247 104 226Q147 249 158 274ZM389 196Q388 151 410 119L415 163Q405 163 389 196Z"
        />
        <path
          d="M171 308l13 7M425 178q-17 13-21 29"
          className="stroke-coat-cocoa"
          strokeWidth="9"
        />
        <path
          className="fill-sand"
          stroke="none"
          d="M219 360Q228 328 275 328L262 319Q290 318 309 344L331 352Q339 308 375 293L372 300Q393 297 421 318Q430 353 406 431L403 416Q396 460 386 497Q371 535 339 530Q301 534 291 490Q284 442 252 411Z"
        />
        <path
          className="fill-coat-shade"
          stroke="none"
          d="M349 320Q384 286 414 320Q388 308 360 328L354 344ZM351 356Q394 363 414 344L399 375L404 370Q390 415 385 460Q355 394 351 356Z"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M277 264L293 261L298 252L308 253Q328 327 332 363Q342 398 364 432L363 419Q391 442 385 500Q358 540 325 529Q289 515 290 476L303 490Q328 454 317 424L315 435Q310 381 301 343L300 352Q295 299 277 264Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M224 365Q227 338 253 340L247 336Q284 339 292 368L277 357Q249 352 224 365ZM232 382Q255 392 279 373L271 395L284 391L275 405L288 421Q251 416 232 382Z"
        />
        <path
          d="M232 354Q245 340 262 348M356 318Q371 302 390 307"
          className="stroke-paper"
          strokeWidth="9"
        />
        <Eye x={252} y={370} r={14} rim="amber" narrow angle={-7} />
        <Eye x={378} y={332} r={15} rim="amber" narrow angle={-23} />
        <path
          opacity=".65"
          d="M294 477Q293 447 309 419Q316 455 343 459L330 495Z"
          className="fill-coat-chestnut"
          stroke="none"
        />
        <g transform="rotate(-13 335 489)">
          <path d="M335 508V518Q325 521 316 518M335 518Q346 521 355 517" strokeWidth="7.5" />
          <Nose x={335} y={486} scale={2.75} pink />
          <path
            className="fill-nose-pink"
            stroke="none"
            d="M302 479Q307 461 334 461Q361 461 368 478Q359 473 351 482Q347 495 336 492Q323 494 321 482Q317 474 302 479Z"
          />
          <path d="M314 473q5-4 12-4" className="stroke-petal" strokeWidth="5" />
        </g>
      </g>
      <LetterPaw transform="translate(239 155) rotate(-5) scale(.93)" />
      <LetterPaw transform="translate(314 155) rotate(6) scale(.93)" />
    </DogPortrait>
  )
}

export function PostDog({ className }: DrawingProps) {
  return (
    <Illustration viewBox="0 -12 400 216" className={className}>
      <LetterCarrier />
      <PointyEars />
      <path
        className="fill-petal"
        d="M194 31C188 27 175 19 182 12Q187 7 192 13C196 5 205 8 205 15Q205 22 194 31Z"
        strokeWidth="3"
      />
      <path d="M24 47l-15-6m25-6-10-14M360 42l10-14m2 25 16-5" />
      <path
        d="M29 145q-4-10-10-14m18 13q-1-14 5-23m2 23 8-10M350 144l-7-9m15 9q0-12 6-21m2 21 10-10"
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
