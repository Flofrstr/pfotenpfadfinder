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
        d="M5 351Q0 311 15 278L7 287C13 258 39 252 47 217L173 186C185 221 217 231 222 263L216 258Q229 280 218 352Q113 386 5 351Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M42 251Q56 229 58 207L180 193C176 226 179 251 158 271L159 263Q143 281 111 272Q124 272 130 267C106 267 97 252 74 251L81 258Q60 248 42 251Z"
      />
      <path
        className="fill-paper"
        d="M46 183C47 133 63 113 92 103C124 88 159 88 181 108Q205 131 199 173C201 202 189 210 179 231Q171 263 137 261Q109 260 91 239Q65 236 52 224Z"
      />
      <path
        className="fill-coat-cream"
        d="M83 106C52 104 22 134 16 160L13 155C3 185 19 213 30 225L29 219Q42 247 56 236C73 226 56 179 63 153M160 99C192 92 216 122 217 148Q225 170 209 200L210 192Q202 202 195 181Q192 161 182 142"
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
      <Eye x={91} y={147} r={8.8} angle={-10} />
      <Eye x={164} y={136} r={8} angle={3} />
      <path
        className="fill-ink"
        d="M96 213Q109 224 128 213Q145 205 151 204C170 206 178 206 185 193Q181 216 171 232Q164 249 149 250Q125 254 109 233Z"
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
        d="M207 352C199 327 196 292 211 270L203 274C212 249 228 242 230 211L310 201C311 233 339 243 343 266L336 261C353 286 350 322 344 352Q268 376 207 352Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M215 263Q231 241 229 216L313 196Q307 229 330 253Q314 248 308 237C307 256 289 272 267 275L274 268C254 269 238 250 235 241Q226 257 215 263Z"
      />
      <path
        className="fill-coat-cream"
        d="M231 139C210 131 187 169 191 202Q192 217 201 231L202 225Q212 249 225 240Q238 231 236 210ZM295 134Q322 125 341 156Q358 184 337 222L337 215Q324 239 314 223Q309 212 312 195Z"
      />
      <path
        className="fill-paper"
        d="M217 172C215 135 241 118 268 118C298 115 320 137 320 165Q317 196 308 216Q298 254 276 255Q248 257 234 230C225 214 219 193 217 172Z"
      />
      <path
        className="stroke-coat-wheat"
        strokeWidth="3.1"
        d="M205 176Q196 189 203 206M209 198v7M330 164q9 7 6 22M330 184l-2 7"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M228 166Q232 147 248 150Q258 152 255 166Q244 178 228 166ZM281 158Q286 142 300 145Q309 149 310 160Q298 168 281 158Z"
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
        d="M257 193C257 176 289 174 294 188Q297 200 277 207C265 205 256 199 257 193Z"
        strokeWidth="3.7"
      />
      <path d="M262 193Q266 188 269 196M290 192Q286 187 283 195M277 202v3" strokeWidth="4.5" />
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
        d="M273 324C272 269 282 223 299 197L291 201Q308 181 306 132L397 114Q405 156 417 174L415 166C442 190 443 207 454 231L444 224C461 257 451 314 441 346Q363 377 274 341Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M302 131L407 124Q401 162 380 175L384 176Q376 183 354 183L358 179Q326 181 302 151Z"
      />
      <path
        d="M299 107C298 72 319 56 354 57C391 54 418 73 414 105Q414 143 396 158Q379 178 356 175Q325 175 313 151C303 139 300 124 299 107Z"
        className="fill-paper"
      />
      <path
        d="M324 64C299 58 280 80 275 109L278 107C278 124 286 145 298 151Q313 153 309 124Q304 102 313 88M390 63Q413 60 426 83C439 103 431 133 417 145Q408 151 407 139Q412 101 401 86"
        className="fill-coat-cream"
      />
      <path d="M317 85q4-6 13-6M387 76q10-2 14 7" className="stroke-coat-silver" strokeWidth="3" />
      <Eye x={325} y={91} r={5.8} angle={-8} />
      <Eye x={395} y={89} r={5.8} angle={7} />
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
        <Nose x={361} y={104} scale={1.64} />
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
        d="M398 354Q388 310 412 272L401 279C405 259 429 241 433 225L426 229C438 205 438 185 440 150L548 157C546 202 571 226 585 248L577 244C601 272 608 316 606 352Q502 387 398 354Z"
      />
      <path
        className="fill-coat-wheat"
        stroke="none"
        d="M428 258C443 239 448 215 448 186L553 183Q547 216 566 250Q543 242 537 226C535 245 511 258 489 259L497 253Q470 254 454 231Q446 249 428 258Z"
      />
      <path
        className="fill-coat-cream"
        d="M434 139Q438 95 473 82Q492 72 518 82Q552 94 561 123Q566 150 545 184Q536 212 517 220Q497 245 471 229Q463 220 459 211C444 190 429 180 434 139Z"
      />
      <path
        className="fill-coat-wheat"
        d="M481 81C449 70 407 111 408 152L411 149Q409 189 433 192Q450 192 453 152Q454 117 465 106M545 104Q565 94 582 120Q598 142 594 175L598 168Q596 204 577 218L577 211Q569 234 555 228Q536 223 543 204Q566 158 558 132"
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
      <Eye x={535} y={139} r={7.35} angle={10} />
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
        d="M533 345C525 292 528 250 555 215L544 222Q559 199 571 161L583 108L700 76Q725 120 718 172Q722 207 741 236L732 230Q754 273 732 346Q646 381 533 345Z"
      />
      <path
        className="fill-coat-cream"
        stroke="none"
        d="M609 100L697 77L705 139Q698 169 670 177L675 171Q651 181 624 163Q621 169 620 175L595 150Z"
      />
      <path
        className="fill-coat-chestnut"
        d="M560 190Q642 218 720 181L726 194C680 226 601 229 554 204Z"
        strokeWidth="3.7"
      />
      <path d="M640 217Q634 222 637 230" strokeWidth="4" />
      <path
        className="fill-rosewood"
        d="M628 239Q626 231 636 228Q647 227 648 239Q649 251 638 251Q626 250 628 239Z"
        strokeWidth="3.6"
      />
      <path
        className="fill-paper"
        d="M583 93C584 55 610 38 642 39Q677 28 701 48C723 65 719 94 710 118Q712 149 684 160Q655 175 628 153Q598 141 589 120Z"
      />
      <path
        className="fill-coat-cream"
        d="M617 44C586 45 558 72 558 112Q563 153 583 166L581 158Q592 175 605 172Q619 167 610 143Q594 111 604 76M689 41Q721 40 732 76Q741 99 723 120Q712 133 708 117Q723 78 701 62"
      />
      <path
        d="M581 90q1-12 11-22M582 117q-6-10-4-18M719 65l5 13M614 182l-5 9M662 175q-2 12-10 19"
        className="stroke-coat-silver"
        strokeWidth="3.3"
      />
      <Eye x={625} y={81} r={8.45} angle={-13} />
      <Eye x={685} y={66} r={7.6} angle={2} />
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
        <Nose x={671} y={92} scale={1.64} />
      </g>
    </g>
  )
}

function CopperRetriever() {
  return (
    <g>
      <path
        className="fill-coat-wheat"
        d="M704 163C708 119 734 95 770 92C804 89 832 109 835 144L832 205C832 235 858 248 865 269L854 263Q884 301 875 356Q773 387 691 356C684 303 694 277 715 255L707 259Q727 229 725 202Z"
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
        d="M724 120C701 126 685 152 688 184Q690 204 705 217L703 209Q720 241 733 220Q737 211 730 193Q719 156 729 143M814 116Q839 112 856 152L851 148Q865 167 855 194Q851 215 838 222Q819 222 820 201Q826 169 816 139"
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
        <Nose x={778} y={151} scale={1.57} />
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
        d="M804 351C791 293 799 245 827 209L817 216Q846 184 846 134L849 80L952 85L965 155C965 189 989 195 995 220L987 215C1003 243 1004 306 994 356Q892 387 804 351Z"
      />
      <path
        className="fill-coat-ginger"
        stroke="none"
        d="M838 91L938 47Q987 78 956 141Q947 169 958 202L945 192Q928 208 902 214L908 207Q877 207 866 184L856 193L843 166Z"
      />
      <path
        className="fill-coat-wheat"
        d="M861 51C888 17 915 18 945 35Q981 49 972 102L965 139Q951 175 916 176C879 176 848 149 845 118Z"
      />
      <path
        d="M874 39Q847 44 831 68Q816 92 822 127L825 121Q827 147 844 164Q861 165 857 132C849 99 855 79 867 60M953 41C980 48 999 81 995 114Q992 142 974 153L976 147Q962 178 949 176Q934 171 949 144C965 122 977 100 967 75"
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
      <path d="M875 66Q885 56 894 62M951 73Q959 71 964 81" strokeWidth="6" />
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
        <Nose x={921} y={85} scale={1.59} />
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
