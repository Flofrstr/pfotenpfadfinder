import { DogPortrait } from '@/components/dog-portrait'
import { Eye, Nose } from '@/components/dog-features'

function FrontPaws() {
  return (
    <g strokeWidth="2.8">
      <path d="M12 86C12 77 17 71 26 71C36 70 42 78 42 87Q42 95 35 95Q30 99 23 96Q13 98 12 86ZM79 87C79 77 85 71 94 71C103 71 108 77 109 86Q109 97 99 96Q93 99 87 95Q79 96 79 87Z" />
      <path d="M23 96q-2-3-1-8m13 7q-2-3-2-7M87 95q-1-4 1-7m11 8q1-4 0-8" strokeWidth="2.1" />
    </g>
  )
}

function BlackLab() {
  return (
    <DogPortrait dog="rotes-halsband">
      <g data-puppy="">
        <path
          className="fill-coat-black"
          d="M21 81Q28 64 34 52L85 42C83 64 99 64 101 81Q62 89 21 81Z"
        />
        <path className="fill-poppy" d="M29 64C44 77 74 75 88 55Q93 56 94 64C76 86 43 84 26 74Z" />
        <circle cx="64" cy="82" r="5" className="fill-honey" strokeWidth="2.3" />
        <g transform="rotate(-15 57 42)" strokeWidth="3.1">
          <path
            className="fill-coat-night"
            d="M42 13C27 7 11 19 9 35Q6 54 15 62C21 67 28 57 31 45L33 33M76 11C89 6 107 17 110 33C113 44 112 57 106 60C96 64 90 49 87 39Z"
          />
          <path
            className="fill-coat-black"
            d="M27 29C28 14 42 6 58 6C76 6 88 14 90 30Q92 43 83 55C79 65 74 75 58 75C46 75 38 68 35 57Q25 47 27 29Z"
          />
          <path
            className="fill-coat-night"
            stroke="none"
            d="M59 8Q79 7 86 23Q87 13 99 23L95 45Q85 38 82 48L68 62Q68 46 62 39Q68 27 59 8Z"
          />
          <path
            className="fill-coat-smoke"
            stroke="none"
            d="M30 33C32 19 39 14 50 12Q42 17 42 22Q38 21 35 31L36 39ZM38 43Q40 36 49 36Q43 40 42 46Z"
          />
          <path
            d="M17 45Q16 29 26 22M95 20q7 4 9 15M36 25q3-4 9-4M66 21q6-3 10 1"
            className="stroke-coat-smoke"
            strokeWidth="2.3"
          />
          <Eye x={41} y={31} r={4.5} rim="amber" angle={-6} />
          <Eye x={73} y={29} r={4.8} rim="amber" angle={5} />
          <path
            className="fill-coat-night"
            d="M40 51C42 37 52 35 60 35C71 35 78 44 77 54Q76 70 58 69Q41 71 40 51Z"
            stroke="none"
          />
          <path
            d="M43 59Q49 65 58 61Q67 65 74 58M58 54V61"
            className="stroke-muzzle-ink"
            strokeWidth="2.1"
          />
          <path d="M52 68q6 3 12-1" className="stroke-coat-silver" strokeWidth="2" />
          <path
            d="M48 53h.1m-4 3h.1m23-4h.1m4 3h.1"
            className="stroke-coat-smoke"
            strokeWidth="1.7"
          />
          <Nose x={58} y={47} scale={0.92} />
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
        <path className="fill-coat-wheat" d="M22 80Q31 70 30 47L88 43Q84 65 99 81Q59 88 22 80Z" />
        <g transform="rotate(-5 60 50)" strokeWidth="3.1">
          <path
            className="fill-coat-chestnut"
            d="M38 26C25 23 17 40 17 57Q15 78 28 80Q36 81 39 66M78 26Q91 22 99 38C105 51 102 76 94 80C86 84 81 74 79 65Z"
          />
          <path
            className="fill-coat-wheat"
            d="M25 42C25 25 40 15 58 15C76 14 91 23 92 42Q92 56 84 66C79 75 75 83 58 83C42 83 36 76 32 64Q25 55 25 42Z"
          />
          <path
            className="fill-coat-ginger"
            stroke="none"
            d="M35 32Q39 25 49 28L44 33Q35 34 32 43ZM67 25Q77 24 83 34Q79 30 70 33Z"
          />
          <path
            className="fill-coat-cream"
            stroke="none"
            d="M33 59Q36 46 50 45Q58 39 67 45C84 49 83 65 77 72Q68 85 49 80Q37 78 33 59Z"
          />
          <Eye x={39} y={40} r={4.3} rim="amber" angle={-4} />
          <Eye x={75} y={39} r={4.7} rim="amber" angle={3} />
          <path
            className="fill-coat-smoke"
            stroke="none"
            d="M40 61Q41 48 57 48C71 48 78 57 75 68Q71 77 58 73Q48 78 42 71Z"
          />
          <path
            d="M42 69Q46 75 57 71Q68 75 74 68M57 63V71M40 61h.1m4 4h.1m30-5h.1m-4 5h.1"
            strokeWidth="2.1"
          />
          <Nose x={57} y={55} scale={1.04} />
        </g>
        <g transform="translate(0 1) rotate(-8 60 22)" strokeWidth="2.2">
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
