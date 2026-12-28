import { DogPortrait } from '@/components/dog-portrait'
import { Eye, Nose } from '@/components/dog-features'
import { MeadowEdge } from '@/components/meadow-edge'

function CreamMuzzle() {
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
      <path
        className="fill-paper"
        stroke="none"
        d="M-44 17C-43 7-26-16 0-18C26-16 43 7 44 17L37 29Q0 31-37 29Z"
      />
      <path
        className="fill-paper"
        d="M-46 17C-43 45-31 47-17 38Q0 27 17 38C31 47 43 45 46 17M0 33V14"
        strokeWidth="4.3"
      />
      <path d="M-28 18h.1m7 5h.1M28 18h.1m-7 5h.1" strokeWidth="3.2" />
      <Nose x={0} y={0} scale={2.07} />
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
          <CreamMuzzle />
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
    <g transform="translate(390 65)">
      <path
        className="fill-coat-cream"
        d="M7 298Q-4 248 14 219L5 225Q8 208 25 187L19 190Q38 164 38 114H164Q160 156 185 186L177 181Q195 196 199 223L191 215Q211 241 200 298Z"
      />
      <path
        className="fill-coat-wheat"
        stroke="none"
        d="M28 202Q44 168 42 129L161 117Q158 171 182 190L162 180Q152 198 139 201L143 193Q95 219 65 193L69 202Q51 195 44 175Z"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M61 177Q103 198 146 174Q144 204 128 222L129 213Q120 235 96 249L103 237Q80 228 71 206L77 211Q65 196 61 177Z"
      />
      <path
        d="M43 198q-13 12-12 26m15-14-4 12m119-26q10 9 10 20M92 202q6 10 15 13"
        className="stroke-coat-wheat"
        strokeWidth="3.1"
      />
      <g transform="rotate(3 104 96)">
        <path
          className="fill-coat-wheat"
          d="M125 19C163 15 187 38 189 82Q189 109 201 131L194 128Q196 140 186 151L187 145Q164 159 154 131Z"
        />
        <path
          className="fill-coat-cream"
          d="M42 70Q42 29 75 17Q89 8 110 12L106 10Q166 8 169 68Q168 87 173 101L168 97Q165 124 146 142L143 146Q133 179 110 180Q83 182 72 158Q44 142 42 112L39 117Q33 96 42 70Z"
        />
        <path
          className="fill-coat-wheat"
          d="M61 25C33 21 18 42 15 80Q14 103 5 118L11 114Q10 125 6 131Q17 132 25 139C42 150 53 136 48 119Q39 80 54 46"
        />
        <path
          className="stroke-coat-ginger"
          strokeWidth="3.2"
          d="M35 49Q25 65 26 81T21 116M36 97q2 15-3 28M175 58Q184 86 177 105M179 117q0 10 5 15"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M49 95Q51 62 70 48Q85 38 94 61L102 70Q110 76 121 63Q141 34 159 70Q155 68 152 67Q166 91 148 126L150 119Q141 162 122 163L82 155Q51 130 58 100L53 110Q50 96 57 77Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M57 71Q68 48 85 64L92 76Q75 65 57 75ZM127 75Q141 52 156 68L158 77Q142 67 127 75Z"
        />
        <path
          className="stroke-coat-wheat"
          strokeWidth="3.2"
          d="M61 49q6-7 16-6M134 45q10-2 17 6"
        />
        <Eye rim="brown" x={73} y={62} r={7.2} angle={-6} />
        <Eye rim="brown" x={139} y={62} r={6.95} angle={5} />
        <g transform="translate(111 103)" strokeWidth="3.9">
          <path className="fill-muzzle-ink" d="M-34 19C-33 50-30 70-4 70Q25 71 30 49L34 17Z" />
          <path
            className="fill-tongue"
            stroke="none"
            d="M-24 47Q-9 37 2 43Q14 34 23 43Q21 60 8 61Q-18 65-24 47Z"
          />
          <path d="M2 42Q-3 47 0 52" strokeWidth="3" className="stroke-rosewood" />
          <path
            className="fill-paper"
            stroke="none"
            d="M-25 43Q-23 42-17 56Q-13 52-9 58Q-5 53-2 58Q2 53 5 58Q10 53 13 56Q19 43 23 43Q21 60 12 60Q-10 65-20 58Q-25 53-25 43Z"
          />
          <path
            className="fill-coat-shade"
            stroke="none"
            d="M-42 6C-42-10-25-30-4-30Q29-31 36-4L38 19Q30 46 10 35Q-5 30-19 38Q-39 40-42 6Z"
          />
          <path
            className="fill-paper"
            stroke="none"
            d="M-43 7Q-41-12-26-13Q-16-3 1-3Q21-4 28-14Q40-3 37 14Q32 41 13 36Q-5 29-20 37Q-40 40-43 7Z"
          />
          <path
            d="M-43 9C-42 32-32 42-16 37Q-4 30 11 36C26 43 36 33 37 12M-2 17L-3 33"
            strokeWidth="4.25"
          />
          <path d="M-27 16h.1m7 6h.1M24 16h.1m-6 6h.1" strokeWidth="3.2" />
          <Nose x={0} y={0} scale={2.03} />
        </g>
      </g>
    </g>
  )
}

function TrailRetriever() {
  return (
    <g transform="translate(530 19)">
      <path
        className="fill-paper"
        d="M5 347Q0 268 13 228L7 236Q8 209 25 183L19 187Q36 151 36 95L157 95Q158 151 179 190L173 186Q198 226 198 347Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M35 134Q75 156 99 161L156 121Q156 160 168 175L154 170Q151 194 114 206L119 197Q67 203 44 175L47 182Q35 166 35 134Z"
      />
      <path
        className="fill-denim"
        d="M24 176Q56 195 103 201Q147 192 172 171L178 184Q148 207 112 214L115 347H100L98 216Q50 206 20 190Z"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M43 149Q68 183 97 177L92 172Q121 179 146 152Q146 184 131 194L139 188Q114 215 89 208L94 212Q53 203 43 169Z"
      />
      <path
        d="M64 178q2 13 21 21l-2-6q11 8 21 6m25-10-10 11m26-41q8 6 6 16M38 228Q43 240 54 245"
        className="stroke-coat-shade"
        strokeWidth="3.6"
      />
      <rect
        x="98"
        y="199"
        width="17"
        height="14"
        rx="4"
        className="fill-coat-black"
        strokeWidth="3.5"
      />
      <path d="M103 204h6" strokeWidth="2.5" className="stroke-coat-shade" />
      <g transform="rotate(-3 98 88)">
        <path
          className="fill-coat-cream"
          d="M69 23C41 12 17 36 14 64L12 59Q10 82 2 99L7 96Q2 109 10 123L11 117Q15 134 30 134L29 129Q38 140 48 129L53 79Z"
        />
        <path
          className="fill-paper"
          d="M33 78C33 43 50 14 92 14Q126 10 144 25Q170 42 165 87L169 83Q169 107 151 133L153 127Q144 151 122 163L124 159Q100 178 66 164Q42 145 33 104L37 108Q32 95 33 78Z"
        />
        <path
          className="fill-coat-cream"
          d="M132 20Q169 10 185 50L181 47Q186 63 198 73L193 72Q195 88 202 103L196 100Q196 118 186 124L187 117Q177 134 159 137Q144 137 151 113Q164 76 150 46"
        />
        <path
          className="stroke-coat-wheat"
          strokeWidth="3.1"
          d="M30 46Q21 60 22 85M26 92l-4 12M164 39Q178 54 179 80M169 82q0 12-6 28M184 94l-2 12"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M36 69Q45 33 65 35L59 39Q79 36 83 52Q66 44 50 58L45 68L46 60ZM108 46Q133 21 152 58L147 54Q152 62 151 72Q141 42 108 46Z"
        />
        <path
          className="fill-coat-shade"
          stroke="none"
          d="M40 86Q46 108 62 106L116 104Q139 101 146 80Q141 122 131 138L125 143L65 148Q47 141 40 86Z"
        />
        <Eye rim="brown" x={61} y={51} r={6.55} angle={-7} />
        <Eye rim="brown" x={128} y={49} r={6.6} angle={5} />
        <g transform="translate(95 81)" strokeWidth="3.95">
          <path
            className="fill-muzzle-ink"
            d="M-39 19Q-36 68-22 76Q-5 90 17 78Q35 68 40 40L42 18Z"
          />
          <path
            className="fill-paper"
            stroke="none"
            d="M-31 34Q-31 43-26 48L-23 37ZM33 34Q33 41 28 48L26 37Z"
          />
          <path
            className="fill-tongue"
            strokeWidth="2.9"
            d="M-24 47Q-13 43-3 46Q12 43 25 46Q30 54 23 68C18 80-14 81-20 71Q-28 59-24 47Z"
          />
          <path className="stroke-rosewood" d="M-2 46q3 7 2 13" strokeWidth="3" />
          <circle cx="-16" cy="55" r="2.3" stroke="none" className="fill-rosewood" />
          <path
            className="fill-paper"
            stroke="none"
            d="M-44 10C-43-13-19-24 2-23Q33-25 46 10Q44 44 15 35Q0 29-19 35Q-41 42-44 10Z"
          />
          <path d="M-44 11Q-41 44-17 36Q-1 29 14 35Q40 45 46 10M0 16V32" strokeWidth="4.3" />
          <path d="M-26 16h.1m7 6h.1M28 15h.1m-6 6h.1" strokeWidth="3.2" />
          <Nose x={0} y={0} scale={1.96} />
        </g>
      </g>
    </g>
  )
}

function CopperRetriever() {
  return (
    <g transform="translate(677 103) scale(.96)" strokeWidth="4.85">
      <path
        className="fill-coat-wheat"
        d="M4 270Q-4 222 12 203L7 204Q12 184 29 164Q42 145 38 90L161 84Q157 149 180 173L176 172Q197 195 199 213L192 208Q206 228 198 272Z"
      />
      <path
        className="fill-coat-ginger"
        stroke="none"
        d="M35 105L162 103Q156 148 173 178L161 167Q157 192 130 200L135 193Q95 215 54 191L54 198Q41 188 38 166L27 182Z"
      />
      <path
        d="M38 169Q43 187 68 189L62 184Q95 199 122 184L113 194Q146 186 157 166Q167 193 141 204L148 196Q132 213 99 224L109 216Q69 222 38 196L44 196Z"
        className="fill-coat-wheat"
        stroke="none"
      />
      <path
        d="M38 184q1 10-6 17M65 199q12 11 31 5l-7 6q28-2 42-16m21 2q-6 11-22 18"
        className="stroke-coat-ginger"
        strokeWidth="3.1"
      />
      <g transform="rotate(-5 97 88)">
        <path
          className="fill-coat-ginger"
          d="M54 32Q12 53 13 102Q16 125 4 151L9 148L8 156Q25 157 34 145L32 151Q55 132 51 115L59 63Z"
        />
        <path
          className="fill-coat-wheat"
          d="M32 79C33 45 60 11 92 14Q119 9 143 37C159 50 167 88 159 111L162 108Q159 129 139 142Q127 168 98 171Q61 172 49 136Q31 119 32 79Z"
        />
        <path
          className="fill-coat-ginger"
          d="M143 39Q179 43 193 75L187 72Q198 90 190 113Q185 137 193 147L184 143Q181 151 171 153L174 149Q146 156 150 130Q157 92 143 62"
        />
        <path
          className="stroke-coat-chestnut"
          strokeWidth="3.4"
          d="M25 79Q20 91 23 103T19 136M164 61Q183 80 175 111Q172 127 180 138M165 104q-5 14 0 25"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M46 64Q49 40 77 41L71 44Q77 43 82 48Q61 43 46 64ZM111 45Q131 35 140 54Q129 45 111 45ZM45 101Q47 77 68 72Q76 70 84 62Q91 74 111 71C148 70 154 123 126 145L131 136Q101 156 72 147Q51 133 45 101Z"
        />
        <Eye rim="brown" x={62} y={52} r={6.55} angle={-6} />
        <Eye rim="brown" x={125} y={52} r={6.65} angle={6} />
        <g transform="translate(92 82)" strokeWidth="4">
          <path
            className="fill-muzzle-ink"
            d="M-39 17Q-36 64-24 76C-9 94 18 90 31 72Q41 59 44 18Z"
          />
          <path
            className="fill-paper"
            d="M-33 33Q-32 44-28 48L-25 34ZM37 30Q37 41 32 46L29 32Z"
            stroke="none"
          />
          <path
            className="fill-tongue"
            strokeWidth="3.2"
            d="M-24 50Q-14 46 0 49Q17 49 27 45C34 66 27 91 9 92C-15 95-25 76-24 50Z"
          />
          <path d="M0 50Q4 57 3 68" className="stroke-rosewood" strokeWidth="3" />
          <path d="M4 80q1-6 4-5q3 4-1 10q-4 1-3-5" stroke="none" className="fill-rosewood" />
          <path
            className="fill-coat-cream"
            stroke="none"
            d="M-42 9Q-41-16-10-19Q33-25 49 9C47 27 38 38 16 32Q-1 27-16 37Q-38 42-42 9Z"
          />
          <path
            d="M-42 14C-41 38-31 45-12 36Q-1 29 14 33C30 37 45 32 49 12M0 14L1 32"
            strokeWidth="4.3"
          />
          <path d="M-26 16h.1m7 6h.1M28 15h.1m-6 6h.1" strokeWidth="3.2" />
          <Nose x={0} y={0} scale={1.96} />
        </g>
      </g>
    </g>
  )
}

function SofaRetriever() {
  return (
    <g transform="translate(799 14)">
      <path
        className="fill-coat-ginger"
        d="M7 350Q-6 265 19 223L10 232Q12 212 31 189L23 195Q41 163 39 100L150 93Q156 148 179 172L171 171Q197 195 196 218L190 211Q208 253 197 346Z"
      />
      <path
        className="fill-coat-chestnut"
        stroke="none"
        d="M39 101L152 92Q159 150 175 175L152 161Q159 182 136 193L139 185Q114 207 92 197L98 204Q59 201 43 159L40 168Q36 139 39 101Z"
      />
      <path
        className="fill-coat-wheat"
        stroke="none"
        d="M90 184Q117 199 141 177L139 185Q154 182 157 174Q159 200 119 218L127 208Q109 210 97 202L106 201Q96 198 90 184Z"
      />
      <path
        d="M116 233q6-10 20-13l-6 7q28-10 21-27m16-13q11 13 8 32M128 249q-9 5-12 21l8-6q1 14-9 23m40-46q9 11 3 26"
        className="stroke-coat-chestnut"
        strokeWidth="3.6"
      />
      <g transform="rotate(3 104 89)">
        <path
          className="fill-coat-chestnut"
          d="M138 28C173 34 174 61 197 87L191 84Q202 100 186 118L188 111Q180 134 153 126L141 86Z"
        />
        <path d="M172 61q3 14 12 25m-8 7 3 9" className="stroke-coat-ginger" strokeWidth="3.2" />
        <path
          className="fill-coat-ginger"
          d="M38 68Q42 35 67 22Q84 7 111 15Q137 10 151 29Q169 46 167 72Q176 93 164 112L166 107Q166 137 144 150Q130 164 104 162Q78 161 61 145L63 150Q24 129 38 68Z"
        />
        <path
          className="fill-coat-chestnut"
          stroke="none"
          d="M58 90Q54 59 72 43Q86 35 99 48Q82 42 71 61Q60 76 63 89ZM136 43Q152 32 162 60Q149 46 136 43Z"
        />
        <path
          className="fill-coat-wheat"
          stroke="none"
          d="M82 25Q97 16 111 22Q125 17 141 29Q129 25 122 30L123 27Q105 25 99 32L101 26Q91 22 82 25Z"
        />
        <path
          className="fill-coat-chestnut"
          d="M73 25Q41 24 23 62Q19 80 7 97L12 94C2 110 20 120 25 126L25 121Q39 138 54 127Q62 121 58 105Q49 74 62 49"
        />
        <path
          d="M42 53Q31 65 29 82Q27 95 21 99M41 88q-6 10-2 23"
          className="stroke-coat-ginger"
          strokeWidth="3.6"
        />
        <Eye rim="brown" x={86} y={54} r={7.1} angle={-7} />
        <Eye rim="brown" x={146} y={54} r={6.25} angle={7} />
        <path className="fill-muzzle-ink" d="M83 106Q90 134 114 142Q149 154 158 115Z" />
        <path
          className="fill-tongue"
          stroke="none"
          d="M121 133Q130 125 138 130Q141 131 138 136Q129 140 122 136Z"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M108 128Q111 134 114 130ZM149 127Q147 133 144 131Z"
        />
        <path
          className="fill-coat-wheat"
          stroke="none"
          d="M81 107C86 84 108 79 120 65Q139 56 152 72Q176 89 165 118Q161 133 142 124Q134 120 124 127Q89 135 81 107Z"
        />
        <path
          d="M82 106C92 133 104 135 123 128Q134 122 144 126Q165 132 167 101M135 100L135 125"
          strokeWidth="4.3"
        />
        <path d="M102 104h.1m9 6h.1M158 106h.1" strokeWidth="3.4" />
        <g transform="translate(135 87) rotate(-5)">
          <Nose x={0} y={0} scale={1.89} />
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
      <MeadowEdge className="pointer-events-none absolute inset-x-0 -bottom-1 h-[clamp(2rem,7vw,5.25rem)] [&_.meadow-flowers]:right-[4%] max-lg:[&_.meadow-flowers]:hidden" />
    </div>
  )
}
