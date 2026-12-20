import { DogPortrait } from '@/components/dog-portrait'
import { Eye, Nose } from '@/components/dog-features'

function FrontPaws() {
  return (
    <g strokeWidth="3.1">
      <path d="M14 85Q16 68 33 73C45 77 41 98 29 96Q14 98 14 85ZM79 83C81 66 105 68 106 84Q104 96 94 95Q79 97 79 83Z" />
      <path d="M23 94v-7m8 7-1-8m59 7 1-7m7 7-1-7" strokeWidth="2.25" />
    </g>
  )
}

function BlackLab() {
  return (
    <DogPortrait dog="rotes-halsband">
      <g data-puppy="">
        <path className="fill-coat-black" d="M23 79Q31 67 30 55L83 38Q85 63 97 76Q62 87 23 79Z" />
        <path className="fill-poppy" d="M28 59C43 76 72 73 88 55Q92 57 93 64C77 83 44 87 25 69Z" />
        <circle cx="63" cy="83" r="5" className="fill-honey" strokeWidth="2.3" />
        <g transform="translate(-19 -13) scale(.8)" strokeWidth="3.9">
          <path
            className="fill-coat-night"
            d="M61 41C41 45 37 75 43 94Q44 103 76 103L82 81M113 28Q147 29 153 49Q160 65 146 82Q139 89 135 66L129 55"
          />
          <path
            className="fill-coat-black"
            d="M51 62C52 42 79 25 100 24Q129 20 132 55L132 75Q134 95 117 101L100 114Q83 119 75 104L66 91Q52 78 51 62Z"
          />
          <path
            className="fill-coat-night"
            stroke="none"
            d="M92 32Q110 18 123 36L130 54L129 84Q128 95 109 103L114 81L104 65Q84 47 92 32Z"
          />
          <path
            className="fill-coat-smoke"
            stroke="none"
            d="M59 60Q59 45 82 34L75 42L88 43L77 50L83 57L78 78L68 70L61 70ZM72 84L84 77L101 97L95 107Q76 110 72 84Z"
          />
          <path
            d="M49 85Q42 64 54 51M134 39q9 7 11 14M91 39L98 34M102 39Q108 35 113 37M57 53l7-6M83 65l13-6"
            className="stroke-coat-smoke"
            strokeWidth="3.1"
          />
          <Eye x={65} y={58} r={5.5} narrow rim="amber" angle={8} />
          <Eye x={106} y={46} r={6.4} rim="amber" angle={-17} />
          <path
            className="fill-coat-black"
            d="M77 72Q84 67 95 66L111 73Q121 87 111 97L91 108Q80 108 75 97L72 88Z"
            stroke="none"
          />
          <path d="M85 96L89 101M77 100Q87 102 94 97L111 89M105 82h.1m3 4h.1" strokeWidth="3" />
          <g transform="rotate(-15 88 81)">
            <Nose x={88} y={81} scale={1.29} />
          </g>
          <path className="stroke-coat-shade" d="M84 107L88 109L97 106" strokeWidth="2.7" />
        </g>
        <g className="fill-coat-black">
          <FrontPaws />
        </g>
      </g>
    </DogPortrait>
  )
}

function AutumnLab() {
  return (
    <DogPortrait dog="herbstblatt">
      <g data-puppy="">
        <path className="fill-coat-wheat" d="M23 80Q31 69 30 49L87 41Q87 64 96 80Q60 89 23 80Z" />
        <g transform="translate(9 1) scale(.55)" strokeWidth="5.6">
          <path
            className="fill-coat-chestnut"
            d="M53 59C17 58 19 118 36 144L40 157L57 132M133 53Q167 54 162 89Q170 130 143 149L123 123Z"
          />
          <path
            className="fill-coat-wheat"
            d="M38 81Q38 50 65 35C88 22 119 23 140 52Q157 70 146 112L131 144Q128 155 116 150L74 148Q60 157 54 142Z"
          />
          <path
            className="fill-coat-ginger"
            stroke="none"
            d="M46 69Q51 52 73 47L69 56L61 78L46 78ZM104 39Q132 35 140 63L129 82Q118 68 108 52Z"
          />
          <path
            className="fill-coat-cream"
            stroke="none"
            d="M48 94Q54 77 78 77L110 70Q132 74 136 89L122 146L63 147Z"
          />
          <path
            d="M44 70Q47 107 52 116M144 62L150 76M50 54l12-9M111 41q9-2 17 6"
            strokeWidth="3.7"
          />
          <Eye x={56} y={63} r={7.8} angle={-12} />
          <Eye x={121} y={59} r={8.25} angle={6} />
          <path
            className="fill-coat-smoke"
            d="M58 93Q87 83 115 97Q116 108 122 130Q121 151 110 142Q89 131 68 142Q48 146 58 93Z"
            stroke="none"
          />
          <path
            d="M56 120Q55 132 61 141Q72 132 85 134Q100 130 118 140Q122 138 122 119M84 111L85 132M55 108h.1m3 8h.1m61-12h.1m-4 9h.1"
            strokeWidth="4"
          />
          <path
            className="fill-coat-night"
            d="M55 94C57 79 76 74 92 77Q116 77 108 98Q101 114 84 114Q55 111 55 94Z"
            strokeWidth="4.25"
          />
          <path d="M59 89Q74 73 104 85" className="stroke-rosewood" strokeWidth="5" />
          <path
            d="M62 93Q70 83 73 98M104 92Q95 84 94 97"
            className="stroke-muzzle-ink"
            strokeWidth="7.5"
          />
          <path d="M68 84l11-3" className="stroke-coat-cream" strokeWidth="3.3" />
        </g>
        <g transform="translate(0 3) rotate(-8 60 22)" strokeWidth="2.25">
          <path
            d="M59 21Q39 28 12 10Q33 15 47 13L44 10L55 13L63 19Q76 1 101 9L85 15L91 19Q82 22 70 21L78 25Q72 28 59 21Z"
            className="fill-sunshine"
          />
          <path d="M36 17L61 21Q69 14 84 12M61 21L65 5" />
        </g>
        <g className="fill-coat-wheat">
          <FrontPaws />
        </g>
      </g>
    </DogPortrait>
  )
}

export default function PriceCompanions({ count }: { count: number }) {
  return (
    <>
      {count >= 3 && <BlackLab />}
      {count >= 2 && (
        <g transform="translate(120 0)">
          <AutumnLab />
        </g>
      )}
    </>
  )
}
