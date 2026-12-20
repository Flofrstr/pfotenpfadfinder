import { DogPortrait } from '@/components/dog-portrait'
import { Eye, Nose } from '@/components/dog-features'
import { MeadowEdge } from '@/components/picnic'

// Portraits share the same pen and flat coat colours as the other dog sketches.
// The three taller dogs sit behind the front row, as in the panorama.
function CreamRetriever() {
  return (
    <g>
      <path
        className="fill-paper"
        d="M5 351C0 321 3 301 12 284Q6 286 2 291C6 259 36 246 44 214L173 186C185 221 217 231 222 263L216 258Q229 280 218 352Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M42 251Q56 229 58 207L180 193C176 226 179 251 158 271L159 263Q143 281 111 272Q124 272 130 267C106 267 97 252 74 251L81 258Q60 248 42 251Z"
      />
      <path
        className="fill-paper"
        d="M46 183Q47 125 82 106Q94 97 113 98Q137 83 165 102Q190 102 201 138L199 173C201 202 189 210 179 231Q172 269 133 260Q111 258 94 242Q63 243 52 224Z"
      />
      <path
        className="fill-coat-cream"
        d="M79 110Q55 110 35 132L30 131Q20 137 19 153L12 169L9 165Q1 192 14 219L13 215Q26 223 32 240Q48 263 64 227Q71 215 62 185L62 159M169 102Q182 95 205 113L199 113Q220 124 220 157L213 185L204 198Q194 196 186 164L182 142"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M72 115Q41 123 31 156L32 146Q13 170 18 201L25 190Q23 217 44 227C30 172 49 136 72 115ZM181 105L198 110L194 114L213 134L208 146Q197 115 181 105Z"
      />
      <path
        d="M41 152Q30 167 33 187M41 173L39 183M182 121l9 12M78 132l7-4M155 115l8-1"
        strokeWidth="3.1"
        className="stroke-coat-silver"
      />
      <Eye x={91} y={147} r={8.6} angle={-20} />
      <Eye x={164} y={133} r={8.2} angle={11} />
      <path
        className="fill-ink"
        d="M96 213Q109 224 128 213Q145 205 151 204C170 206 178 206 185 193Q180 208 177 214C174 236 165 248 149 250Q131 253 116 235Q103 229 96 213Z"
        strokeWidth="3.6"
      />
      <path
        className="fill-tongue"
        d="M119 226C123 219 133 219 141 219C153 211 166 211 171 216C172 228 163 237 150 239Q129 245 119 226Z"
        strokeWidth="3"
      />
      <path className="stroke-rosewood" d="M141 219L146 225" strokeWidth="3" />
      <path
        className="fill-paper"
        d="M118 226Q120 222 122 225L128 234Q129 238 124 236Q120 233 118 226ZM132 239Q133 236 138 239Q139 242 140 239Q143 237 146 239Q148 242 148 238Q151 236 154 237Q155 239 156 236Q161 232 162 235Q161 241 148 243Q135 245 132 239ZM166 231Q169 226 170 221Q172 218 173 222Q174 230 166 231Z"
        stroke="none"
      />
      <path
        d="M147 181L150 204M92 207Q102 225 128 213Q144 205 150 204C162 205 179 211 186 190"
        strokeWidth="4.25"
      />
      <path d="M113 195h.1m7 4h.1m54-15h.1" strokeWidth="4.3" />
      <g transform="rotate(-9 144 169)">
        <Nose x={144} y={169} scale={1.85} />
      </g>
      <path
        d="M20 272q4-6 10-10m-3 19 9-10M62 258q-9 12-6 23M69 269q-2 7 3 12M148 280q-3 4-8 6"
        strokeWidth="3.3"
      />
    </g>
  )
}

function PinkNose() {
  return (
    <g>
      <path
        className="fill-paper"
        d="M207 352Q195 316 209 278L202 284C203 259 228 246 230 211L310 201C311 233 339 243 343 266L336 261C353 286 350 322 344 352Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M215 263Q231 241 229 216L313 196Q307 229 330 253Q314 248 308 237C307 256 289 272 267 275L274 268C254 269 238 250 235 241Q226 257 215 263Z"
      />
      <path
        className="fill-coat-cream"
        d="M227 146C212 134 194 171 190 190Q186 211 201 222Q200 240 211 246L211 240C221 252 238 239 236 210ZM295 134Q326 129 346 160L341 159Q358 170 346 198L349 193Q344 229 326 236L326 229Q309 228 312 195Z"
      />
      <path
        className="fill-paper"
        d="M220 172Q217 143 240 128Q249 118 264 120Q276 112 291 121Q322 135 320 168Q317 183 309 210Q301 248 277 254Q253 253 239 234Q223 221 220 172Z"
      />
      <path
        className="stroke-coat-wheat"
        strokeWidth="3.1"
        d="M205 176Q196 189 203 206M209 198v7M330 164q9 7 6 22M330 184l-2 7"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M231 166Q236 146 253 152L257 167L246 173ZM281 158Q286 142 300 145L309 161Q297 167 281 158Z"
      />
      <Eye x={243} y={162} r={6.8} angle={-12} />
      <Eye x={295} y={156} r={7} angle={12} />
      <path
        className="fill-ink"
        d="M243 208Q249 225 264 218Q276 211 287 216Q303 222 309 207Q300 247 278 249Q253 249 243 208Z"
        strokeWidth="3.6"
      />
      <path
        className="fill-tongue"
        d="M259 228Q260 221 275 223C288 220 296 222 296 229C296 241 289 249 278 250Q260 249 259 228Z"
        strokeWidth="3"
      />
      <path className="stroke-rosewood" d="M276 225L277 231" strokeWidth="3" />
      <path
        className="fill-paper"
        d="M254 226Q256 224 258 228L261 233Q257 235 254 226ZM295 233Q299 224 300 227Q301 232 295 233Z"
        stroke="none"
      />
      <path
        d="M276 202L276 214M241 202Q247 226 263 218Q276 211 286 216Q304 222 311 201"
        strokeWidth="4.25"
      />
      <path
        className="fill-nose-pink"
        d="M260 194Q261 181 277 181Q292 181 293 192Q293 201 277 207Q262 204 260 194Z"
        strokeWidth="3.7"
      />
      <path d="M266 196Q269 193 271 198M288 195Q284 193 283 198" strokeWidth="4.5" />
      <path d="M266 188l5-2" className="stroke-paper" strokeWidth="2.7" />
      <path d="M229 262q-4 5-6 12m13-8-3 5M308 258q8 6 10 16" strokeWidth="3.2" />
    </g>
  )
}

function UpturnedNose() {
  return (
    <g>
      <path
        className="fill-paper"
        d="M287 160Q259 127 283 102L276 107Q281 78 310 74L355 77L410 102Q425 124 429 155C426 188 445 216 456 237Q407 271 406 350H318Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M302 131L407 124Q401 162 380 175L384 176Q376 183 354 183L358 179Q326 181 302 151Z"
      />
      <path
        d="M305 93Q313 65 340 61Q352 58 359 64C382 54 404 69 406 102Q414 123 403 143C394 165 380 175 357 173Q321 174 309 137Z"
        className="fill-paper"
      />
      <path
        d="M324 69Q304 66 287 87L292 86L277 108L298 140Q306 132 306 113L312 94M394 70Q412 66 429 98L424 114L406 141Q412 118 407 98"
        className="fill-coat-cream"
      />
      <path d="M320 95Q326 84 335 90M385 86Q393 83 398 92" strokeWidth="5.6" />
      <path d="M360 113L361 129M325 126Q340 145 361 129Q377 144 395 124" />
      <path
        className="fill-ink"
        d="M330 130Q339 137 347 132Q359 123 375 131Q384 136 391 129Q383 161 361 161Q340 162 330 130Z"
        strokeWidth="3.6"
      />
      <path
        className="fill-tongue"
        d="M343 143Q348 136 357 139Q370 135 378 141Q376 151 361 151Q349 152 343 143Z"
        strokeWidth="3"
      />
      <path className="stroke-rosewood" d="M358 139L360 143" strokeWidth="3" />
      <path
        className="fill-paper"
        d="M342 144Q342 142 344 143L348 150Q344 151 342 144ZM349 151Q349 148 354 149Q355 152 356 150Q359 148 361 150Q362 152 363 149Q365 148 368 149Q369 151 370 148Q373 146 374 148Q373 153 362 154Q352 155 349 151ZM376 149Q379 145 380 141Q383 141 381 145Q379 150 376 149Z"
        stroke="none"
      />
      <path
        d="M360 113L361 127M325 126Q338 139 347 132Q361 122 375 131Q385 136 395 124"
        strokeWidth="4.25"
      />
      <g transform="rotate(-4 361 101)">
        <Nose x={361} y={101} scale={1.42} />
      </g>
      <path
        d="M329 180q-6 11-2 22m9-14-1 7M387 179q2 12 12 18m-12 3 6 7"
        strokeWidth="3.1"
        className="stroke-coat-silver"
      />
    </g>
  )
}

function HoneyRetriever() {
  return (
    <g>
      <path
        className="fill-coat-cream"
        d="M398 354Q388 310 412 272Q404 274 400 279C401 260 423 245 433 225L423 230C438 205 438 185 440 150L548 157C546 202 571 226 585 248L577 244C601 272 608 316 606 352Z"
      />
      <path
        className="fill-coat-wheat"
        stroke="none"
        d="M428 258C443 239 448 215 448 186L553 183Q547 216 566 250Q543 242 537 226C535 245 511 258 489 259L497 253Q470 254 454 231Q446 249 428 258Z"
      />
      <path
        className="fill-coat-cream"
        d="M434 139Q438 95 473 82Q492 72 518 82Q552 94 561 123Q566 150 545 184Q536 212 517 220Q497 245 471 229Q463 220 459 211C446 192 425 193 434 139Z"
      />
      <path
        className="fill-coat-wheat"
        d="M480 84Q466 74 447 94L437 103L438 97Q407 118 411 154L414 150Q413 185 432 185Q450 186 453 149Q454 117 465 106M545 105Q564 94 580 120L578 116Q589 125 592 162L596 156Q608 192 576 215L572 212Q573 226 559 231Q536 225 543 204Q566 158 558 132"
      />
      <path
        className="stroke-coat-ginger"
        d="M428 157q0-24 13-38M437 150l3-12M575 146q10 26-4 46m-2-17-4 13"
        strokeWidth="3.3"
      />
      <path
        className="fill-paper"
        d="M465 174Q472 149 496 149Q522 148 537 176Q541 199 515 219Q497 238 478 229Q463 224 462 208Z"
        stroke="none"
      />
      <path
        d="M475 111q4-6 13-5M534 122q8 0 12 7"
        className="stroke-coat-wheat"
        strokeWidth="4.3"
      />
      <Eye x={481} y={124} r={8} angle={-6} />
      <Eye x={535} y={141} r={7.35} angle={19} />
      <path
        className="fill-ink"
        d="M465 181C471 197 477 196 486 195Q501 192 511 203Q525 218 538 199Q517 237 491 232Q471 228 465 181Z"
        strokeWidth="3.6"
      />
      <path
        className="fill-tongue"
        d="M477 208Q483 201 494 206C505 205 513 211 513 216Q506 225 491 223Q479 221 477 208Z"
        strokeWidth="3"
      />
      <path className="stroke-rosewood" d="M494 206L492 212" strokeWidth="3" />
      <path
        className="fill-paper"
        d="M474 205Q475 201 477 204L481 215Q476 219 474 205ZM482 218Q485 216 488 219Q489 222 490 219Q493 218 496 220Q497 223 498 220Q503 219 504 222C501 227 484 224 482 218ZM508 223L516 214Q518 211 519 214Q517 223 508 223Z"
        stroke="none"
      />
      <path
        d="M502 179L497 195M463 174Q469 198 484 195C495 194 501 193 512 204Q526 216 541 194"
        strokeWidth="4.25"
      />
      <g transform="rotate(13 504 171)">
        <Nose x={504} y={171} scale={1.44} />
      </g>
      <path
        d="M476 173h.1m3 7h.1M521 191h.1M427 246l-7 11m20-5-6 13M547 252l5 8"
        strokeWidth="3.7"
      />
    </g>
  )
}

function TaggedRetriever() {
  return (
    <g>
      <path
        className="fill-paper"
        d="M539 176Q548 134 565 98C571 67 605 42 633 47L696 71Q733 108 720 178Q716 215 741 244L732 240L724 353H540Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M609 100L697 77L705 139Q698 169 670 177L675 171Q651 181 624 163Q621 169 620 175L595 150Z"
      />
      <path
        className="fill-coat-chestnut"
        d="M566 187C603 224 665 235 729 190L734 204C689 245 609 250 563 201Z"
        strokeWidth="3.7"
      />
      <path d="M640 233Q634 234 637 246" strokeWidth="4" />
      <path
        className="fill-rosewood"
        d="M628 255Q626 247 636 244Q647 243 648 255Q649 267 638 267Q626 266 628 255Z"
        strokeWidth="3.6"
      />
      <path
        className="fill-paper"
        d="M587 95C585 64 611 38 642 42Q660 27 686 39Q704 45 713 63Q723 87 710 118Q712 149 684 160Q655 175 628 153Q605 148 593 124Z"
      />
      <path
        className="fill-coat-cream"
        d="M619 49Q602 44 578 64L581 62Q562 82 562 108Q587 164 597 183Q628 181 620 145Q597 95 607 72M697 45Q729 47 731 84Q735 105 707 124L710 104Q720 77 701 62"
      />
      <path
        d="M585 86l8-14M591 109l-2-9m128-35 5 10M614 188l-7 11M661 185q-3 13-11 20"
        className="stroke-coat-silver"
        strokeWidth="3.3"
      />
      <Eye x={627} y={81} r={8.9} angle={-21} />
      <Eye x={686} y={60} r={7.25} angle={14} />
      <path
        className="fill-ink"
        d="M634 123Q644 135 659 127C671 120 677 117 684 119Q697 122 703 106C705 142 695 153 676 154Q652 158 634 123Z"
        strokeWidth="3.6"
      />
      <path
        className="fill-tongue"
        d="M653 138Q659 130 669 131Q681 121 694 127C700 136 694 145 681 149Q661 154 653 138Z"
        strokeWidth="3"
      />
      <path className="stroke-rosewood" d="M669 131L674 137" strokeWidth="3" />
      <path
        className="fill-paper"
        d="M647 135Q650 133 653 138L657 144Q652 145 647 135ZM695 139L697 130Q700 128 700 131Q700 137 695 139Z"
        stroke="none"
      />
      <path
        d="M674 102L677 119M631 119Q644 136 660 126C671 119 676 118 684 119Q699 122 704 101"
        strokeWidth="4.25"
      />
      <g transform="rotate(-11 671 92)">
        <Nose x={671} y={92} scale={1.42} />
      </g>
    </g>
  )
}

function CopperRetriever() {
  return (
    <g>
      <path
        className="fill-coat-wheat"
        d="M703 160Q710 108 742 98Q774 80 807 111L840 147L832 205C832 235 858 248 865 269L854 263Q886 293 875 356H691C684 303 694 277 715 255L707 259Q727 229 725 202Z"
      />
      <path
        d="M717 260Q739 232 735 195L820 182Q819 216 837 242Q824 237 813 225C805 245 789 251 762 254L770 248Q750 249 740 232Q732 252 717 260Z"
        className="fill-coat-ginger"
        stroke="none"
      />
      <path
        d="M726 178Q725 146 753 147Q781 131 811 161Q822 197 802 216Q774 239 753 211Z"
        className="fill-coat-cream"
        stroke="none"
      />
      <path
        d="M723 127Q702 138 690 169L695 164Q680 194 708 217L706 225L715 218Q722 225 715 234Q741 229 735 208Q724 186 726 161M814 116Q846 117 858 155L851 152Q872 171 854 204L859 201L847 218Q836 230 824 211L824 199L820 204Q812 194 822 173L817 139"
        className="fill-coat-ginger"
      />
      <path
        d="M707 166q-11 21 5 36m3-26q-1 6 2 12M834 142q14 15 7 39m-6-10-2 17"
        strokeWidth="3.6"
        className="stroke-coat-chestnut"
      />
      <Eye x={746} y={136} r={7.4} angle={-14} />
      <Eye x={796} y={124} r={7.15} angle={13} />
      <path
        className="fill-ink"
        d="M740 182Q749 192 761 185C776 176 780 177 795 181Q808 182 814 172C809 211 801 222 780 225C758 226 747 198 740 182Z"
        strokeWidth="3.6"
      />
      <path
        className="fill-tongue"
        d="M754 199C755 190 766 189 776 191C791 185 802 189 802 201Q801 226 782 227C767 228 756 216 754 199Z"
        strokeWidth="3"
      />
      <path className="stroke-rosewood" d="M776 193Q780 198 780 207" strokeWidth="3" />
      <path
        className="fill-paper"
        d="M751 196Q751 193 754 194L757 202Q753 204 751 196ZM802 199Q803 196 804 191Q806 189 807 192Q806 200 802 199Z"
        stroke="none"
      />
      <path
        d="M778 157L779 178M737 177Q746 193 760 186C777 176 779 176 794 181Q808 184 816 166"
        strokeWidth="4.25"
      />
      <g transform="rotate(-5 778 151)">
        <Nose x={778} y={151} scale={1.43} />
      </g>
      <path d="M713 278l11-12m-5 18 9-11M795 241q-1 12-10 23M833 251l8 9" strokeWidth="3.4" />
    </g>
  )
}

function SunBather() {
  return (
    <g>
      <path
        className="fill-coat-wheat"
        d="M804 351L813 135Q815 82 852 66L901 54L955 70L965 155C965 189 989 195 995 220L987 215C1003 243 1004 306 994 356Z"
      />
      <path
        className="fill-coat-ginger"
        stroke="none"
        d="M838 91L938 47Q987 78 956 141Q947 169 958 202L945 192Q928 208 902 214L908 207Q877 207 866 184L856 193L843 166Z"
      />
      <path
        className="fill-coat-wheat"
        d="M868 42Q903 11 941 35Q978 42 972 102L965 139Q952 174 917 176L886 164Q855 155 848 131Z"
      />
      <path
        d="M864 44Q853 48 836 59L841 58Q814 68 813 109L818 106Q816 153 844 171L846 162Q856 169 852 141Q847 78 867 60M958 42Q991 64 989 98L994 94Q1005 121 978 153L982 151L967 172Q953 199 946 172L946 150Q961 132 971 113L972 93"
        className="fill-coat-ginger"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M880 112Q885 56 930 64Q959 66 955 112L933 149L902 137Z"
      />
      <path
        d="M830 105q-3-14 3-23M839 99l-1 16M980 108l-7 14M949 212l8 13"
        className="stroke-coat-chestnut"
        strokeWidth="3.3"
      />
      <path d="M877 64Q886 54 896 59M948 72Q957 70 963 83" strokeWidth="6" />
      <path
        className="fill-ink"
        d="M877 111Q884 126 900 116C915 105 921 105 934 118Q945 128 956 113Q940 160 912 164Q878 157 877 111Z"
        strokeWidth="3.6"
      />
      <path
        className="fill-tongue"
        d="M889 126Q897 118 905 124C920 118 932 135 931 156Q931 176 910 177Q889 176 884 154Q881 136 889 126Z"
        strokeWidth="3"
      />
      <path className="stroke-rosewood" d="M905 124Q905 138 913 146" strokeWidth="3" />
      <path
        className="fill-paper"
        d="M882 130Q885 128 886 135Q883 136 882 130ZM929 146Q933 142 936 135Q939 134 938 138Q935 146 929 146Z"
        stroke="none"
      />
      <path
        d="M922 94L918 108M876 106Q881 129 901 115C915 105 922 105 934 118Q946 129 958 108"
        strokeWidth="4.25"
      />
      <g transform="rotate(18 925 83)">
        <Nose x={922} y={83} scale={1.4} />
      </g>
      <path d="M864 200q5 9 13 13M930 211q-5 7-11 9M976 232l7 13M911 248l-7 15" strokeWidth="3.3" />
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
