import { DogPortrait } from '@/components/dog-portrait'
import { Eye, Nose } from '@/components/dog-features'
import { MeadowEdge } from '@/components/picnic'

// All muzzle coordinates start at the nose. Keep the lips, teeth and tongue
// together when a dog looks up or turns its head.
interface MuzzleProps {
  tongue: 'short' | 'relaxed' | 'long' | 'peek'
  nose?: 'pink' | 'raised' | 'black'
  coat?: 'cream' | 'white'
}

function Muzzle({ tongue, nose = 'black', coat = 'white' }: MuzzleProps) {
  return (
    <g strokeWidth="4">
      <path
        className="fill-muzzle-ink"
        d="M-44 24Q-43 35-33 47C-24 59-22 70 0 70C22 70 24 59 33 47Q43 35 44 24Z"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M-33 34Q-32 44-26 48Q-24 48-25 34ZM33 34Q32 44 26 48Q24 48 25 34Z"
      />
      {tongue === 'short' && (
        <g>
          <path
            className="fill-tongue"
            strokeWidth="2.7"
            d="M-24 51Q-20 41-1 44C13 42 21 45 24 51Q20 64 0 64Q-19 64-24 51Z"
          />
          <path d="M-1 44L0 51" strokeWidth="3" className="stroke-rosewood" />
          <path
            d="M-18 54Q-15 59-11 57Q-9 60-4 58Q0 61 4 58Q9 60 11 57Q15 59 18 54C17 67-17 67-18 54Z"
            className="fill-paper"
            stroke="none"
          />
        </g>
      )}
      {tongue === 'peek' && (
        <g>
          <path
            className="fill-tongue"
            strokeWidth="2.9"
            d="M-24 53Q-20 43-5 45C9 42 24 46 23 54Q19 67 0 67Q-19 67-24 53Z"
          />
          <path d="M-3 46L-1 53" strokeWidth="3" className="stroke-rosewood" />
        </g>
      )}
      {tongue === 'relaxed' && (
        <g>
          <path
            className="fill-tongue"
            strokeWidth="3"
            d="M-22 48Q-17 41 0 44Q14 41 22 47C26 65 19 82 2 82C-14 82-25 65-22 48Z"
          />
          <path d="M0 44Q2 49 1 58" strokeWidth="3.3" className="stroke-rosewood" />
        </g>
      )}
      {tongue === 'long' && (
        <g>
          <path
            className="fill-tongue"
            strokeWidth="3.2"
            d="M-25 45Q-19 39-2 42Q17 38 24 46C31 66 44 87 27 98C13 108-10 100-17 84Q-25 67-25 45Z"
          />
          <path d="M-2 43Q0 58 8 68" strokeWidth="3.4" className="stroke-rosewood" />
        </g>
      )}
      <path
        className={coat === 'white' ? 'fill-paper' : 'fill-coat-cream'}
        stroke="none"
        d="M-45 21C-47 4-23-23 0-23C23-23 47 4 45 21Q43 36 26 35Q10 35 0 28Q-10 35-26 35Q-43 36-45 21Z"
      />
      <path
        d={
          nose === 'raised'
            ? 'M-47 19C-42 39-26 42-11 33Q0 26 11 33C26 42 42 39 47 19M0 30V15'
            : 'M-45 21C-41 39-28 45-13 37C-4 32 4 32 13 37C28 45 41 39 45 21M0 33V14'
        }
        strokeWidth="4.5"
      />
      {tongue !== 'peek' && <path d="M-29 17h.1m7 5h.1M29 17h.1m-7 5h.1" strokeWidth="3.5" />}
      {nose === 'pink' ? (
        <g>
          <path
            className="fill-nose-pink"
            d="M-24-1C-23-23 22-24 24-2C25 11 7 18 0 18C-7 18-25 10-24-1Z"
          />
          <path
            className="fill-rosewood"
            stroke="none"
            d="M-21 2Q-8 9 0 8Q10 9 21 2Q17 11 0 16Q-15 11-21 2Z"
          />
          <path
            d="M-20 0Q-11-7-9 5Q-16 9-20 0ZM20 0Q10-7 9 5Q16 9 20 0Z"
            className="fill-muzzle-ink"
            strokeWidth="2.7"
          />
          <path d="M-13-8Q-9-11-4-11" className="stroke-paper" strokeWidth="2.6" />
          <path d="M0 10v6" strokeWidth="3" />
        </g>
      ) : (
        <Nose x={0} y={0} scale={nose === 'raised' ? 1.99 : 1.88} />
      )}
    </g>
  )
}

function CreamRetriever() {
  return (
    <g transform="translate(9 78)">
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
        d="M29 197q-7 6-10 20m23-26-6 14m33-13q2 8 11 15l-1-6q6 10 18 15"
        strokeWidth="3.2"
        className="stroke-coat-silver"
      />
      <g transform="rotate(-6 106 88)">
        <path
          className="fill-coat-cream"
          d="M147 28Q178 20 192 55Q203 76 195 104L194 97Q186 122 171 122Z"
        />
        <path
          className="fill-paper"
          d="M41 88Q37 33 83 19L78 17Q90 12 102 14L99 11Q111 10 121 14C154 12 182 36 181 71Q185 86 178 98L182 96Q179 118 159 131Q145 166 118 172Q93 174 76 150Q50 138 42 119L47 121Q39 113 41 88Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M50 72Q55 33 96 24Q73 35 71 49Q88 41 99 59C78 54 66 63 62 75L60 71Q51 89 56 105Q44 91 50 72ZM143 27Q168 39 173 64Q161 50 142 54Q148 47 157 47Z"
        />
        <path
          className="fill-coat-cream"
          d="M70 25C46 25 19 44 13 69L10 65Q5 79 11 107L13 101Q16 125 29 140L28 134Q62 161 51 111Q41 68 58 47"
        />
        <path
          d="M38 52Q18 76 28 104M39 93q-2 12 2 22M175 49q9 10 11 25"
          className="stroke-coat-silver"
          strokeWidth="3.3"
        />
        <Eye rim="brown" r={7.8} x={81} y={65} angle={-6} />
        <Eye rim="brown" r={7.8} x={146} y={64} angle={4} />
        <path d="M65 85l-6 10m7-3-3 6M163 82l4 9" className="stroke-coat-shade" strokeWidth="4" />
        <g transform="translate(116 95) scale(1.03 1.01)">
          <Muzzle tongue="short" nose="raised" />
        </g>
      </g>
    </g>
  )
}

function PinkNose() {
  return (
    <g transform="translate(176 118) scale(.86)" strokeWidth="5.25">
      <path
        className="fill-paper"
        d="M14 292Q7 237 25 204L17 209Q21 194 36 173Q46 151 42 108H159C151 147 174 172 183 197L176 193Q195 231 186 292Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M35 187Q50 157 46 125H153Q150 155 168 183L155 175Q145 197 109 211L117 203Q83 208 64 183L66 192Q56 185 50 173Z"
      />
      <path
        d="M58 199l-7 14m15-5-3 9m74-18q7 8 7 18"
        className="stroke-coat-silver"
        strokeWidth="3.4"
      />
      <g transform="rotate(-1 100 90)">
        <path
          className="fill-coat-cream"
          d="M65 30Q44 19 23 41Q9 55 9 87L6 83Q5 121 23 141L23 135Q42 159 60 124ZM135 29Q167 23 187 53Q195 67 193 93L197 88Q193 138 178 142L179 135Q161 158 145 128Z"
        />
        <path
          className="fill-paper"
          d="M32 64Q37 21 78 15Q107 6 138 20Q161 32 166 60Q171 84 162 95L166 93Q161 111 149 124Q131 174 101 174Q68 174 55 138Q35 117 32 94L36 97Q29 84 32 64Z"
        />
        <path
          d="M22 64Q16 88 25 108M32 102l3 16M176 66Q185 104 171 126M166 114l-3 11"
          strokeWidth="3.6"
          className="stroke-coat-wheat"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M43 79Q42 42 71 28L66 33Q81 24 89 29Q68 39 61 56L57 53Q49 59 43 79ZM111 24Q142 24 152 51L149 48Q159 63 153 85Q147 50 125 43L131 41Z"
        />
        <Eye rim="brown" r={7.8} x={66} y={67} angle={-4} />
        <Eye rim="brown" r={7.8} x={134} y={67} angle={4} />
        <g transform="translate(100 100) scale(.88 .97)">
          <Muzzle nose="pink" tongue="relaxed" />
        </g>
      </g>
    </g>
  )
}

function UpturnedNose() {
  return (
    <g transform="translate(262 17) scale(.93)" strokeWidth="4.85">
      <path
        d="M7 370Q4 307 18 257L9 263C14 225 29 194 30 169L26 174Q29 158 28 104H169Q163 150 178 181L172 177Q183 197 191 236Q198 279 194 365Z"
        className="fill-paper"
      />
      <path
        d="M37 134L157 128L162 176L152 166Q147 190 120 200L125 192Q99 215 65 194L73 195Q54 186 43 165L36 181Z"
        className="fill-coat-cream"
        stroke="none"
      />
      <path
        d="M64 188Q67 201 78 205L77 199Q84 211 93 214M131 193q-1 7-8 13M129 210l-8 7"
        className="stroke-coat-silver"
        strokeWidth="3.3"
      />
      <g transform="rotate(-2 100 90)">
        <path
          className="fill-coat-cream"
          d="M72 30C48 17 20 31 8 64L12 62Q-4 93 9 121L11 114Q17 141 35 146C49 145 52 126 53 99ZM132 29C164 21 191 43 192 76L196 70Q203 104 185 128Q175 149 159 137L152 92Z"
        />
        <path
          className="fill-paper"
          d="M29 86C25 48 47 15 82 14L78 10Q91 10 98 15Q132 5 154 29Q173 48 171 82Q165 117 155 124L159 122Q150 143 135 147Q121 168 99 168Q76 169 56 146Q31 130 31 109L35 113Z"
        />
        <path
          className="stroke-coat-wheat"
          strokeWidth="3.4"
          d="M23 63Q14 78 22 106M181 65q6 18-1 35"
        />
        <path
          className="fill-coat-shade"
          stroke="none"
          d="M44 72Q44 39 80 38L67 43Q57 46 53 59L51 56ZM120 39Q153 37 156 72L148 58L146 62Q138 43 120 39Z"
        />
        <Eye rim="brown" r={7.65} x={65} y={60} angle={-4} />
        <Eye rim="brown" r={7.65} x={135} y={60} angle={4} />
        <g transform="translate(100 86) scale(.99 1.06)">
          <Muzzle nose="raised" tongue="short" />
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
      <g transform="rotate(4 100 100)">
        <path
          d="M36 87Q30 25 80 13L75 11Q96 6 104 11Q132 7 157 34Q178 62 163 99L166 96Q162 119 143 137Q126 174 100 174Q66 174 53 131L53 135Q35 116 36 87Z"
          className="fill-coat-cream"
        />
        <path
          className="fill-coat-wheat"
          d="M56 30C31 24 6 57 6 91L3 87Q0 119 17 141L17 135Q26 156 42 146C56 137 37 100 43 73Q44 57 50 51M147 29C170 24 198 61 194 91L197 87Q200 115 184 142L183 135Q169 155 157 145C144 130 168 87 151 52"
        />
        <path
          className="stroke-coat-ginger"
          d="M32 54Q19 68 20 102M30 90q-1 17 4 27M175 58Q184 89 173 116M182 107l-5 14"
          strokeWidth="3.4"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M51 78C53 50 86 45 89 71Q97 88 109 71C115 43 151 54 148 83L144 80Q154 118 130 145L133 136Q101 193 68 142L69 150Q50 127 54 96L48 104Z"
        />
        <path
          d="M56 49q6-7 16-6M127 44q10-2 17 7"
          strokeWidth="3.6"
          className="stroke-coat-wheat"
        />
        <Eye rim="brown" r={7.8} x={67} y={66} angle={-5} />
        <Eye rim="brown" r={7.8} x={133} y={66} angle={5} />
        <g transform="translate(100 100) scale(.87 .97)">
          <Muzzle tongue="short" />
        </g>
      </g>
    </g>
  )
}

function TaggedRetriever() {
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
      <path className="fill-coat-chestnut" d="M29 167Q91 196 171 166L175 179Q103 210 25 180Z" />
      <path d="M100 190v10" strokeWidth="4" />
      <circle cx="100" cy="208" r="9" className="fill-rosewood" strokeWidth="3.7" />
      <path d="M95 205l3-3" strokeWidth="2.6" className="stroke-petal" />
      <g transform="rotate(-9 105 90)">
        <path
          className="fill-coat-cream"
          d="M132 19Q180 17 191 63Q203 99 178 122L180 116Q176 131 166 134Z"
        />
        <path
          className="fill-paper"
          d="M40 81C38 57 53 24 79 16Q93 10 104 13Q144 4 165 44C175 63 182 105 153 139Q143 174 114 173Q87 175 70 151Q44 136 40 112L44 114Z"
        />
        <path
          d="M66 27C34 20 11 55 9 80L6 76Q2 118 20 141L19 132C23 154 52 166 48 139Q32 77 54 47"
          className="fill-coat-cream"
        />
        <path
          className="stroke-coat-wheat"
          strokeWidth="3"
          d="M34 52Q19 79 24 105M30 101q0 11 4 24M171 40q9 7 11 27"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M53 72Q55 41 83 39L78 43Q87 40 95 50Q68 47 55 80ZM120 43Q142 33 155 51L140 47Q131 48 120 43Z"
        />
        <Eye rim="brown" r={7.8} x={77} y={64} angle={-3} />
        <Eye rim="brown" r={7.8} x={142} y={64} angle={5} />
        <g transform="translate(112 90) scale(.94 1.03)">
          <Muzzle tongue="peek" />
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
        d="M34 200q-10 11-11 20m20-14-6 10m94-10q-4 11-17 18m42-28 9 10"
        className="stroke-coat-ginger"
        strokeWidth="3.7"
      />
      <g transform="rotate(-5 93 86)">
        <path
          d="M39 59C39 29 61 11 92 11Q135 7 151 39Q171 77 147 133Q131 168 95 168Q60 165 46 132L41 133Q29 107 39 59Z"
          className="fill-coat-wheat"
        />
        <path
          d="M65 24C31 24 5 61 10 96L7 89Q4 117 21 137L20 130C29 156 55 154 47 123Q33 78 54 47M138 28C156 22 189 42 195 77L191 72Q204 97 189 127L190 119Q188 146 169 152L169 146Q142 166 147 134Q163 74 144 51"
          className="fill-coat-ginger"
        />
        <path
          className="stroke-coat-chestnut"
          strokeWidth="3.4"
          d="M32 57Q16 82 24 106M30 90q-1 11 4 21M164 49Q184 69 175 108M166 104q0 12-5 24M185 92l-1 8"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M52 119Q49 89 76 76Q85 72 94 58Q101 68 118 72C144 83 148 116 138 139L134 135Q121 163 89 164Q65 161 52 119Z"
        />
        <Eye rim="brown" r={7.8} x={66} y={64} angle={-4} />
        <Eye rim="brown" r={7.8} x={130} y={65} angle={5} />
        <g transform="translate(96 94) scale(.92 1.1)">
          <Muzzle tongue="relaxed" coat="cream" />
        </g>
      </g>
    </g>
  )
}

function SunBather() {
  return (
    <g transform="translate(797 14)">
      <path
        className="fill-coat-wheat"
        d="M4 350Q-6 268 19 226L10 233Q16 211 27 194L20 201Q39 154 35 103L153 91Q161 158 187 189L180 185Q195 208 198 229L192 220Q212 263 196 345Z"
      />
      <path
        className="fill-coat-ginger"
        stroke="none"
        d="M35 107L152 91Q159 150 178 182L152 161Q151 197 119 207L126 199Q82 215 54 181L56 190Q34 174 35 107Z"
      />
      <path
        d="M129 218l-12 8m38-31q9 9 12 27m-14-9 5 11"
        className="stroke-coat-ginger"
        strokeWidth="4"
      />
      <g transform="rotate(16 102 96)">
        <path
          className="fill-coat-ginger"
          d="M70 25Q23 15 10 56L10 51Q-1 71 6 111L9 104Q6 137 31 152Q55 168 60 126ZM142 25Q180 23 193 55L187 52Q206 79 194 117L193 108C191 146 166 163 151 149Z"
        />
        <path
          d="M35 79Q37 33 67 17Q85 6 104 11C149 8 175 41 166 97Q162 129 135 151Q116 167 91 162Q60 156 47 120L45 126Q32 109 35 79Z"
          className="fill-coat-wheat"
        />
        <path d="M43 40Q26 80 46 132M163 48Q182 81 160 131" className="fill-coat-ginger" />
        <path
          d="M23 63Q14 91 26 113M179 54Q190 72 182 97M174 103l-6 15"
          className="stroke-coat-chestnut"
          strokeWidth="3.45"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M49 92C51 71 77 69 90 50L90 55Q98 48 105 42Q111 59 128 66C149 78 158 97 147 115L66 122Z"
        />
        <path d="M52 61Q61 50 74 56M127 56Q140 50 149 61" strokeWidth="5.6" />
        <g transform="translate(102 84) scale(1.01 1.04)">
          <Muzzle tongue="long" nose="raised" coat="cream" />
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
            <SunBather />
          </DogPortrait>
          <DogPortrait dog="marke">
            <TaggedRetriever />
          </DogPortrait>
          <DogPortrait dog="stups">
            <UpturnedNose />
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
