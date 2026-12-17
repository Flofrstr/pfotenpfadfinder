'use client'

import type { ReactNode } from 'react'
import { useScene } from '@/components/scene-clock'
import { cn } from '@/lib/utils'

// Only the distant contours stretch. The near trees, boat and house keep their proportions.
function Panorama({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 1440 270"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

interface BankProps {
  children: ReactNode
  right?: boolean
}

function Bank({ children, right = false }: BankProps) {
  return (
    <svg
      viewBox="0 0 300 210"
      className={cn(
        'absolute bottom-[26%] w-[29%] max-w-[21rem] overflow-visible sm:bottom-[19%] sm:w-[21%]',
        right ? '-right-[2%] sm:right-0' : '-left-[2%] sm:left-0',
      )}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.6"
      stroke="var(--line)"
    >
      {children}
    </svg>
  )
}

function Clouds() {
  return (
    <Panorama>
      <path
        fill="var(--cloud)"
        d="M22 66Q32 47 64 48C72 21 112 20 123 49Q152 44 172 64Q91 70 22 66ZM1053 33Q1063 20 1087 22Q1112-7 1140 22Q1165 17 1177 33Q1128 39 1053 33ZM432 72Q441 60 461 62Q477 37 493 58Q516 54 526 71Z"
      />
      <path
        fill="none"
        stroke="var(--cloud)"
        strokeWidth="4"
        d="M6 76l65-1m17 1h14m1009-33h78m11-1h9"
      />
      <path
        className="hidden sm:block"
        fill="none"
        stroke="var(--line)"
        strokeWidth="2.8"
        d="M933 42q12-2 17 9q1-11 13-14m12-16q9-1 13 6q3-8 9-9"
      />
    </Panorama>
  )
}

// One irregular canopy repeated in different sizes and inks across the orchard and the lane.
function Tree({ colour, blossom = false }: { colour: string; blossom?: boolean }) {
  return (
    <g>
      <path
        fill={colour}
        d="M-9-53Q-27-43-42-55Q-60-52-63-72Q-78-84-64-102Q-68-123-46-126Q-45-148-25-147Q-13-169 8-157Q26-166 37-145Q60-143 57-122Q77-113 65-95Q81-72 57-65Q55-48 34-52Q23-39-9-53Z"
      />
      <path
        fill="var(--line)"
        stroke="none"
        opacity=".16"
        d="M-67-88Q-52-69-41-80Q-29-62-9-79Q11-62 24-83Q39-80 46-90Q58-85 67-99Q83-73 56-66Q49-46 33-54Q24-41-8-54Q-28-45-41-56Q-63-53-67-88Z"
      />
      <path
        d="M-7 0Q-2-26-6-52L-36-85L-8-63L-10-99L-3-88L3-121L5-65L29-85L39-106L35-82L6-54Q1-27 9 0"
        className="fill-taupe"
      />
      <path d="M-15 1l8-2 7-5 8 5 10 2M0-15l-1-10M-26-76l-7-21M28-83l20-2M-8-94l-13-16" />
      <path
        d="M-51-111q0-9 12-10m4-8q4-7 10-6m41 4q6-5 13 0m18 13q6 0 7 9M-55-83l6 3M41-69l4-3"
        stroke="var(--shine)"
        strokeWidth="4"
      />
      {blossom && (
        <path
          stroke="var(--paper)"
          strokeWidth="5.6"
          d="M-25-119l6 7m-7 0 8-6M17-96l7 7m-8 1 8-8M-5-147l8 7m-8 0 8-7M44-108h.2M-50-94h.2M-38-68h.2M15-125h.2M28-67h.2M-20-85h.2"
        />
      )}
    </g>
  )
}

function Orchard() {
  return (
    <>
      <Clouds />
      <Panorama>
        <path
          fill="var(--haze)"
          d="M0 114Q115 55 268 108Q388 36 581 121T923 104Q1086 55 1235 122Q1360 62 1440 79V270H0Z"
        />
        <path fill="var(--far)" d="M0 124Q218 156 422 110T795 126T1104 115T1440 115V270H0Z" />
        <path fill="var(--bank)" d="M0 118C189 80 310 191 562 157S1111 100 1440 161V270H0Z" />
        <path
          fill="var(--water)"
          d="M1041 136Q1364 145 1214 164C1046 185 1289 193 1440 189V251Q833 169 1162 157Q1296 150 1041 136Z"
        />
        <path
          fill="none"
          stroke="var(--shine)"
          strokeWidth="3"
          d="M1162 151l41-1m-56 17 35-2m-56 12h70m14 7 40 3m16 0 15 1"
        />
        <path fill="var(--ground)" d="M0 156C179 203 393 119 700 151S1157 233 1440 196V270H0Z" />
        <path
          stroke="var(--bank)"
          strokeWidth="2.6"
          fill="none"
          d="M133 199l-6-7m14 6 2-10m3 11 8-6M401 169l-6-6m12 6 3-10M1206 228l-4-10m11 10 5-7m72 0-5-7m10 5 3-6"
        />
        <path
          stroke="var(--paper)"
          strokeWidth="6"
          d="M44 183h1m18 5h1m127-24h1m-39-6h1m82 31h1m-39 16h1m-9 9h1m108-52h1m-24 34h1m144-9h1m795 29h1m101 6h1m-27-17h1m68 4h1"
        />
      </Panorama>
      <Bank>
        <g transform="translate(30 154) scale(.54)">
          <Tree colour="var(--far)" />
        </g>
        <g transform="translate(197 158) scale(.51)">
          <Tree colour="var(--blossom)" blossom />
        </g>
        <g transform="translate(111 184) scale(1.09)">
          <Tree colour="var(--blossom)" blossom />
        </g>
        <path
          stroke="var(--petal)"
          strokeWidth="6"
          d="M195 49l5-3m-12 30 3 2m48-8 5-2m-86 94 4-2m-94 24 6 1m61-5 6-2m113-74 7 3"
        />
        <path d="M47 176l-5-8m12 8 3-13m113 12 4-8m-11 8-2-4m-80 18 18-2m47-1 10 2" />
      </Bank>
      <Bank right>
        <g transform="translate(159 114) scale(.48)">
          <Tree colour="var(--blossom)" blossom />
        </g>
        <g transform="translate(262 141) scale(.78)">
          <Tree colour="var(--blossom)" blossom />
        </g>
        <path d="M197 138l-6-11m14 11 2-8m4 8 7-4M36 116l-3-7m10 6 6-7" />
        <path
          stroke="var(--petal)"
          strokeWidth="5"
          d="M80 80l4-1m10-21 6 2m85-32 6-3m-4 107 3-2m-85-7 6 1"
        />
      </Bank>
    </>
  )
}

function Lake() {
  return (
    <>
      <Clouds />
      <Panorama>
        <path
          fill="var(--haze)"
          d="M0 118L144 84L246 109Q339 88 372 77L461 92L552 64L713 137L851 90L897 111L1044 58L1144 95L1256 77L1440 100V204H0Z"
        />
        <path
          fill="var(--far)"
          d="M0 93Q126 86 205 113L263 115Q316 90 388 122Q678 102 858 127C1036 85 1092 132 1220 113Q1321 90 1440 82V147H0Z"
        />
        <path fill="var(--water)" d="M0 128Q211 126 316 130T589 129T906 128T1440 126V270H0Z" />
        <path
          fill="var(--far)"
          opacity=".34"
          d="M0 128H395L282 135H106L178 140L63 147L0 145ZM1171 128L1440 126V155L1320 152L1387 142Z"
        />
        <path
          stroke="var(--shine)"
          fill="none"
          strokeWidth="3"
          d="M9 158l53-1m18 0h8m166-21h62m11 0h30m-25 16h57m29-11 40 1m548-2h87m7-1 14 1m-87 11h29m103 9h44m25 14h72m-43-33h97m-121 13h41m27 26 75-1m-407-7h43m-54-37h22"
        />
        <path
          fill="var(--bank)"
          d="M0 195Q153 167 274 194Q409 135 611 146Q911 133 1095 181Q1253 229 1440 186V270H0Z"
        />
        <path
          fill="var(--ground)"
          d="M0 168Q155 213 334 184C685 130 865 147 1117 209Q1240 242 1440 194V270H0Z"
        />
        <path
          fill="none"
          stroke="var(--bank)"
          strokeWidth="3"
          d="M306 219l-9-8m13 7 3-12m7 13 4-5m875 18 6-8m36 12 4-8m-9 7-2-6m-810-32-3-8m10 6 4-6"
        />
      </Panorama>
      <Bank>
        <path
          d="M32 187Q43 124 30 92M61 191Q40 144 47 115M57 206Q73 155 108 146M18 184Q18 148-3 149M80 196Q86 150 80 84M54 193Q39 142 6 131M94 194Q105 173 121 170"
          strokeWidth="4"
        />
        <path
          d="M20 97L12 61C12 54 23 50 25 58L34 94Q31 103 20 97ZM72 94L68 62Q72 50 81 59L86 93Q79 101 72 94ZM44 120L43 99Q48 90 54 95L56 120Q52 127 44 120Z"
          className="fill-coat-cocoa"
        />
        <path
          d="M12 194Q3 153 1 130Q27 141 38 187Q18 117 62 85Q38 141 57 193Q84 134 121 120Q79 165 80 197"
          fill="var(--far)"
        />
        <path
          d="M-5 189Q24 179 56 194Q77 188 128 203L128 210H-5Z"
          fill="var(--ground)"
          stroke="none"
        />
        <path d="M-2 188q24-9 58 6m5 3 19-1m6-7 12-10" />
        <path
          d="M181 131Q211 124 243 131M156 144Q182 140 198 144M137 153l27 2M205 160l41-3"
          stroke="var(--shine)"
          strokeWidth="3.8"
        />
      </Bank>
      <Bank right>
        <path
          d="M66 159l59-1m-43 8h65m14-6 28-1m-97 15h33"
          stroke="var(--shine)"
          strokeWidth="3.4"
        />
        <path
          d="M122 143L118 39M115 60Q91 91 61 131Q90 126 115 131ZM126 57Q180 98 174 128L128 128Z"
          fill="var(--paper)"
        />
        <path d="M119 39l34 8-33 9ZM126 78Q154 95 166 114L128 115Z" className="fill-poppy" />
        <path d="M51 137Q103 142 190 135L174 153Q113 159 71 152Z" className="fill-coat-ginger" />
        <path d="M76 145l61 1m12-1h16" stroke="var(--paper)" />
        <path
          d="M252 188Q259 162 231 150Q240 172 237 192M274 185Q252 141 267 113Q285 135 282 179Q295 150 312 153"
          fill="var(--far)"
        />
        <path d="M169 219Q244 173 320 178L320 211L169 220Z" fill="var(--ground)" stroke="none" />
        <path d="M223 193Q255 178 298 178M251 196l13-6" />
      </Bank>
    </>
  )
}

function Lane() {
  return (
    <>
      <Clouds />
      <Panorama>
        <path
          fill="var(--haze)"
          d="M0 140Q164 42 323 94T586 110Q778 33 878 104T1150 92Q1271 44 1440 106V270H0Z"
        />
        <path
          fill="var(--far)"
          d="M0 86Q137 63 313 139Q474 84 651 123T874 131Q1098 87 1326 144L1440 116V270H0Z"
        />
        <path
          fill="var(--bank)"
          d="M0 149C410 215 435 57 819 144Q1054 188 1173 126T1440 106V270H0Z"
        />
        <path fill="var(--ground)" d="M0 175Q202 135 543 155T1128 165Q1322 136 1440 192V270H0Z" />
        <path
          fill="var(--track)"
          d="M397 126Q190 141 255 155C380 179 110 194 64 270H224C227 199 446 191 288 151Q252 140 397 126Z"
        />
        <path
          fill="none"
          stroke="var(--bank)"
          strokeWidth="3"
          d="M126 240q19-16 60-29m27-9 24-9m94-21q-3-7-15-9m-64-23q10-4 23-5M1139 211l-6-10m16 11 4-9m128-16 5-7m-13 9-5-9"
        />
        <g fill="none" strokeWidth="7">
          <path
            stroke="var(--far)"
            d="M50 217l9-3m61-18 10 5m116-20 8-2m49 32 9 2m866-12 9 2m77 17 10-4m39-11 10 2m72 2 7-5"
          />
          <path
            stroke="var(--shine)"
            d="M100 210l9 1m57 5 8-4m62-37 10 2m152 23 7 3m777 12 7-4m127-18 10 2m28 20 9-4"
          />
        </g>
      </Panorama>
      <Bank>
        <g transform="translate(181 131) scale(.6)">
          <Tree colour="var(--gold)" />
        </g>
        <g transform="translate(73 174) scale(1.02)">
          <Tree colour="var(--rust)" />
        </g>
        <path d="M18 180l30-8m47 5 19 1m36-22 8-11m-14 11-2-9m48-13 18 2m-146 61 9-5m-31 6-7-7" />
        <path
          stroke="var(--rust)"
          strokeWidth="6"
          d="M150 31l6-3m50 6 6 3m-77 79 5 2m92-25 7 1m-122 71 8-3"
        />
      </Bank>
      <Bank right>
        <g transform="translate(224 144) scale(.87)">
          <Tree colour="var(--gold)" />
        </g>
        <g transform="translate(111 148) scale(.50)">
          <Tree colour="var(--rust)" />
        </g>
        <path
          d="M4 175Q123 153 300 176L300 187Q146 165 5 184ZM19 158Q170 130 300 151V162Q139 143 19 166Z"
          className="fill-coat-wheat"
        />
        <path
          d="M22 182L18 150L23 145L29 149L32 182ZM94 182L93 137L100 131L105 136L108 182ZM192 191L199 132L206 128L213 135L207 191ZM286 211L282 145L290 139L299 144L301 211Z"
          className="fill-coat-ginger"
        />
        <path d="M193 193l-10-13m18 13 14-7m-123-1-8-7m15 6 4-8M35 175l-11 13m238-6-12-2m-83-33-14-2" />
      </Bank>
    </>
  )
}

function Pine() {
  return (
    <g>
      <path d="M-5-30L-6 0H5L4-30" className="fill-taupe" />
      <path
        d="M0-145Q-7-116-24-98L-15-99Q-22-81-36-69L-23-73Q-30-53-44-44L-30-45Q-37-29-53-18Q-12-8 51-18L29-45L43-44L21-74L34-71L14-101L24-99Z"
        fill="var(--pine)"
      />
      <path
        fill="var(--snow)"
        d="M0-145Q-9-112-24-98Q-16-95-7-102Q1-97 5-105Q17-96 24-99Q10-117 0-145ZM-36-69Q-22-77-15-91Q0-78 16-91L34-71Q23-65 13-72Q6-65-5-73Q-13-66-22-71Q-26-67-36-69ZM-45-44L-30-60Q-21-54-12-60Q-4-53 4-59Q14-54 25-64L43-44Q30-41 19-48Q13-38 2-47Q-9-36-19-46Q-32-37-45-44ZM-53-18L-35-34Q-26-27-15-34Q-2-24 9-33Q16-25 33-37L51-18Q-4-8-53-18Z"
      />
    </g>
  )
}

function SnowValley() {
  return (
    <>
      <Panorama>
        <path
          fill="var(--haze)"
          d="M0 105L107 33L151 67L204 58L297 116L405 79L475 30L498 50L512 47L564 85L581 106L608 88L704 157L780 98L802 102L911 37L964 89L998 64L1070 98L1194 40L1255 90L1363 57L1440 90V270H0Z"
        />
        <path
          fill="var(--snow)"
          d="M405 79L475 30L498 50L512 47L564 85L515 68L523 86L480 57L463 78L456 65L420 87L438 68ZM827 86L911 37L951 76L919 61L924 83L898 62L860 87L871 70ZM1112 78L1194 40L1237 75L1201 61L1188 77L1174 61Z"
        />
        <path
          fill="var(--far)"
          d="M0 67L107 129L144 119L192 147L304 105L398 136L442 116L479 133L558 84L679 148L775 134L870 72L951 119L1086 88L1179 128L1301 58L1350 103L1393 85L1440 111V270H0Z"
        />
        <path
          fill="var(--snow)"
          d="M276 120L304 105L329 113L316 111L309 119L290 114ZM825 101L870 72L900 90L875 86L867 97L859 89ZM1220 104L1301 58L1350 103L1313 83L1310 95L1289 79L1268 98L1267 84Z"
        />
        <path
          fill="var(--bank)"
          d="M0 130Q180 91 375 146T785 138Q905 109 1062 132T1440 125V270H0Z"
        />
        <path
          fill="var(--ground)"
          d="M0 180Q183 199 380 160T764 161Q921 168 1154 154Q1314 148 1440 183V270H0Z"
        />
        <path
          fill="var(--bank)"
          d="M0 204Q89 183 211 214Q138 207 0 223ZM863 203Q1017 191 1147 220Q957 204 863 203ZM1196 197Q1352 163 1440 200Q1322 182 1196 197Z"
        />
        <path
          fill="none"
          stroke="var(--snow)"
          strokeWidth="4"
          d="M28 181q62 8 151-3m36-2 27-4m802-9 52-4m29-2 10-1m182 52 62-3"
        />
        <path
          fill="none"
          stroke="var(--paper)"
          strokeWidth="5.6"
          d="M33 59h.2M87 31h.2M192 49h.2M140 107h.2M47 132h.2M236 97h.2M378 20h.2M422 117h.2M383 88h.2M521 34h.2M763 69h.2M843 21h.2M995 45h.2M1110 23h.2M1123 73h.2M1022 121h.2M1164 95h.2M1294 23h.2M1365 58h.2M1413 26h.2M1397 118h.2"
        />
      </Panorama>
      <Bank>
        <g transform="translate(41 166) scale(.69)">
          <Pine />
        </g>
        <g transform="translate(196 143) scale(.5)">
          <Pine />
        </g>
        <g transform="translate(117 175) scale(1.06)">
          <Pine />
        </g>
        <g transform="translate(176 188) scale(.65)">
          <Pine />
        </g>
        <path
          d="M-2 172Q38 158 76 170M78 182Q105 164 141 178M155 190Q184 181 217 192"
          fill="var(--ground)"
          stroke="var(--far)"
        />
      </Bank>
      <Bank right>
        <g transform="translate(70 151) scale(.45)">
          <Pine />
        </g>
        <g transform="translate(269 154) scale(.87)">
          <Pine />
        </g>
        <path
          d="M197 76C235 58 194 55 203 38Q206 31 228 24Q238 22 230 9Q257 22 225 37C202 46 258 62 197 76"
          fill="var(--paper)"
          stroke="none"
          opacity=".8"
        />
        <path d="M193 101V78H210V110" className="fill-coat-chestnut" />
        <path d="M189 82Q186 75 192 74L209 73Q216 76 211 82Z" fill="var(--snow)" />
        <path d="M96 117L136 81L225 119L226 158H95Z" className="fill-coat-chestnut" />
        <path d="M136 79L197 82L238 123L177 122Z" className="fill-coat-cocoa" />
        <path
          d="M138 77L199 78L241 117Q242 125 231 123L186 122Q179 126 173 121L136 88L94 125Q88 129 84 122Q80 117 87 113L129 78Q132 76 138 77Z"
          fill="var(--snow)"
        />
        <path d="M136 80l41 36m-3 6 1 36m-50 0v-29h20v29" />
        <path
          d="M184 130h15v16h-15zM206 130h13v16h-13zM129 107q7-9 14 0v11h-14Z"
          className="fill-sunshine"
        />
        <path
          d="M192 132v13m21-13v13m-77-39v11M102 135h13m-8 7h8m36 4h16m-11-8h8"
          strokeWidth="1.8"
        />
        <path
          d="M50 163Q85 147 133 156Q198 144 246 158Q279 152 307 165Q252 183 122 174Q52 167 50 163Z"
          stroke="none"
          fill="var(--ground)"
        />
        <path d="M49 162Q91 146 132 156M162 153Q205 145 241 157" stroke="var(--far)" />
      </Bank>
    </>
  )
}

const landscapes = { spring: Orchard, summer: Lake, autumn: Lane, winter: SnowValley }

export function PicnicLandscape() {
  const { season } = useScene()
  const Landscape = landscapes[season]
  return (
    <div
      aria-hidden="true"
      data-landscape={season}
      className="landscape pointer-events-none absolute inset-0 overflow-clip"
    >
      <div className="landscape-art absolute inset-0">
        <Landscape />
      </div>
      <Panorama>
        <path
          className="fill-grass"
          d="M0 250Q112 212 307 244C579 286 794 234 1045 246T1440 232V270H0Z"
        />
      </Panorama>
    </div>
  )
}
