import { DogPortrait } from '@/components/dog-portrait'
import { Eye, Nose } from '@/components/dog-features'
import { MeadowEdge } from '@/components/picnic'

// Front-facing dogs share the same lip line. The chin and tongue move
// together, while the nearer noses get bigger without stretching the jaw.
interface MuzzleProps {
  expression: 'open' | 'pant' | 'smile'
  noseScale: number
  warm?: boolean
}

function Muzzle({ expression, noseScale, warm }: MuzzleProps) {
  const panting = expression === 'pant'
  return (
    <g strokeWidth="3.8">
      <path
        className="fill-muzzle-ink"
        d="M-38 27C-36 42-38 57-23 71C-13 80 11 80 23 71C36 58 36 42 38 27Z"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M-34 34L-25 37Q-27 53-30 47ZM34 34L25 37Q27 52 30 47Z"
      />
      {expression === 'open' ? (
        <g>
          <path
            d="M-24 59Q-18 50 0 52Q16 49 24 59Q19 72 0 73Q-18 72-24 59Z"
            className="fill-tongue"
            stroke="none"
          />
          <path d="M0 52l1 6" className="stroke-rosewood" strokeWidth="3" />
          <path
            className="fill-paper"
            stroke="none"
            d="M-22 57Q-19 55-17 66Q-13 62-9 67Q-5 62 0 67Q5 62 9 67Q13 62 17 66Q19 55 22 57Q22 71 0 71Q-22 71-22 57Z"
          />
        </g>
      ) : (
        <g strokeWidth="3">
          <path
            d={
              panting
                ? 'M-24 53C-17 48-7 47 0 50Q17 45 24 53C24 68 20 90 2 90C-17 90-26 77-24 53Z'
                : 'M-24 55Q-16 46-1 50Q16 46 24 54C23 71 15 79 1 79Q-21 79-24 55Z'
            }
            className="fill-tongue"
          />
          <path d="M0 50Q-2 57 0 64" className="stroke-rosewood" />
          {panting && (
            <path d="M4 75q1-5 4-4q3 3-1 9q-5 2-3-5" stroke="none" className="fill-rosewood" />
          )}
        </g>
      )}
      <path
        className={warm ? 'fill-coat-cream' : 'fill-paper'}
        stroke="none"
        d="M-44 17C-43 7-26-16 0-18C26-16 43 7 44 17L37 29Q0 31-37 29Z"
      />
      <path
        className={warm ? 'fill-coat-cream' : 'fill-paper'}
        d={
          expression === 'open'
            ? 'M-46 17C-43 45-31 47-17 38Q0 27 17 38C31 47 43 45 46 17M0 33V14'
            : 'M-45 18C-43 39-30 48-10 39Q0 34 10 39C29 47 44 40 45 18M0 36V14'
        }
        strokeWidth="4.3"
      />
      <path d="M-28 18h.1m7 5h.1M28 18h.1m-7 5h.1" strokeWidth="3.2" />
      <Nose x={0} y={0} scale={noseScale} />
    </g>
  )
}

function CreamRetriever() {
  return (
    <g transform="translate(2 78)">
      <path
        className="fill-paper"
        d="M-1 283Q-8 238 8 204L1 210Q4 189 20 171Q35 154 33 120L170 101Q171 148 196 175L190 173Q215 205 208 282Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M30 171Q40 154 38 123L164 108Q164 145 179 168L164 162Q160 185 128 199L134 191Q115 202 76 189L86 189Q60 184 45 160Z"
      />
      <path
        d="M29 197q-7 6-10 20m23-26-6 14m33-13q2 8 11 15l-1-6q6 10 18 15m55-26q4 12 13 17"
        strokeWidth="3.2"
        className="stroke-coat-silver"
      />
      <g transform="rotate(-4 106 88)">
        <path
          className="fill-coat-cream"
          d="M135 26Q182 19 194 65L190 61Q202 80 198 101L194 93Q192 122 174 133Q158 137 149 108Z"
        />
        <path
          className="fill-paper"
          d="M39 78C37 41 61 21 86 18L80 15Q94 11 103 14Q115 9 134 16Q157 18 172 42C179 54 178 65 183 74L179 72Q186 95 176 114L175 109Q168 128 152 140Q139 166 112 167Q84 167 72 144Q54 140 43 121L46 124Q34 107 39 78Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M49 73Q54 36 88 34L82 39Q92 37 97 41C74 41 65 60 55 87L53 79L48 95ZM135 29Q157 33 170 57Q151 43 136 46L141 41L130 40Z"
        />
        <path
          className="fill-coat-cream"
          d="M71 24C44 22 17 44 12 70L10 65Q2 82 10 111L13 104Q18 131 29 138L29 132Q45 149 56 136C60 127 49 120 48 94Q46 60 58 47"
        />
        <path
          d="M38 52Q18 76 28 104M37 99q0 11 6 22M180 54q9 12 8 29"
          className="stroke-coat-silver"
          strokeWidth="3.3"
        />
        <path d="M66 79q-6 8-7 17m109-19 4 9" className="stroke-coat-shade" strokeWidth="4" />
        <Eye rim="brown" r={6.95} x={79} y={55} angle={-6} />
        <Eye rim="brown" r={6.55} x={150} y={56} angle={9} />
        <g transform="translate(116 81) scale(1.055 1.01)">
          <Muzzle expression="open" noseScale={2.07} />
        </g>
      </g>
    </g>
  )
}

// The wet retriever is looking up to our left. Draw the far cheek behind
// the open jaw, with the tongue falling over the near lip.
function PinkNose() {
  return (
    <g transform="translate(179 113) scale(.86)" strokeWidth="5.25">
      <path
        className="fill-paper"
        d="M12 292Q6 237 25 204L17 209Q21 194 36 173Q43 155 43 112L157 99C151 147 174 172 183 197L176 193Q195 231 186 292Z"
      />
      <path
        className="fill-coat-shade"
        stroke="none"
        d="M35 187Q50 157 46 125H153Q150 155 168 183L155 175Q145 197 109 211L117 203Q83 208 64 183L66 192Q56 185 50 173Z"
      />
      <path
        d="M58 199l-7 14m15-5-3 9m74-18q7 8 7 18"
        className="stroke-coat-silver"
        strokeWidth="3.4"
      />
      <g transform="rotate(-5 100 90)">
        <path
          className="fill-coat-cream"
          d="M67 28Q34 25 25 62L26 58Q9 81 14 107L16 101Q21 129 42 129L55 103Z"
        />
        <path
          className="fill-paper"
          d="M36 72Q34 43 53 27Q74 9 98 14L93 10Q105 10 112 15Q146 14 164 61Q180 91 158 126L160 121Q142 143 119 144C108 167 72 169 56 152Q44 141 43 106Z"
        />
        <path
          className="fill-coat-shade"
          stroke="none"
          d="M75 26Q124 4 151 58L146 55Q162 81 140 118L142 108Q124 132 102 132Q122 113 113 92Q103 78 97 64Q115 73 128 65Q121 51 98 50L111 46Q102 30 75 26Z"
        />
        <path
          className="fill-coat-cream"
          d="M142 39Q178 41 187 80L182 75Q194 92 197 112L191 106Q191 135 176 149L176 141Q157 163 141 146Q134 136 142 112Q153 83 143 62"
        />
        <path
          className="stroke-coat-silver"
          strokeWidth="3.5"
          d="M160 65Q175 85 163 113M177 98q0 21-14 34M152 113l-3 15M126 112l-7 9"
        />
        <path
          className="stroke-coat-shade"
          strokeWidth="5"
          d="M45 47Q50 36 62 36M100 44Q111 37 124 48"
        />
        <Eye rim="brown" x={55} y={48} r={5.8} angle={-12} />
        <Eye rim="brown" x={111} y={55} r={7.4} angle={9} />
        <path
          className="fill-muzzle-ink"
          d="M46 88Q54 102 52 122Q48 147 73 152C103 159 128 126 116 96Z"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M53 103L63 105Q60 120 57 118ZM59 138Q57 130 60 126L67 139Q73 136 80 141L76 145Q66 145 59 138Z"
        />
        <path
          className="fill-tongue"
          strokeWidth="3.6"
          d="M70 133Q72 118 91 106L104 106Q104 117 115 131C128 148 141 163 136 175C131 189 112 181 102 170Q89 157 83 138Q76 131 70 133Z"
        />
        <path className="stroke-rosewood" strokeWidth="3.3" d="M89 118Q93 132 103 144" />
        <path
          className="fill-paper"
          d="M78 52Q64 56 44 61Q20 66 25 90Q28 107 52 105C68 124 105 120 119 94"
          stroke="none"
        />
        <path
          d="M40 64Q21 72 25 91Q29 107 52 105C68 124 105 120 119 94M52 105L49 87"
          strokeWidth="4.6"
        />
        <path d="M73 87h.1m9 6h.1m-13 3h.1" strokeWidth="3.8" />
        <g transform="translate(48 78) rotate(10)" strokeWidth="4">
          <path
            className="fill-nose-pink"
            d="M-23-1C-23-23 23-26 25-4C26 9 10 18-2 18C-10 18-24 9-23-1Z"
          />
          <path
            className="fill-rosewood"
            stroke="none"
            d="M-21 2Q-8 9 0 8Q10 9 22 2Q17 12-1 16Q-15 12-21 2Z"
          />
          <path
            className="fill-muzzle-ink"
            d="M-19 1Q-13-7-10 4Q-16 8-19 1ZM19-1Q10-6 7 6Q16 8 19-1Z"
            strokeWidth="2.7"
          />
          <path d="M-14-8Q-10-12-4-12" className="stroke-paper" strokeWidth="2.8" />
          <path d="M-2 10v6" strokeWidth="3" />
        </g>
      </g>
    </g>
  )
}

function FlowerPortrait() {
  return (
    <g transform="translate(261 10) scale(.93)" strokeWidth="4.85">
      <path
        d="M7 370Q4 307 18 257L9 263C14 225 29 194 30 169L26 174Q29 158 28 104H169Q163 150 178 181L172 177Q183 197 191 236Q198 279 194 365Z"
        className="fill-paper"
      />
      <path
        d="M36 116L158 115Q151 140 164 170L155 165Q150 193 121 209L128 199Q103 214 88 196L89 203Q66 195 58 174L56 181Q40 164 36 116Z"
        className="fill-coat-cream"
        stroke="none"
      />
      <path
        d="M54 164q-5 18 2 28l1-8q6 18 22 22M139 178q1 16-11 27m-35-5q0 13 17 21"
        className="stroke-coat-shade"
        strokeWidth="3.5"
      />
      <g transform="rotate(6 100 88)">
        <path
          className="fill-coat-cream"
          d="M58 31C40 39 19 59 16 84L20 79Q18 92 8 111L12 108Q7 130 23 146L23 142Q45 156 50 135L63 84ZM144 32Q172 41 185 80L181 75Q183 93 194 116L189 113C197 139 185 158 173 162L175 157Q158 164 153 136L139 86Z"
        />
        <path
          d="M36 68Q30 79 30 98Q28 114 22 119M36 114q0 10-3 15M169 69q7 12 7 28m-7 12q-1 14 6 25"
          className="stroke-coat-wheat"
          strokeWidth="3.2"
        />
        <path
          className="fill-paper"
          d="M39 73C41 40 65 3 102 16C133 7 157 35 161 66Q166 89 158 108L162 103Q155 127 134 144Q129 164 112 170L115 167Q103 175 88 169L89 172Q72 167 66 146Q45 132 38 102L43 107Q37 90 39 73Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M45 77Q48 46 69 40L65 44Q75 41 82 48Q57 44 49 83L49 75Q45 95 52 108Q42 99 45 77ZM119 49Q131 38 143 45L138 40Q152 44 157 74Q146 49 119 49Z"
        />
        <path
          className="fill-coat-shade"
          stroke="none"
          d="M54 66Q63 43 83 58Q65 60 54 70ZM121 57Q141 45 150 69Q135 57 121 60ZM54 101Q62 111 75 119L126 118L146 98Q144 137 121 151H79Q59 138 54 101Z"
        />
        <Eye rim="brown" x={67} y={56} r={7.35} angle={-7} />
        <Eye rim="brown" x={135} y={56} r={7.2} angle={6} />
        <g transform="translate(101 91)" strokeWidth="3.9">
          <path
            className="fill-muzzle-ink"
            d="M-32 26Q-32 56-23 64Q-14 70 0 70Q17 70 24 63Q31 55 32 26Z"
          />
          <path
            className="fill-tongue"
            stroke="none"
            d="M-24 51Q-11 45 0 48Q13 46 23 51L18 60Q3 64-17 60Z"
          />
          <path
            className="fill-paper"
            stroke="none"
            d="M-23 44Q-20 44-16 56Q-12 53-9 58Q-5 54 0 58Q5 54 9 58Q12 53 16 56Q20 44 23 44Q22 54 18 59Q0 65-18 59Q-22 54-23 44Z"
          />
          <path
            className="fill-paper"
            stroke="none"
            d="M-42 14Q-41-22-12-27Q16-33 31-16Q48 6 36 34L-36 33Z"
          />
          <path className="fill-paper" d="M-42 9C-42 27-34 46-20 42Q0 33 20 42C35 46 42 27 42 9" />
          <path d="M0 16V37M-26 20h.1m6 5h.1M26 20h.1m-6 5h.1" strokeWidth="3.5" />
          <Nose x={0} y={0} scale={2.02} />
        </g>
      </g>
    </g>
  )
}

function HoneyRetriever() {
  return (
    <g transform="translate(391 70)">
      <path
        className="fill-coat-cream"
        d="M7 293Q-4 248 14 219L5 225Q8 208 25 187L19 190Q38 164 38 114H164Q160 156 185 186L177 181Q195 196 199 223L191 215Q211 241 200 293Z"
      />
      <path
        className="fill-coat-wheat"
        stroke="none"
        d="M26 201Q44 165 44 131L161 117Q158 156 175 191L159 177Q147 198 127 203L134 195Q108 216 78 204L86 202Q54 196 46 173Z"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M58 195Q84 208 103 230L100 219Q121 217 145 198L133 224L137 221Q123 248 95 264L101 253Q81 248 63 219L72 221Z"
      />
      <path
        d="M41 204Q31 218 31 229M45 218l-3 9M160 205l8 13"
        className="stroke-coat-wheat"
        strokeWidth="3.3"
      />
      <g transform="rotate(6 100 100)">
        <path
          d="M36 87Q30 25 80 13L75 11Q96 6 104 11Q132 7 157 34Q178 62 163 99L166 96Q162 119 143 137Q126 174 100 174Q66 174 53 131L53 135Q35 116 36 87Z"
          className="fill-coat-cream"
        />
        <path
          className="fill-coat-wheat"
          d="M56 30C27 26 12 53 11 78Q11 110 2 122L8 120Q8 134 3 138Q20 137 26 145C39 154 52 146 47 124Q38 81 50 51M147 29C174 27 188 52 189 84Q186 109 197 128L191 126Q190 138 178 146L180 141Q151 165 154 132C160 107 164 72 151 52"
        />
        <path
          className="stroke-coat-ginger"
          d="M33 53Q22 66 23 88M33 93q-1 19-7 30M171 59Q182 84 172 110M182 110l-6 14"
          strokeWidth="3.4"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M49 73C57 45 80 42 88 61Q94 70 106 64C127 43 145 50 149 81L144 76Q154 118 130 145L133 136Q101 193 68 142L69 150Q50 127 54 96L48 104Z"
        />
        <path
          d="M56 49q6-7 16-6M127 44q10-2 17 7"
          strokeWidth="3.6"
          className="stroke-coat-wheat"
        />
        <Eye rim="brown" r={6.7} x={65} y={65} angle={-5} />
        <Eye rim="brown" r={6.7} x={135} y={65} angle={5} />
        <g transform="translate(100 92) scale(.87 .94)">
          <Muzzle expression="open" noseScale={2.03} />
        </g>
      </g>
    </g>
  )
}

function TrailRetriever() {
  return (
    <g transform="translate(530 22)">
      <path
        className="fill-paper"
        d="M-1 343Q-2 256 15 227L6 234Q8 212 24 181L19 186Q37 151 36 100L158 101Q161 154 182 190L177 187Q204 249 201 345Z"
      />
      <path
        d="M40 143Q61 171 105 170L155 127Q153 157 166 171L155 167Q139 191 96 191L102 187Q63 190 44 168Z"
        className="fill-coat-cream"
        stroke="none"
      />
      <path
        d="M25 181Q59 193 102 208Q136 201 175 179L180 192Q146 217 110 221L111 343H96L95 222Q53 211 21 194Z"
        className="fill-denim"
      />
      <path
        d="M43 149Q68 183 97 177L92 172Q121 179 146 152Q146 184 131 194L136 188Q114 207 89 202L94 206Q53 200 43 169Z"
        className="fill-paper"
        stroke="none"
      />
      <path
        d="M71 181q8 11 23 14l-2-4q9 5 18 2m25-15-9 10"
        className="stroke-coat-shade"
        strokeWidth="3.8"
      />
      <rect
        x="95"
        y="207"
        width="17"
        height="14"
        rx="4"
        className="fill-coat-black"
        strokeWidth="3.5"
      />
      <path d="M100 212h6" strokeWidth="2.5" className="stroke-coat-shade" />
      <g transform="rotate(-3 105 90)">
        <path
          className="fill-coat-cream"
          d="M134 25Q175 18 189 61Q193 79 199 92L194 88Q197 105 185 118L186 111Q182 129 162 136L158 104Z"
        />
        <path
          className="fill-paper"
          d="M40 81C38 57 53 24 79 16Q93 10 104 13Q144 4 165 44C175 63 182 105 153 139Q143 174 114 173Q87 175 70 151Q44 136 40 112L44 114Z"
        />
        <path
          d="M66 27C38 21 14 43 12 73Q10 90 2 103L9 99Q5 121 18 132L18 125C21 139 39 150 45 138Q50 132 45 118Q34 73 54 47"
          className="fill-coat-cream"
        />
        <path
          className="stroke-coat-wheat"
          strokeWidth="3"
          d="M33 53Q22 65 21 94M32 98q-1 14 4 22M172 52q9 8 11 28M183 91l-4 12"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M53 72Q55 41 83 39L78 43Q87 40 95 50Q68 47 55 80ZM120 43Q142 33 155 51L140 47Q131 48 120 43Z"
        />
        <Eye rim="brown" r={6.95} x={74} y={58} angle={-3} />
        <Eye rim="brown" r={6.95} x={142} y={58} angle={5} />
        <g transform="translate(108 84) scale(.94 1.02)">
          <Muzzle expression="smile" noseScale={1.91} />
        </g>
      </g>
    </g>
  )
}

function CopperRetriever() {
  return (
    <g transform="translate(676 108) scale(.96)" strokeWidth="4.85">
      <path
        className="fill-coat-wheat"
        d="M4 270Q-4 222 12 203L7 204Q12 184 29 164Q42 145 38 90L161 84Q157 149 180 173L176 172Q197 195 199 213L192 208Q206 228 198 272Z"
      />
      <path
        className="fill-coat-ginger"
        stroke="none"
        d="M36 116L158 114Q157 161 176 184Q161 180 153 166Q147 195 105 213L109 205Q74 211 47 173L48 183L40 169L23 187Z"
      />
      <path
        d="M29 193q-6 11-4 19m19-8-4 8M116 192q-6 12-13 13l6-1q-10 15-24 15m55-27q12-4 17-17"
        className="stroke-coat-ginger"
        strokeWidth="3.7"
      />
      <g transform="rotate(-5 93 86)">
        <path
          d="M39 59C39 29 61 11 92 11Q135 7 151 39Q171 77 147 133Q131 168 95 168Q60 165 46 132L41 133Q29 107 39 59Z"
          className="fill-coat-wheat"
        />
        <path
          d="M64 24C38 28 15 55 13 95Q17 120 4 142L12 138Q9 149 9 156Q26 153 35 138L34 145Q47 140 47 116C44 94 42 68 53 49M133 27Q176 24 188 63L183 60Q199 92 189 114Q185 130 194 148L187 143L188 154Q161 151 153 131L155 138Q142 134 147 109Q153 83 145 52"
          className="fill-coat-ginger"
        />
        <path
          className="stroke-coat-chestnut"
          strokeWidth="3.4"
          d="M36 58Q23 77 28 95Q32 114 24 127M36 101q3 10 0 17M164 50Q186 75 174 104Q171 121 178 134M164 97q-3 13 0 19"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M47 109Q49 91 67 83Q86 75 94 69Q108 76 122 76Q152 83 140 126L138 122Q137 152 98 157Q68 158 50 129L53 129Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M53 57Q57 38 74 42L81 48Q65 44 53 57ZM112 46Q130 34 137 52Q128 44 112 46Z"
        />
        <Eye rim="brown" r={6.4} x={66} y={57} angle={-4} />
        <Eye rim="brown" r={6.45} x={126} y={57} angle={5} />
        <g transform="translate(94 86) scale(.97 1.02)">
          <Muzzle expression="pant" noseScale={1.95} warm />
        </g>
      </g>
    </g>
  )
}

function SofaRetriever() {
  return (
    <g transform="translate(797 14)">
      <path
        className="fill-coat-ginger"
        d="M4 350Q-6 268 19 226L10 233Q16 211 27 194L20 201Q39 154 35 103L159 91Q161 149 181 173L175 171Q193 191 198 220L192 212Q213 257 196 345Z"
      />
      <path
        className="fill-coat-chestnut"
        stroke="none"
        d="M35 107L156 91Q160 146 176 174L154 158Q159 183 130 192L134 182Q97 213 54 178L56 190Q34 174 35 107Z"
      />
      <path
        className="fill-coat-wheat"
        stroke="none"
        d="M73 174Q100 199 126 186L121 191Q139 186 148 179Q142 199 110 214L118 205Q85 211 73 174Z"
      />
      <path
        d="M117 225q16-2 22-13m14-18q-6 12 0 23m18-35q9 11 8 21M94 237q15 9 7 28l7-5q1 14-9 23m46-39q9 11 3 26"
        className="stroke-coat-chestnut"
        strokeWidth="3.6"
      />
      <g transform="rotate(10 102 96)">
        <path
          className="fill-coat-chestnut"
          d="M132 28Q161 21 180 56Q185 82 198 94L193 93Q201 102 190 120L191 114Q185 132 166 130L149 101Z"
        />
        <path
          className="fill-coat-ginger"
          d="M37 68Q39 38 60 24Q74 12 101 14L94 11Q148 7 162 47Q169 64 169 89Q178 127 151 141Q130 167 104 165Q78 165 61 147Q45 143 37 121L40 124Q26 99 37 68Z"
        />
        <path
          className="fill-coat-wheat"
          stroke="none"
          d="M72 32Q102 11 128 22L120 24Q140 25 147 40Q130 36 122 42Q112 60 129 72Q142 77 158 93L123 123L79 105Q94 94 99 74L104 78Q114 54 98 43L105 44Q94 31 72 32Z"
        />
        <path
          className="fill-coat-chestnut"
          d="M69 27C48 20 24 40 19 63Q14 78 7 88L12 87Q2 103 8 119L9 114Q16 133 29 136L25 131C46 150 63 137 57 118C45 87 49 58 57 49"
        />
        <path
          d="M35 56Q35 76 24 88Q18 99 21 110M39 91q-4 14 2 26M173 66q0 15 9 26"
          className="stroke-coat-ginger"
          strokeWidth="3.5"
        />
        <path
          d="M66 48Q77 37 94 43M136 41Q148 36 155 46"
          className="stroke-coat-chestnut"
          strokeWidth="4.3"
        />
        <Eye rim="brown" x={81} y={59} r={7.1} angle={-6} />
        <Eye rim="brown" x={146} y={54} r={6.3} angle={2} />
        <path d="M89 108Q88 148 123 149Q151 150 161 100Z" className="fill-muzzle-ink" />
        <path
          d="M116 132Q124 126 137 129Q146 130 141 137Q127 149 119 141Q115 138 116 132Z"
          className="fill-tongue"
          stroke="none"
        />
        <path d="M103 130l2 3m40-5-2 2" strokeWidth="3" className="stroke-paper" />
        <path
          className="fill-coat-wheat"
          stroke="none"
          d="M75 90Q84 73 115 73Q158 67 166 93Q173 122 143 118Q135 118 130 113Q83 144 75 90Z"
        />
        <path strokeWidth="4.3" d="M75 101C79 126 109 132 130 113Q163 128 167 99M130 113L130 93" />
        <path d="M98 103h.1m9 6h.1m46-11h.1" strokeWidth="3.4" />
        <g transform="translate(128 88) rotate(-10)">
          <Nose x={0} y={0} scale={1.87} />
        </g>
      </g>
    </g>
  )
}

export function RetrieverGroup() {
  return (
    <div className="relative bg-background">
      <svg
        role="group"
        aria-label="Golden Retriever"
        shapeRendering="geometricPrecision"
        className="ink-drawing mx-auto block w-[96%] max-w-[50rem] text-ink sm:w-[80%] lg:w-[72%]"
        viewBox="-12 0 1024 340"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4.65"
      >
        <g>
          <DogPortrait dog="sonne">
            <SofaRetriever />
          </DogPortrait>
          <DogPortrait dog="marke">
            <TrailRetriever />
          </DogPortrait>
          <DogPortrait dog="stups">
            <FlowerPortrait />
          </DogPortrait>
          <DogPortrait dog="honig">
            <HoneyRetriever />
          </DogPortrait>
          <DogPortrait dog="creme">
            <CreamRetriever />
          </DogPortrait>
          <DogPortrait dog="kupfer">
            <CopperRetriever />
          </DogPortrait>
          <DogPortrait dog="rosa">
            <PinkNose />
          </DogPortrait>
        </g>
      </svg>
      <MeadowEdge className="pointer-events-none absolute inset-x-0 -bottom-1 h-[clamp(2rem,7vw,5.25rem)] [&_.picnic-flowers]:right-[4%] max-lg:[&_.picnic-flowers]:hidden" />
    </div>
  )
}
