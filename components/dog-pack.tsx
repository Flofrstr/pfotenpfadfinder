import { ScoutBackpack, ScoutHead } from '@/components/brand'
import { Eye, Nose } from '@/components/dog-features'

// The red merle at the very bottom right of the panorama, looking up.
function BlueEyes() {
  return (
    <g data-dog="blaue-augen">
      <path
        className="fill-paper"
        d="M117 84C116 107 98 125 99 150L104 144Q99 163 104 177C78 191 86 228 115 228Q135 226 142 218Q161 209 180 218Q194 229 206 227Q229 227 234 200L217 147L223 152C222 133 206 115 204 90Z"
      />
      <path
        d="M104 162Q119 146 119 121C127 150 135 141 136 166Q120 153 112 180L99 194L106 172Z"
        className="fill-coat-wheat"
        stroke="none"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M119 86L194 83C193 112 181 129 163 137L170 136Q157 147 140 142C129 139 118 123 119 109Z"
      />
      <path
        className="fill-paper"
        d="M130 166C129 181 134 206 132 218C123 226 125 235 135 235Q146 237 153 234Q159 228 152 218L154 183M169 178Q170 200 168 217C161 225 162 233 171 234Q181 236 192 233C196 228 194 222 189 218Q188 196 190 170"
      />
      <path
        d="M136 234q-1-4 2-7m5 7q0-4 2-6M173 234q-1-5 1-7m7 7q0-5 2-6M134 143Q137 152 146 157M148 149Q151 153 155 154M188 126Q186 140 178 148M188 142l-3 6"
        strokeWidth="2.45"
      />
      <g transform="translate(95 10) scale(.645)" strokeWidth="5.6">
        {/* A broad white blaze with the red merle breaking up around the blue eyes. */}
        <path
          className="fill-coat-cocoa"
          d="M52 24Q22 9 2 33L9 31Q-2 58 4 92L10 83L8 116L26 91M145 39Q199 34 192 127L183 145L185 153Q163 150 151 126Z"
        />
        <path
          className="fill-paper"
          d="M20 59Q27 14 69 11C93 3 114 6 136 19Q178 26 172 76L166 132L170 143L152 139Q123 170 100 183Q69 198 47 166L28 126L18 118Q12 101 20 59Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M82 12L65 47L48 71L14 99L24 42L50 19ZM127 24Q172 29 168 84L153 103L140 79Z"
        />
        <path
          className="fill-coat-silver"
          stroke="none"
          d="M23 51L34 31L48 25L64 25L76 54L50 67L36 79L21 76L32 65ZM162 54L172 83L160 115L141 108L135 75Z"
        />
        <path
          className="fill-coat-cocoa"
          stroke="none"
          d="M34 59L42 44L36 40L53 38L58 29L76 42L88 43L80 49L69 63L49 62L42 68L46 58ZM136 68L143 59L158 58L172 71L166 94L157 84L154 95L139 86Z"
        />
        <path
          d="M28 66l8-5m1 12 4-5m25-43 7 8M88 31l-2 5M132 45l7 7M160 102l-6-4m-7 6 3 3"
          strokeWidth="4.25"
          className="stroke-coat-cocoa"
        />
        <path
          d="M13 44l-2 11M15 62l-3 9M177 66q10 16 6 42M174 101l1 20"
          strokeWidth="4"
          className="stroke-coat-ginger"
        />
        <Eye x={67} y={45} r={8.6} rim="blue" angle={13} />
        <Eye x={146} y={72} r={8.9} rim="blue" angle={27} />
        <path
          className="fill-muzzle-ink"
          d="M29 107Q76 127 136 138Q126 157 105 170L87 184Q52 199 43 171Z"
        />
        <path className="fill-paper" d="M32 113L47 143L59 123Z" strokeWidth="3.3" />
        <path
          d="M68 120Q84 118 101 133Q111 138 104 156C98 181 92 197 66 192Q40 189 42 167Q42 140 68 120Z"
          className="fill-tongue"
          strokeWidth="4.2"
        />
        <path
          d="M81 135Q69 149 68 163M46 162Q47 152 54 148"
          strokeWidth="3.8"
          className="stroke-rosewood"
        />
        <path
          className="fill-paper"
          d="M32 104Q41 75 84 67Q127 67 138 124L137 138Q103 152 78 122Q46 128 32 104Z"
          stroke="none"
        />
        <path
          d="M29 105Q44 131 78 122Q107 151 138 136M78 122L83 113M51 92h.1m-2 10h.1m68 12h.1M55 108h.1"
          strokeWidth="4.1"
        />
        <path
          className="fill-rosewood"
          d="M65 80Q87 56 113 81C138 105 102 130 77 115Q54 103 65 80Z"
        />
        <path
          d="M66 88Q77 84 77 98L67 97ZM115 93Q101 88 102 102L112 108Z"
          className="fill-nose-pink"
          stroke="none"
        />
        <path d="M67 89Q72 89 73 94M111 104l-4-7M84 101L81 114" strokeWidth="5.5" />
        <path d="M75 79Q84 74 94 78" className="stroke-nose-pink" strokeWidth="5" />
      </g>
    </g>
  )
}

function ScoutWithPack() {
  return (
    <g>
      <path
        className="fill-paper"
        d="M231 209C226 227 193 259 171 247C165 243 169 239 174 241C167 229 147 238 154 251C161 266 209 262 238 249Z"
      />
      <path
        className="fill-scout-coat"
        stroke="none"
        d="M225 214L238 247Q194 263 169 258L176 250Q197 252 225 214Z"
      />
      <path
        className="fill-scout-coat"
        d="M259 114C255 146 229 152 224 202C200 211 196 244 219 251Q245 255 269 251L300 247L305 185C311 162 300 145 307 113Z"
      />
      <path
        className="fill-paper"
        d="M281 202Q292 224 295 247C293 254 310 256 320 252C326 248 321 241 312 239C310 217 316 200 305 183Q303 178 304 171"
      />
      <path
        d="M245 200C212 196 199 251 227 253Q251 256 260 253Q262 243 241 242Q250 230 241 220"
        className="fill-paper"
      />
      <path
        d="M251 184Q246 205 261 245C258 256 267 260 278 259C292 260 297 257 291 249Q288 245 281 243C276 222 285 208 279 197"
        className="fill-paper"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M267 129C273 135 285 136 290 131Q285 152 295 161L291 160Q292 170 301 177L292 208L285 204L283 212L267 206L256 184Q263 173 262 162L266 165Q272 153 267 129Z"
      />
      <path
        className="fill-scout-tan"
        stroke="none"
        d="M213 227Q212 203 243 201L245 211Q250 235 241 233Q237 217 213 227ZM253 186L270 177Q272 194 263 216Q257 221 261 231Q250 207 253 186ZM299 172Q313 186 309 219L302 222Q297 206 300 193Z"
      />
      <path
        d="M227 247Q231 242 241 242M244 253q0-4-3-6m10 6q0-4-3-6m28 11q0-5-3-7m12 7q0-5-3-7M306 253q0-4-2-7m10 7q0-4-2-6M224 209l-7 11m13-13-7 9m11-8-4 5m74-28 2 9"
        strokeWidth="2.25"
      />
      <g strokeWidth="3">
        <path
          className="fill-rosewood"
          d="M233 151C251 146 270 167 283 177Q296 166 304 146Q307 151 307 162Q299 179 289 189Q283 194 276 188C260 174 249 164 233 165Z"
        />
        <path className="fill-honey" d="M278 174L291 175L289 189L276 188Z" strokeWidth="2.5" />
        <path className="fill-rosewood" d="M232 183L248 183L253 205L243 210L230 199Z" />
      </g>
      <g transform="translate(6 0) rotate(13 228 173)" strokeWidth="3.4">
        <ScoutBackpack />
      </g>
      <g transform="translate(225 39) scale(1.10) rotate(2 53 70)" strokeWidth="2.7">
        <ScoutHead onBody />
      </g>
    </g>
  )
}

function ChocolateCurls() {
  return (
    <g data-dog="locken" transform="translate(-1 15)">
      <path
        className="fill-coat-cocoa"
        d="M51 218C28 236 23 211 38 209C48 195 30 180 22 195Q8 194 11 210Q3 222 18 229Q22 243 38 240L62 238Z"
      />
      <path
        className="fill-coat-cocoa"
        d="M53 144Q55 155 48 165Q42 170 46 179Q38 181 43 192Q34 198 38 210C25 214 36 224 34 232Q33 247 50 245L57 246Q73 239 83 230Q87 233 90 230Q105 241 117 244Q124 247 126 237Q137 229 125 219Q134 208 123 203Q129 195 119 188Q125 176 114 171Q110 164 111 145Z"
      />
      <path d="M50 222q4-9 10-7M132 215q-10 8-7 14" strokeWidth="2.7" />
      <path
        className="fill-coat-cocoa"
        d="M66 197Q57 204 61 214Q53 221 56 230C47 235 48 246 56 248Q59 255 68 252Q75 256 80 252Q86 251 84 241Q80 228 83 213M94 214Q97 226 93 237C86 248 94 257 103 253Q111 256 115 251Q128 251 121 236Q118 232 114 231Q118 220 111 213Q115 204 106 198"
      />
      <path d="M61 251q-1-5 2-8m7 10q-1-4 1-8m31 8q-1-5 1-9m9 8q1-4-1-8" strokeWidth="2.55" />
      <path
        className="fill-sage"
        d="M49 161C65 173 98 165 111 153Q117 157 117 168C103 181 69 189 45 172Q45 166 49 161Z"
      />
      <circle cx="87" cy="181" r="6" className="fill-honey" strokeWidth="2.7" />
      <g transform="translate(5 58) scale(.62)" strokeWidth="5.25">
        {/* Off-centre muzzle, one eye under the fringe and a long curly ear. */}
        <path
          className="fill-coat-cocoa"
          d="M51 67Q34 61 24 79Q10 80 13 99Q-2 110 8 123Q5 146 26 143L41 136M154 55Q183 43 183 74Q205 85 194 104Q201 125 178 130Q180 152 151 156L134 152"
        />
        <path
          className="fill-coat-chestnut"
          d="M41 78Q32 61 52 50Q47 33 67 33Q66 14 88 14Q96 1 109 10Q132 2 141 21Q160 11 164 32Q180 33 177 55Q187 69 172 83Q177 101 157 111L161 126Q141 155 108 164L75 152L44 127Z"
        />
        <path
          className="fill-coat-cocoa"
          stroke="none"
          d="M54 52Q74 37 102 63L122 67Q146 53 160 65Q176 95 147 113Q140 140 109 148L59 117L38 85Z"
        />
        <path className="fill-ink" d="M111 71Q129 50 143 67Q151 83 126 86Z" stroke="none" />
        <Eye x={135} y={73} r={8.9} rim="amber" angle={-11} />
        <Eye x={71} y={60} r={6.6} angle={-15} />
        <path
          className="fill-coat-cocoa"
          d="M151 53Q167 61 161 85Q169 103 160 115Q171 130 155 144Q157 158 135 158L130 144L126 108"
        />
        <path
          className="fill-coat-cocoa"
          d="M93 70Q71 57 59 71Q35 67 35 88Q20 97 37 113Q24 130 45 136Q45 159 64 154Q75 177 96 165Q109 178 123 161Q145 166 144 142Q159 129 145 115Q150 91 127 90Q122 70 93 70Z"
          strokeWidth="4.1"
        />
        <path
          className="fill-coat-chestnut"
          d="M81 78Q97 72 102 85Q119 76 121 97Q135 98 133 119Q145 128 132 140Q126 160 114 143Q100 154 94 129Q83 123 87 108Z"
          stroke="none"
        />
        <path
          d="M54 56Q61 47 77 53Q81 38 98 51M105 34Q118 20 131 36Q143 31 152 42M113 61Q119 48 134 54M156 76l-3 15M27 92q-11 5-6 16M46 116L50 128M56 133l4 9m45-32 6 11m6-14 3 6M123 128q8 9 2 16M79 146q-1 6 6 8M138 118l4 11"
          strokeWidth="3.6"
          className="stroke-coat-ginger"
        />
        <path
          d="M85 28q8-11 16-2M63 40q3-9 13-7M171 76q8 10 5 19M183 108l-6 12M107 74q0-12-10-12M107 96l7 6M81 108l-4 12M55 120Q66 115 76 118Q85 118 93 123M108 132l-2 9M91 130l1 7"
          strokeWidth="3.9"
        />
        <g transform="rotate(13 76 92)">
          <Nose x={76} y={92} scale={1.42} pink />
        </g>
      </g>
      <path
        d="M49 197q-1-7 6-8M73 198q3-8 10-4M109 185q7-1 6 6M75 228q2-6 7-6M18 219q-4-8 4-11M98 206l3 2"
        className="stroke-coat-ginger"
        strokeWidth="2.6"
      />
    </g>
  )
}

function Tricolour() {
  return (
    <g data-dog="dreifarbig">
      <path
        className="fill-coat-black"
        d="M378 102C373 130 347 157 361 195Q336 223 373 228L451 222Q476 219 458 185C462 148 443 133 440 97Z"
      />
      <path
        className="fill-paper"
        d="M377 98C378 126 359 136 361 163L367 157Q367 180 385 191L384 181Q393 191 411 196L408 189Q426 190 439 173L438 179Q446 172 446 159Q437 165 440 150Q432 126 435 101Z"
        strokeWidth="2.8"
      />
      <path
        className="fill-coat-shade"
        stroke="none"
        d="M376 100L435 103Q436 121 427 138L427 132Q406 146 390 136L393 141Q376 131 376 100Z"
      />
      <path d="M394 148q1 7 6 11m20 9q6-6 7-14m2 12 3-6" strokeWidth="2.3" />
      <g transform="translate(331 23) scale(.73)" strokeWidth="5.1">
        <path
          className="fill-coat-night"
          d="M37 67Q19 30 55 18Q73-14 120-7L114-4Q143-7 151 19Q162 34 162 62L168 94L163 91L164 111L158 108Q141 136 120 135L113 145L86 147Q65 139 57 126L54 130L44 108L39 113Z"
        />
        <path
          className="fill-coat-black"
          d="M52 22Q27 8 21 29L15 27L22 51L17 49Q19 67 34 77L39 66M143 13C167 9 187 29 183 57L188 53Q185 76 164 83L166 75L157 66Q149 54 150 36"
        />
        <path
          className="fill-coat-ginger"
          stroke="none"
          d="M46 69Q51 56 73 60L130 62Q152 53 157 74L161 98L152 92L155 108L137 123L137 116L64 113L51 105L47 91L42 94Z"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M91-3L104-5L102 15L105 42Q117 48 130 70Q135 88 143 97L135 96L142 108Q138 126 116 138L108 145L84 144Q56 129 54 108L59 107L51 99Q65 89 71 61Q79 48 94 44Z"
        />
        <path
          d="M73 80Q68 57 91 49Q111 42 122 73Q134 95 120 109L72 106Q59 99 73 80Z"
          className="fill-coat-shade"
          stroke="none"
        />
        <path
          d="M60 28Q70 15 83 21L89 33L77 28L70 36ZM117 33Q121 11 133 20L138 29L131 27L124 37Z"
          className="fill-coat-ginger"
          stroke="none"
        />
        <path
          d="M30 30l6 13M34 30l5 8M158 23Q173 31 174 51M169 55l-5 11"
          strokeWidth="3.15"
          className="stroke-coat-smoke"
        />
        <Eye x={70} y={46} r={8.6} rim="amber" angle={-11} />
        <Eye x={130} y={47} r={8.9} rim="amber" angle={14} />
        <path
          d="M60 95Q83 106 100 96Q120 105 141 93Q136 106 127 112Q120 147 99 147Q78 147 73 118Z"
          className="fill-muzzle-ink"
          strokeWidth="3.7"
        />
        <path
          d="M77 106Q87 98 99 104Q115 98 123 107Q119 130 103 133Q82 131 77 106Z"
          className="fill-tongue"
          stroke="none"
        />
        <path d="M99 104l1 14" strokeWidth="3.45" className="stroke-rosewood" />
        <path
          d="M80 123L84 132L88 128M118 123L115 130L112 128M91 137Q102 141 111 135"
          className="stroke-paper"
          strokeWidth="4"
        />
        <path
          d="M61 94Q75 108 99 98Q123 110 141 93M100 89V99M70 83h.1m3 5h.1m54-7h.1m-4 5h.1"
          strokeWidth="3.5"
        />
        <Nose x={99} y={75} scale={1.6} />
      </g>
    </g>
  )
}

function LongHairedDachshund() {
  return (
    <g data-dog="langhaar">
      <path
        className="fill-coat-black"
        d="M450 207Q470 193 470 173L475 178Q478 164 472 156C486 161 492 175 486 187L492 183Q482 212 454 222Z"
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
        d="M331 192C333 208 324 228 338 240Q350 251 370 244Q387 244 399 240Q411 241 427 237Q445 233 463 226C472 204 450 191 412 196Q391 199 382 174L350 161Z"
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
        d="M364 255Q375 252 387 259L387 263Q388 270 383 272Q373 275 364 273C352 273 353 259 364 255ZM444 256Q453 261 464 255Q471 272 459 273L443 273C432 273 433 261 444 256Z"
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
      <g transform="translate(309 127) scale(.52)" strokeWidth="7.15">
        <path
          d="M68 32Q28 25 16 84Q6 117 11 154L18 146L18 165Q38 141 58 147L62 122M130 31Q177 34 183 92Q191 119 178 165L174 157Q151 174 129 157L121 124Z"
          className="fill-coat-night"
        />
        <path
          d="M50 53Q54 24 90 23L87 20Q127 15 146 38Q163 66 137 101L131 118L120 128Q99 149 77 139L60 128Q48 118 50 53Z"
          className="fill-coat-black"
        />
        <path
          d="M73 30Q53 36 52 73L44 99Q40 144 25 157M134 32Q159 37 168 79Q174 124 157 156L154 148L141 164L142 155L117 149Q143 114 142 83"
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
          d="M79 35L87 27L94 31L93 42L88 39L78 43ZM120 39Q127 27 136 41L130 48ZM61 84Q84 80 114 93L131 88Q131 111 112 123L96 136L71 123L56 115Z"
        />
        <path
          className="fill-coat-smoke"
          stroke="none"
          d="M60 103Q59 74 84 67Q113 65 116 92Q107 120 93 123L72 115Z"
        />
        <Eye x={72} y={49} r={10.1} rim="amber" angle={-10} />
        <Eye x={130} y={60} r={9.8} rim="amber" angle={18} />
        <path
          d="M88 51l-5 9M96 62l-8 7M67 100l3 5M103 106l3-4"
          className="stroke-coat-silver"
          strokeWidth="3.6"
        />
        <path d="M59 113Q70 122 85 120Q100 128 111 120M85 110V120M96 133L84 131" strokeWidth="4" />
        <g transform="rotate(10 86 91)">
          <Nose x={86} y={91} scale={2.03} />
        </g>
      </g>
    </g>
  )
}

function FinishingTouches() {
  return (
    <g>
      <path
        d="M445 159C449 171 441 180 439 192C446 208 435 211 427 207Q414 208 413 201Q412 193 420 187Q424 180 421 172"
        className="fill-paper"
        strokeWidth="3.3"
      />
      <path d="M420 205q-1-5 2-8m5 10q-1-5 1-8m-8-12q5-2 9-1" strokeWidth="2.1" />
      <path
        d="M332 37C309 35 312 20 323 25C325 12 339 18 332 37Z"
        className="fill-petal"
        strokeWidth="2.6"
      />
      <path d="M480 228q2-6 6-8m-2 15 7-5M28 105l-9-5m14 0-5-10" strokeWidth="3" />
    </g>
  )
}

export function DogPack({ className }: { className?: string }) {
  return (
    <svg
      shapeRendering="geometricPrecision"
      viewBox="0 0 500 285"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <g>
        <BlueEyes />
        <ScoutWithPack />
        <ChocolateCurls />
        <Tricolour />
        <LongHairedDachshund />
        <FinishingTouches />
      </g>
    </svg>
  )
}
