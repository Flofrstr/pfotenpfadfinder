import { cn } from '@/lib/utils'

interface MuzzleDogProps {
  className?: string
}

export function MuzzleDrawing({ panting = false }: { panting?: boolean }) {
  return (
    <g transform="translate(17 0)">
      <g>
        <path
          d="M172 86Q185 59 215 27C231 10 238 17 239 34L239 86Z"
          className="fill-taupe"
          strokeWidth="4.8"
        />
        <path d="M202 81Q216 45 231 33L226 81Z" fill="currentColor" strokeWidth="2.3" />
        <path
          d="M346 191L361 151L321 137Q300 132 301 113Q298 93 281 88Q258 62 212 61L219 55L196 58L196 52L163 65L126 91Q106 105 99 133C93 153 77 165 73 190L82 184C80 201 69 214 61 227L72 222Q65 242 52 266Q78 299 117 314L111 306Q133 322 157 326L150 319Q176 332 207 333L200 327C226 329 244 318 254 308L252 316Q273 300 263 267Q260 258 265 251"
          className="fill-sand"
          strokeWidth="5.2"
        />
        <path
          d="M60 265Q77 240 91 206L91 218C110 198 116 168 139 155L168 170Q186 192 211 192L166 318L126 317Q90 300 60 265Z"
          className="fill-taupe"
          stroke="none"
        />
        <path
          d="M72 276Q141 256 174 209L174 218Q189 213 198 201L247 186L280 158L310 135L359 153L343 187L285 216Q254 237 261 262L255 257Q270 284 257 307L255 301Q242 321 222 324L225 319Q201 327 178 322L190 329L153 316L151 322Q130 317 111 302L111 308Q83 291 72 276Z"
          className="fill-paper"
          stroke="none"
        />
        <path
          d="M149 88L157 74Q196 70 220 84Q255 73 279 92Q254 89 237 116Q224 136 243 158Q206 141 193 128Z"
          className="fill-taupe"
          stroke="none"
        />
        <path
          d="M216 64Q262 68 280 92Q297 98 296 117L307 133L288 150L264 148L276 140Q293 120 274 98Q260 79 216 64"
          className="fill-paper"
          stroke="none"
        />
        <path
          d="M104 198q-4 14-13 25m18-14-6 15M199 192l13-10M207 197l7-6M232 298q0 7-5 12M239 298l-6 14M234 78l13 3M242 75l7 3"
          strokeWidth="2.55"
        />
        <path d="M244 101Q257 88 272 98Q259 98 249 107Z" className="fill-paper" stroke="none" />
        <path d="M247 102Q256 93 269 97" strokeWidth="3.1" />
        <g transform="translate(264 116) scale(1.05 1.05)">
          <path
            d="M-17 1C-11-8.5 0-13 9-7Q13-4 14 0C11 9-4 11-17 1Z"
            className="fill-paper"
            strokeWidth="3.1"
          />
          <circle cx="0" cy="-.4" r="8.7" className="fill-taupe" strokeWidth="2" />
          <circle cx="2" cy="-.6" r="6.3" fill="currentColor" stroke="none" />
          <circle cx=".6" cy="-3.8" r="2.65" className="fill-paper" stroke="none" />
          <path d="M-18 1C-11-8-4-11 4-10Q11-9 15-2" strokeWidth="3.8" />
          <path d="M-10 10Q-4 14 1 12" strokeWidth="2.3" />
        </g>
        <path
          d="M71 228C110 265 192 278 268 265Q272 276 269 290C183 304 104 290 60 252Z"
          className="fill-petal"
          strokeWidth="4.8"
        />
        <path d="M81 245Q124 277 196 281M166 269L162 293M181 271L179 294" strokeWidth="2.55" />
        <circle cx="208" cy="305" r="15" className="fill-honey" strokeWidth="3.9" />
        <path d="M208 284v13m-7 10 5 5 9-12" strokeWidth="2.9" />
      </g>
      {/* Only the jaw and tongue move inside the same wire basket. */}
      {panting ? (
        <g>
          <path
            d="M258 251L262 182L350 203L336 246Q317 269 290 239L281 232Z"
            className="fill-paper"
            stroke="none"
          />
          <path d="M265 251L280 229Q314 270 339 245" strokeWidth="4.7" />
          <path d="M259 182Q282 235 337 243L361 194Z" fill="currentColor" strokeWidth="3.2" />
          <path
            d="M288 216Q316 216 344 209C382 199 380 254 362 257Q347 258 345 234Q303 237 288 216Z"
            className="fill-petal"
            strokeWidth="3.6"
          />
          <path d="M342 218Q362 214 362 232" strokeWidth="2.5" />
        </g>
      ) : (
        <g>
          <path
            d="M258 251L262 185L332 168L357 196Q356 221 321 222Q290 224 263 249"
            className="fill-paper"
            stroke="none"
          />
          <path d="M265 251Q274 231 305 226C328 221 355 227 357 195" strokeWidth="4.6" />
        </g>
      )}
      <g>
        <path
          d="M312 134Q328 135 360 142Q378 160 367 188Q364 207 342 208Q318 214 281 193Q275 191 268 193"
          className="fill-paper"
          strokeWidth="4.6"
        />
        <path
          d="M332 143C332 134 365 133 373 142C383 153 369 171 356 174C345 172 332 152 332 143Z"
          fill="currentColor"
          strokeWidth="3.6"
        />
        <path
          d="M340 143Q351 138 362 142M373 153q-9-4-10 6"
          className="stroke-paper"
          strokeWidth="3"
        />
        <path
          d="M356 174q4 11 2 20M304 166h1m13-3h.5m-7 13h.5m13-3h1M243 181l8-5"
          strokeWidth="3.6"
        />
      </g>
      {/* The straps and open wires sit in front of the muzzle. */}
      <g>
        <path
          d="M120 111L144 119Q137 215 248 192L257 207Q111 239 120 111Z"
          className="fill-sage"
          strokeWidth="4.2"
        />
        <path
          d="M93 118Q91 109 106 96Q158 109 224 154L214 172Q159 134 93 118Z"
          className="fill-sage"
          strokeWidth="4.4"
        />
        <path
          d="M170 126L186 134L175 157L159 149ZM172 134L166 146L172 149L179 137Z"
          className="fill-honey"
          strokeWidth="2.7"
          fillRule="evenodd"
        />
        <path d="M171 141l13 6M163 193l15 5m8 2 7 1" strokeWidth="2.7" />
        <path
          d="M129 130Q89 104 94 22Q95 0 124 17Q152 28 184 69L188 62L195 83L202 81Q207 105 183 120"
          className="fill-sand"
          strokeWidth="5.55"
        />
        <path
          d="M124 111Q103 79 106 29L128 47L124 36Q165 58 169 100L158 89L156 108L144 98L139 123Z"
          className="fill-taupe"
          strokeWidth="3.75"
        />
        <path
          d="M124 113Q112 90 112 56L125 80L126 68L145 110L133 103L134 117Z"
          fill="currentColor"
          strokeWidth="2.1"
        />
        <path
          d="M102 123Q117 111 130 106L127 114Q143 108 157 114L152 119Q162 119 169 125C155 141 134 147 115 143L123 139Q110 135 98 141Q101 131 109 126Z"
          className="fill-sand"
          strokeWidth="3.8"
        />
        <path
          d="M111 24Q138 36 151 52M129 127l11-5m-4 11 12-6M169 76l5 8M178 87l1 7M166 168l9-5m-3 13 14-9"
          strokeWidth="2.75"
        />
        <path
          d="M116 47l8 14M141 62l11 18m-15-10 7 11"
          className="stroke-paper"
          strokeWidth="2.6"
        />
        {/* Open cheek bars and the wire basket share one contour in both poses. */}
        <path
          d="M210 155Q245 167 274 165L303 129M212 173L253 199L278 196M244 164L253 199L278 166"
          strokeWidth="3.6"
        />
        <path
          d="M253 198C259 223 280 266 305 277Q341 290 383 276Q399 270 402 253C411 222 414 183 410 151Q409 135 398 133Q362 125 303 129"
          strokeWidth="5.6"
        />
        <path
          d="M253 198C259 223 280 266 305 277Q341 290 383 276Q399 270 402 253C411 222 414 183 410 151Q409 135 398 133Q362 125 303 129"
          className="stroke-coat-shade"
          strokeWidth="1.45"
        />
        <path
          d="M273 165Q338 173 411 162M253 199Q323 215 412 198M265 228Q324 249 407 232M328 127Q316 178 316 225Q316 260 327 282M371 129C361 159 358 248 361 281M400 135C392 161 389 253 380 276M288 264Q337 276 399 262"
          strokeWidth="3.5"
        />
        <path d="M287 264Q286 214 305 130" strokeWidth="4" />
        <path
          className="fill-sage"
          strokeWidth="3.7"
          d="M299 125Q312 119 332 127L322 173Q305 176 284 165Z"
        />
        <path
          className="fill-taupe"
          strokeWidth="2.5"
          d="M300 124Q316 119 333 126L331 135Q314 130 297 133Z"
        />
        <path
          d="M314 133L305 169M376 131Q388 131 398 134M375 164l17-1M360 209v13M289 228l-1 6"
          className="stroke-paper"
          strokeWidth="1.6"
        />
        <circle cx="296" cy="158" r="4.3" className="fill-honey" strokeWidth="2.2" />
        <circle cx="315" cy="161" r="4.3" className="fill-honey" strokeWidth="2.2" />
        <path
          d="M200 141L226 153Q232 162 218 176L190 161Z"
          className="fill-sage"
          strokeWidth="3.7"
        />
        <circle cx="212" cy="160" r="5" className="fill-honey" strokeWidth="2.4" />
        <circle cx="253" cy="199" r="4.5" className="fill-honey" strokeWidth="2.4" />
      </g>
    </g>
  )
}

export function MuzzleDog({ className }: MuzzleDogProps) {
  return (
    <svg
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      viewBox="0 0 500 360"
      className={cn('text-ink', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <MuzzleDrawing />
    </svg>
  )
}
