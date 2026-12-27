import { ScoutGreeting } from '@/components/scout-greeting'
import { DogPortrait } from '@/components/dog-portrait'
import { ScoutBackpack, ScoutHead } from '@/components/brand'
import { Eye, Nose } from '@/components/dog-features'

function BlueEyes() {
  return (
    <DogPortrait dog="blaue-augen">
      <path
        className="fill-paper"
        d="M116 132Q115 148 120 161C114 172 110 175 110 188Q100 206 112 216C101 224 110 231 125 228L141 224L184 225Q213 234 209 220L204 215C218 204 208 187 204 180Q202 170 196 161L197 135Z"
      />
      <path
        className="fill-coat-shade"
        stroke="none"
        d="M119 174Q126 188 123 203L128 215Q150 206 186 219Q181 194 198 174L194 139L120 139Z"
      />
      <path
        d="M112 216q5-4 12-1m-13 12q-1-5 3-7m4 8q-1-3 2-6m84-7q-6-4-12-1m13 13q1-5-3-7m-4 8q1-4-2-6"
        strokeWidth="2.4"
      />
      <path
        className="fill-paper"
        d="M120 144C120 166 130 191 129 209Q129 216 123 220C114 231 122 236 132 235Q141 239 148 235Q162 236 152 217C149 205 151 184 149 167L172 157C165 176 172 204 164 218Q155 235 169 235Q177 239 185 235C200 237 201 227 192 219C183 207 194 177 196 146"
      />
      <path
        d="M132 235q-2-5 1-10m14 10q1-5-2-10m24 10q-1-4 2-10m14 10q2-5-1-10"
        strokeWidth="2.5"
      />
      <path
        className="fill-paper"
        d="M121 71Q104 90 107 109L112 104Q100 124 105 137L111 130Q110 147 125 159L122 151Q131 164 150 170L148 164Q156 171 155 180Q176 168 183 151L182 160C201 147 204 123 200 116L206 121Q207 106 199 95L205 99Q200 80 192 74Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M120 84Q117 112 139 133L137 123Q146 133 156 138L152 132Q173 134 184 116L183 122Q195 113 196 97L176 76Z"
      />
      <path d="M128 138q4 8 11 12m41-14-4 8m-11 13-5 6" strokeWidth="2.4" />
      <g transform="rotate(14 158 63)">
        <path
          className="fill-scout-coat"
          d="M127 29C112 27 107 43 94 51L100 50Q89 63 102 79Q110 90 108 99Q119 97 120 88L122 93Q131 85 134 65ZM186 26Q210 26 217 49L222 54L217 53C226 74 214 78 216 94Q207 93 202 86L203 94Q191 86 184 63Z"
        />
        <path
          className="fill-taupe"
          stroke="none"
          d="M120 38Q104 51 108 68L104 64Q103 75 113 85Q111 71 117 61ZM198 33Q219 45 212 69L210 62L208 73Q209 52 198 46Z"
        />
        <path
          className="fill-paper"
          d="M160 13C144 8 125 15 118 36Q115 50 117 62Q113 73 110 77L116 75L112 86L120 82Q124 96 138 101L152 109L179 106Q193 99 196 85L202 90L199 78L204 81Q200 76 200 62Q205 45 197 30Q186 13 160 13Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M145 15Q158 16 151 27Q146 33 151 40L142 60L132 75L130 70L117 80Q125 61 119 50Q121 22 145 15ZM174 18Q184 30 173 41L168 60L185 80L187 74L199 83Q194 70 199 53Q202 26 174 18Z"
        />
        <path
          className="fill-coat-silver"
          stroke="none"
          d="M121 45L137 35Q147 32 148 46L141 64L130 69L131 64L120 62ZM175 42Q178 30 193 37L198 53L192 71L179 67Z"
        />
        <path
          className="fill-scout-coat"
          stroke="none"
          d="M122 32Q128 23 138 21L133 30Q141 28 139 34Q129 39 139 41L151 46L148 58L146 55Q139 64 133 62Q136 57 130 56Q122 56 122 48L120 51Z M168 49Q175 50 179 44C186 38 197 44 197 56L193 54Q196 60 193 64Q188 57 183 60Q174 60 171 54L170 57Z"
        />
        <path
          className="fill-taupe"
          stroke="none"
          d="M140 26Q141 22 147 22Q150 26 144 28Q140 29 140 26ZM123 64Q122 60 129 60Q131 64 126 66ZM183 64Q186 63 188 66Q190 72 185 70Q181 67 183 64Z"
        />
        <path d="M136 39l4-1m36-1q4-3 8-2" className="stroke-sand" strokeWidth="3.6" />
        <Eye x={139} y={50} r={6.2} rim="blue" angle={-8} />
        <Eye x={180} y={50} r={6.1} rim="blue" angle={6} />
        <path
          className="fill-muzzle-ink"
          d="M134 80Q142 86 159 84Q176 88 184 80C179 98 174 111 159 111C143 111 140 95 134 80Z"
          strokeWidth="2.8"
        />
        <path
          className="fill-tongue"
          stroke="none"
          d="M144 94Q150 90 159 93Q166 90 174 94Q170 108 159 108Q148 108 144 94Z"
        />
        <path d="M159 93v6" strokeWidth="2.3" className="stroke-rosewood" />
        <path
          className="fill-paper"
          stroke="none"
          d="M133 80Q134 64 150 61L159 64Q182 61 185 80Q178 90 160 85Q141 90 133 80Z"
        />
        <path d="M133 78Q138 93 159 85Q179 93 185 78M159 77V85" strokeWidth="3.1" />
        <path d="M142 78h.1m3 3h.1m31-3h.1m-4 3h.1" strokeWidth="2" />
        <g transform="translate(159 70)">
          <path
            className="fill-scout-coat"
            d="M-14-2C-14-13 13-13 14-2C15 5 6 11 0 11Q-14 8-14-2Z"
            strokeWidth="2.9"
          />
          <path
            className="fill-nose-pink"
            stroke="none"
            d="M-12 0Q-13-5-8-6Q-3-7-5-3L-9 1ZM8 4Q5 1 9-3Q14-3 12 1L11 3Z"
          />
          <path
            d="M-9 2q2-4 5 0m8 0q1-4 4-2M0 5v4"
            strokeWidth="2.5"
            className="stroke-muzzle-ink"
          />
          <path d="M-7-6l4-1" strokeWidth="1.9" className="stroke-paper" />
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

function WireHairedDachshund() {
  return (
    <DogPortrait dog="rauchhaar">
      <g transform="translate(491 133) scale(-1.78 1.78)" strokeWidth="2.1">
        <path className="fill-coat-black" d="M25 51Q3 45 4 25Q9 21 11 31Q15 40 27 41Z" />
        <path
          className="fill-coat-cocoa"
          d="M23 51Q24 62 32 68C32 78 39 77 43 76Q48 76 46 72Q45 69 41 68L38 53ZM56 49L52 72Q50 78 55 78H61C65 78 62 72 60 71L65 53Z"
        />
        <path
          className="fill-coat-black"
          d="M49 22Q51 35 41 37C29 38 19 35 14 46Q12 50 14 58L9 73Q6 81 23 78L30 64Q41 67 57 64Q65 67 72 76L82 72L72 58Q79 43 77 30Z"
        />
        <path
          className="fill-coat-ginger"
          d="M11 68Q17 69 23 71Q30 79 21 80Q17 82 12 80Q6 79 11 68ZM67 70Q74 66 81 70Q89 79 80 79Q72 82 69 76Z"
        />
        <path
          d="M24 52Q34 52 28 65M17 49Q20 42 31 44"
          className="stroke-coat-smoke"
          strokeWidth="1.55"
        />
        <path
          d="M20 79l-1-4m-4 4-1-3M42 76l-1-3M59 77l-1-3M82 78l-2-3m-3 4-1-4"
          strokeWidth="1.35"
        />
        <path d="M43 40Q41 55 54 63M49 40L43 44" className="stroke-paper" strokeWidth="1.8" />
        <path
          className="fill-paper"
          d="M55 39Q60 47 64 59L67 54L70 57Q75 51 74 40Z"
          stroke="none"
        />
      </g>
      <g transform="translate(307 125) scale(.62)" strokeWidth="6">
        <path
          className="fill-coat-black"
          d="M37 67Q39 35 65 32L59 27Q72 20 85 25L83 19L106 24Q140 19 151 43L150 95L131 129L59 129L40 95Z"
        />
        <path
          className="fill-coat-black"
          d="M60 38C37 31 16 52 13 83Q7 118 25 114Q45 109 52 68M141 42C175 45 192 77 176 111C164 132 147 111 145 87L143 68"
        />
        <path
          className="stroke-coat-smoke"
          strokeWidth="5.6"
          d="M22 93Q22 73 38 56M36 88l4-16M160 65Q174 84 163 103M112 41l-6 28M88 37l4 24"
        />
        <path
          className="fill-coat-ginger"
          d="M77 81L65 92L66 86Q48 99 50 119L47 126L54 124Q53 130 58 138L61 133Q62 142 72 147L76 143Q81 153 94 156L96 152Q103 157 111 156L110 149Q121 151 126 138L130 143Q136 136 135 126L140 130Q144 117 137 105L141 108Q131 83 117 82L106 97L82 98Z"
          strokeWidth="5.4"
        />
        <path className="fill-coat-smoke" d="M80 82Q94 71 110 82L120 106L70 106Z" stroke="none" />
        <path
          className="fill-coat-wheat"
          stroke="none"
          d="M52 50Q64 32 80 46L77 50Q66 48 59 55L59 51ZM114 48Q123 35 140 47L136 48L137 53Q124 47 114 50Z"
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
      <path d="M481 164l3-10m-15 12-4-10M28 105l-9-5m14 0-5-10" strokeWidth="3" />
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
        <WireHairedDachshund />
        <FinishingTouches />
      </g>
    </svg>
  )
}
