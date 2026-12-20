import { ScoutGreeting } from '@/components/scout-greeting'
import { DogPortrait } from '@/components/dog-portrait'
import { ScoutBackpack, ScoutHead } from '@/components/brand'
import { Eye, Nose } from '@/components/dog-features'

// The red merle at the very bottom right of the panorama, looking up.
function BlueEyes() {
  return (
    <DogPortrait dog="blaue-augen">
      <path
        className="fill-paper"
        d="M125 85C102 107 89 128 98 161Q99 167 104 173C95 182 88 201 98 216Q103 225 119 224Q149 216 181 222Q211 230 220 213Q229 193 215 174Q222 157 215 135Q211 108 193 86Z"
      />
      <path
        className="fill-coat-shade"
        stroke="none"
        d="M114 159Q151 171 202 156Q205 185 190 210L184 216Q158 212 133 219Q115 191 114 159Z"
      />
      <path
        className="fill-paper"
        d="M121 158C118 179 127 200 125 215C114 224 118 235 131 234Q138 238 146 235C158 236 161 225 153 217Q154 193 152 178M166 178Q169 193 167 216C159 226 163 236 175 235Q183 238 190 234C202 236 205 224 195 216Q193 200 199 162"
      />
      <path
        d="M131 234q-2-5 2-9m13 10q1-5-2-9M175 235q-2-5 1-9m14 8q0-5-3-8M95 205q-1-14 11-22M213 183q6 8 6 17"
        strokeWidth="2.45"
      />
      {/* Long, white ruff over the shoulders. */}
      <path
        className="fill-paper"
        d="M123 76Q95 86 89 116L96 110C88 133 98 151 111 161L109 153Q116 168 133 174L130 166Q141 179 157 181L155 176Q166 180 182 169L181 176Q199 170 205 149L207 156C220 142 219 123 214 110Q207 91 183 82"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M111 78Q112 134 141 146L136 139Q149 150 170 142L165 147Q189 139 190 124L192 132Q200 124 203 103L173 80Z"
      />
      <path d="M133 156q2 8 10 14m6-10 3 5m18 2q9-4 14-14" strokeWidth="2.4" />
      <g transform="translate(161 68) rotate(18) scale(.645) translate(-100 -88)" strokeWidth="5.4">
        <path
          className="fill-scout-coat"
          d="M55 32C27 19 3 33-3 60L3 54C-7 78 8 103-8 125Q0 124 7 115L3 126Q28 121 36 83ZM147 32C173 24 198 34 204 58L198 53C204 68 199 80 206 93Q201 93 198 88L200 100C185 97 164 83 158 78Z"
        />
        <path
          d="M5 90Q1 44 36 34Q13 43 12 65Q17 56 26 54Q12 68 7 108ZM159 34C179 31 197 49 196 76Q189 52 178 52Q188 64 184 81Q180 54 159 34Z"
          className="fill-taupe"
          stroke="none"
        />
        <path
          className="fill-paper"
          d="M100 7C61 1 26 21 20 59C16 82 22 91 11 107L20 103Q19 115 15 122Q22 122 27 116Q34 136 61 144L68 158L135 157L142 143Q169 136 177 116Q183 122 189 122Q185 115 184 104L191 107C180 85 188 61 176 42Q155 3 100 7Z"
        />
        {/* Broken red-merle markings leave the blaze and muzzle white. */}
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M79 12C70 25 86 37 74 51Q81 65 62 77Q44 91 41 112L36 126L31 110L20 116Q27 105 27 89L24 94Q20 21 79 12ZM120 10C136 28 116 36 129 55L143 68C158 76 150 105 170 121L175 110L183 115Q176 93 178 75Q170 19 120 10Z"
        />
        <path
          className="fill-coat-silver"
          stroke="none"
          d="M25 79Q22 47 45 31Q33 48 45 58L63 67Q61 78 46 78Q43 89 29 89Q36 85 34 78ZM161 29Q175 41 180 84L171 77Q177 87 174 95Q148 86 143 64C155 55 171 62 161 29Z"
        />
        <path
          className="fill-scout-coat"
          stroke="none"
          d="M24 72Q27 39 51 35L46 44Q61 38 71 51L78 46Q77 63 64 67Q52 72 46 81L48 73Q38 77 35 71Q44 68 37 63Q29 63 24 72ZM124 50Q130 51 135 46C149 33 166 48 171 65L165 60Q170 67 169 79Q161 68 155 69L159 76Q145 72 140 66Q130 61 124 50Z"
        />
        <path
          d="M37 81l-5 4M47 29l6-3M146 77l5 4M166 82l2 5"
          strokeWidth="4"
          className="stroke-taupe"
        />
        <path
          className="fill-sand"
          stroke="none"
          d="M55 38Q64 25 72 30Q77 33 73 44Q68 38 55 38ZM130 43Q129 32 135 30Q141 29 147 40Q139 37 130 43Z"
        />
        <Eye x={58} y={56} r={10.3} rim="blue" angle={-9} />
        <Eye x={143} y={56} r={10} rim="blue" angle={7} />
        <path
          className="fill-muzzle-ink"
          d="M44 116C44 136 61 146 66 162Q75 189 102 189C132 189 134 166 142 153Q158 133 157 116Z"
        />
        <path
          d="M56 125Q58 141 65 144L70 130ZM144 125Q142 141 136 144L131 130Z"
          className="fill-paper"
          strokeWidth="2.8"
        />
        <path
          d="M78 157Q78 176 85 176Q90 180 96 179Q101 182 107 179Q114 180 118 176Q125 176 125 157Z"
          className="fill-paper"
          strokeWidth="3"
        />
        <path
          d="M77 128C72 137 65 150 69 158Q73 153 79 157C88 176 112 177 122 157Q128 153 132 158C135 150 130 137 124 128L100 117Z"
          className="fill-tongue"
          strokeWidth="3.7"
        />
        <path d="M86 176l1-5m28 5-1-5" strokeWidth="2.3" />
        <path d="M102 131Q99 139 101 149" className="stroke-rosewood" strokeWidth="3.9" />
        <path
          className="fill-paper"
          d="M44 116C43 83 73 65 100 65C133 65 154 89 157 116C141 136 124 136 101 125Q65 144 44 116Z"
          stroke="none"
        />
        <path
          d="M44 116Q65 144 101 125C124 136 141 136 157 116M101 125L101 107"
          strokeWidth="4.7"
        />
        <g transform="translate(0 -5)">
          <path
            className="fill-scout-coat"
            d="M68 85C70 60 126 57 133 82C137 103 117 110 102 115C91 115 64 103 68 85Z"
            strokeWidth="4.6"
          />
          <path d="M81 77Q91 70 106 73" className="stroke-coat-smoke" strokeWidth="4.2" />
          <path
            d="M70 86Q79 78 85 85L86 91Q78 96 71 91ZM131 89Q127 77 119 84L115 91Q122 96 128 97Z"
            className="fill-nose-pink"
            stroke="none"
          />
          <path d="M82 76l4-1" strokeWidth="3" className="stroke-paper" />
          <path d="M101 103L101 113" strokeWidth="4" />
          <path
            d="M75 92C79 92 76 84 84 84Q91 85 87 96Q79 97 75 92ZM126 96Q120 98 114 94C111 82 123 80 123 89Q118 90 126 96Z"
            className="fill-muzzle-ink"
            stroke="none"
          />
        </g>
      </g>
    </DogPortrait>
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
    <DogPortrait dog="locken">
      <g transform="translate(-1 15)">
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
          <path className="fill-ink" d="M116 71Q125 56 142 63Q151 80 125 85Z" stroke="none" />
          <Eye x={135} y={71} r={9.4} rim="amber" angle={-3} />
          <Eye x={71} y={57} r={7.8} rim="amber" angle={-7} />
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
            d="M54 52Q61 42 74 47Q84 36 96 48M105 34Q118 20 131 36Q143 31 152 42M113 61Q119 48 134 54M156 76l-3 15M27 92q-11 5-6 16M46 116L50 128M56 133l4 9m45-32 6 11m6-14 3 6M123 128q8 9 2 16M79 146q-1 6 6 8M138 118l4 11"
            strokeWidth="3.6"
            className="stroke-coat-ginger"
          />
          <path
            d="M85 28q8-11 16-2M63 40q3-9 13-7M171 76q8 10 5 19M183 108l-6 12M107 74q0-12-10-12M107 96l7 6M81 105l-4 12M55 114Q64 121 77 117Q85 124 98 119M108 132l-2 9M91 130l1 7"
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
    </DogPortrait>
  )
}

function Tricolour() {
  return (
    <DogPortrait dog="dreifarbig">
      <path
        className="fill-coat-black"
        d="M383 97C381 121 355 135 355 168C345 177 341 201 351 214Q360 223 373 219Q405 212 434 218C464 228 474 206 464 182Q458 170 454 167C456 139 440 123 437 98Z"
      />
      <path
        className="fill-coat-cocoa"
        stroke="none"
        d="M356 172Q345 195 360 207Q375 213 386 201L376 170ZM445 171Q460 175 465 198Q465 214 447 215L432 199Z"
      />
      <path d="M360 175Q369 180 366 193M452 178Q443 184 446 199" strokeWidth="2.8" />
      <path
        className="fill-coat-chestnut"
        d="M365 158Q365 178 372 202L390 207Q398 186 393 169M415 171C417 184 415 199 422 207L443 206Q448 171 441 158"
      />
      <path
        className="fill-paper"
        d="M369 187Q380 192 394 184L394 204C404 214 397 223 389 222Q384 226 378 223Q365 226 364 217Q362 211 370 204ZM419 186Q432 193 446 185L445 204C453 213 452 222 442 222Q433 226 428 223Q411 225 414 213L419 205Z"
      />
      <path d="M378 222q-2-4 0-8m11 8q1-4-1-8m40 8q-2-4 0-8m13 8q1-4-2-9" strokeWidth="2.55" />
      <path
        className="fill-paper"
        d="M377 98C378 126 359 136 361 159L367 155Q370 169 388 177L385 169Q396 180 409 181L406 175Q422 179 436 163L435 171Q452 158 446 146Q441 134 435 101Z"
        strokeWidth="2.8"
      />
      <path
        className="fill-coat-shade"
        stroke="none"
        d="M376 100L435 103Q436 121 427 138L427 132Q406 146 390 136L393 141Q376 131 376 100Z"
      />
      <path d="M393 145q1 7 6 11m19 4q6-6 7-14m2 12 3-6" strokeWidth="2.3" />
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
          d="M68 81C67 66 84 54 99 54C121 54 131 71 131 85Q128 103 104 106Q81 107 68 89Z"
          className="fill-coat-shade"
          stroke="none"
        />
        <path
          d="M57 33Q65 15 81 20L85 30Q75 25 69 31L71 28ZM116 30Q121 15 133 20Q139 22 142 31L134 27L136 31Q127 25 116 30Z"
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
          d="M62 94Q83 104 100 96Q120 104 140 94Q135 106 128 113C123 136 111 146 99 146Q79 146 71 116Z"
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
          d="M78 120Q79 128 84 129L86 125M122 120Q121 127 116 128L114 125M91 137Q102 141 111 135"
          className="stroke-paper"
          strokeWidth="4"
        />
        <path
          d="M62 94Q77 106 99 98Q123 108 140 94M100 89V99M70 83h.1m3 5h.1m54-7h.1m-4 5h.1"
          strokeWidth="3.5"
        />
        <Nose x={99} y={75} scale={1.6} />
      </g>
    </DogPortrait>
  )
}

function LongHairedDachshund() {
  return (
    <DogPortrait dog="langhaar">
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
      <g transform="translate(309 127) scale(.52)" strokeWidth="7.15">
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
  )
}

function FinishingTouches() {
  return (
    <g>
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
      role="group"
      aria-label="Hundezeichnungen"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <g>
        <BlueEyes />
        <ScoutGreeting>
          <ScoutWithPack />
        </ScoutGreeting>
        <ChocolateCurls />
        <Tricolour />
        <LongHairedDachshund />
        <FinishingTouches />
      </g>
    </svg>
  )
}
