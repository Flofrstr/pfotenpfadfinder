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
      {/* Keep the tilt and asymmetric merle markings in the coordinates of the portrait. */}
      <g transform="translate(30 -53) scale(.295)" strokeWidth="11">
        {/* Ruff and shoulders */}
        <path
          className="fill-paper"
          d="M296 371Q253 418 200 401Q185 399 197 414L212 429C186 456 169 516 183 571L196 549Q176 632 214 677L215 661Q231 718 206 742Q234 737 258 718Q258 744 249 762Q292 760 329 737Q324 758 307 778Q389 773 449 723L441 742Q521 706 550 649Q605 602 594 511Q591 409 550 394Z"
        />
        <g stroke="none">
          <path
            className="fill-coat-shade"
            d="M219 411Q241 430 280 426Q312 532 325 572Q348 623 431 609L411 622Q492 590 513 526Q517 578 474 616Q552 569 557 477L579 465C587 564 531 644 458 684L484 652Q403 712 315 730Q388 707 444 648L413 664Q442 634 440 605Q362 647 313 572Q308 512 253 471L270 496Q241 465 208 456L228 454L207 440Q225 438 239 440Z"
          />
          <path
            className="fill-coat-cream"
            d="M308 397Q265 419 212 413Q232 432 271 437L250 439Q291 450 311 486Q312 530 337 556ZM501 491Q530 502 525 532L507 583Q562 550 557 476Q547 444 509 449Z"
          />
          <path
            className="fill-coat-shade"
            d="M204 632Q213 609 214 571L220 608Q234 592 235 568Q238 629 220 654L219 631Q213 639 204 642ZM238 710Q259 688 274 649L265 685L304 665Q278 696 238 710Z"
          />
        </g>
        <path
          className="stroke-coat-silver"
          strokeWidth="6"
          d="M204 501q2-14 11-27M352 732q24-9 50-30"
        />
        {/* Long dark feathering on the right shoulder */}
        <path
          className="fill-scout-coat"
          d="M550 379Q631 375 597 480L605 464Q597 498 587 513C621 591 543 659 507 675C561 620 539 591 552 554L537 569Q545 520 509 482Z"
        />
        <path
          className="fill-taupe"
          stroke="none"
          d="M583 418C607 432 585 472 570 484L578 466Q553 509 568 544L571 514C598 571 553 633 547 636Q571 595 563 570L561 602Q534 562 554 511L544 522L547 444Z"
        />
        {/* Soft, swept-back ears */}
        <path
          className="fill-scout-coat"
          d="M403 232Q369 221 333 248L306 245L315 254C242 270 255 356 200 397Q235 416 283 398L296 376L340 309Z"
        />
        <path
          className="fill-taupe"
          stroke="none"
          d="M345 249Q297 263 267 309L287 294C267 320 258 365 233 385Q255 379 278 341L267 370C290 354 287 313 328 289L312 293Z"
        />
        <path
          className="fill-muzzle-ink"
          stroke="none"
          d="M256 392Q287 371 296 320L296 340L320 314L308 367Q290 400 256 392Z"
        />
        <path
          className="fill-sand"
          d="M538 254Q574 305 637 284Q632 299 619 303Q640 313 646 350L636 335Q652 385 610 423L613 407Q590 434 572 434Z"
        />
        <path
          className="fill-taupe"
          stroke="none"
          d="M574 295Q596 300 616 321L596 314Q628 339 620 382L612 362Q617 390 592 411L586 367L580 383Z"
        />
        <path
          className="fill-coat-cream"
          stroke="none"
          d="M574 290Q600 305 624 305L596 304Q613 314 624 339L606 322L610 343L581 319Z"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M289 438Q273 413 301 333C326 255 391 205 469 233C540 237 578 272 591 345C598 407 567 464 532 493Q521 509 464 526L327 505Z"
        />
        <path d="M283 394Q292 354 308 312M312 309C347 247 412 201 472 234Q537 237 577 289M583 328Q607 401 557 465" />
        <g stroke="none">
          <path
            className="fill-coat-cream"
            d="M310 324Q358 248 420 233L401 263L414 259Q394 313 357 329L335 380L318 425Q269 416 297 363L292 387Q308 369 323 340ZM482 241Q550 250 574 310L558 296Q617 388 526 479L528 467L475 486L502 380Q504 335 480 314L475 306L482 275L470 283Z"
          />
          <path
            className="fill-coat-shade"
            d="M324 304L373 263L390 267L404 287Q402 312 369 328L345 347L349 333L317 349L321 341L303 351ZM482 282Q496 248 536 278L563 298L547 292Q586 318 577 378L560 393L567 410L555 416L538 395Q492 370 488 335L512 328L495 293L492 302Z"
          />
          <path
            className="fill-sand"
            d="M377 258Q402 234 412 244Q408 267 394 273ZM492 291Q509 251 534 279Q562 307 531 303L517 310Q506 312 492 291Z"
          />
          <path
            className="fill-coat-silver"
            d="M325 292Q354 256 375 258L378 279L395 296Q391 323 369 325Q367 342 342 343L347 333L325 333L316 345L317 326L305 333ZM531 270Q563 288 568 306L555 301Q551 313 576 342L562 364L575 383L566 382L558 401L532 387L534 377Q509 373 503 347L521 326L540 305L532 290Z"
          />
          <path
            className="fill-scout-coat"
            d="M290 357C301 276 350 255 380 259L364 265Q387 266 396 289L392 302Q364 308 350 332L355 317Q334 323 340 306Q322 319 319 299Q302 332 290 357ZM494 305Q508 325 523 320Q544 305 564 324L553 321Q572 337 571 362L562 354L565 367L543 355Q559 363 548 379Q537 382 529 361L527 368L513 357L508 338Z"
          />
          <path
            className="fill-taupe"
            d="M322 297Q305 299 317 289L343 270L338 285ZM327 314L337 305Q345 321 327 326ZM342 334Q355 323 362 328Q358 337 343 343ZM317 338L327 328Q335 343 317 338ZM553 386Q571 391 562 405Q552 404 553 386ZM540 409Q544 401 557 418Q547 424 540 409ZM493 290Q510 298 508 314Q497 309 493 290Z"
          />
          <path
            className="fill-paper"
            d="M325 296Q354 257 386 254L374 248Q346 256 325 296ZM480 246Q501 249 518 258L505 257L522 268L489 258L477 286L472 265Z"
          />
        </g>
        <path className="stroke-coat-silver" strokeWidth="5" d="M461 300l6 7m93-16 5 6" />

        {/* Dark upper lids framing the pale irises */}
        <path
          d="M358 268Q374 259 390 274M518 310Q536 298 552 315"
          className="stroke-coat-silver"
          strokeWidth="5"
        />
        <g stroke="none">
          <path
            className="fill-muzzle-ink"
            d="M343 293Q351 290 354 281C366 263 390 272 395 300Q390 304 384 302Q356 310 349 296Z"
          />
          <path
            className="fill-muzzle-ink"
            d="M503 334Q518 306 538 321Q546 328 548 341Q549 347 556 350L546 351Q526 359 509 339Z"
          />
          <path className="fill-ice-blue" d="M355 294C356 270 386 272 389 297Q368 307 356 294Z" />
          <path className="fill-ice-blue" d="M509 334C525 310 547 321 544 347Q524 354 509 334Z" />
          <path
            className="fill-denim"
            opacity=".6"
            d="M355 294C356 270 386 272 389 297Q374 276 356 294ZM509 334C525 310 547 321 544 347Q533 324 509 334Z"
          />
          <ellipse cx="373" cy="292.5" rx="4.8" ry="5.6" className="fill-muzzle-ink" />
          <ellipse cx="528" cy="336.5" rx="4.8" ry="5.6" className="fill-muzzle-ink" />
          <circle cx="368" cy="285" r="2.85" className="fill-paper" />
          <circle cx="524" cy="331" r="2.85" className="fill-paper" />
        </g>
        {/* The lower lip peeks out around the curled edge of the tongue. */}
        <path
          className="fill-rosewood"
          d="M311 420C325 451 356 424 385 440L518 472C509 507 473 509 457 541C441 562 440 593 396 595Q321 594 328 530C328 493 300 456 311 420Z"
          strokeWidth="8"
        />
        <path
          className="fill-muzzle-ink"
          stroke="none"
          d="M312 424L516 472Q502 494 462 517Q429 542 420 559Q382 575 341 537Q332 488 321 475Z"
        />
        <path
          className="fill-paper"
          stroke="none"
          d="M455 477L470 476Q466 497 455 506ZM342 508Q382 546 438 534Q422 564 413 564Q406 569 397 567Q386 570 377 563Q361 560 357 550Q346 547 342 508Z"
        />
        <path
          d="M360 551l5-8m9 19 3-8m11 13 1-8m13 8 1-8m12 4 2-9"
          strokeWidth="3"
          className="stroke-nose-pink"
        />
        <path
          className="fill-aussie-tongue"
          strokeWidth="4"
          d="M342 437Q395 417 455 452C464 504 450 508 453 533Q450 550 441 547C444 526 430 535 423 544Q383 585 349 527Q341 499 326 513Q312 503 348 440Z"
        />
        <path
          className="fill-rosewood"
          stroke="none"
          d="M329 489Q359 466 397 486Q429 488 453 511L455 454L350 430Z"
        />
        <path d="M402 472Q393 492 396 514" className="stroke-rosewood" strokeWidth="5" />
        <path d="M352 526Q386 578 424 542" className="stroke-petal" strokeWidth="6" />
        {/* Broad white cheeks and liver nose with two pink patches */}
        <path
          className="fill-paper"
          stroke="none"
          d="M311 420C311 371 361 302 421 301C495 299 523 423 519 473C458 502 442 470 411 457C376 441 341 477 311 420Z"
        />
        <path
          className="fill-coat-shade"
          stroke="none"
          d="M329 385Q317 431 365 445L353 433Q372 448 393 436L411 416L452 422Q437 462 471 470L459 471Q490 483 514 468Q475 495 413 454Q334 462 319 428ZM382 332Q422 284 484 352Q431 312 382 332Z"
        />
        <path d="M311 420C341 477 376 441 411 457C442 470 458 502 519 473" strokeWidth="6" />
        <path d="M420 428Q420 442 411 456" strokeWidth="7" />
        <path
          d="M338 417l.7 1m11 7 1 1m133 27 1 1m11-10 1 1"
          className="stroke-coat-silver"
          strokeWidth="5"
        />
        <path
          className="fill-scout-coat"
          d="M376 367C384 332 417 326 451 341C478 352 500 377 489 404Q477 436 424 438Q364 417 376 367Z"
          strokeWidth="8"
        />
        <g stroke="none">
          <path
            className="fill-ink"
            d="M379 382Q393 399 416 382Q418 410 445 401Q473 421 488 398C484 415 463 434 423 436Q382 420 379 382Z"
          />
          <path
            className="fill-muzzle-ink"
            d="M380 374C389 350 420 352 422 370C425 388 394 398 380 374ZM452 411C433 402 450 366 481 387L484 400Q470 411 452 411Z"
          />
          <path
            className="fill-petal"
            d="M378 366C379 356 390 351 398 351Q406 357 396 361Q387 364 394 369C396 378 374 379 378 366ZM468 385Q474 392 480 384C491 378 494 400 483 403Q475 404 474 396Q461 394 468 385Z"
          />
          <path
            className="fill-nose-pink"
            d="M398 354Q409 354 404 360Q394 364 397 369Q390 366 394 361ZM464 386Q467 395 477 397L477 402Q463 401 464 386Z"
          />
        </g>
        <path
          d="M406 348Q430 340 464 365"
          className="stroke-coat-smoke"
          strokeWidth="9"
          opacity=".72"
        />
        <path d="M391 354l10-4" className="stroke-paper" strokeWidth="6" />
        <path d="M438 417h.2m11-5h.2" className="stroke-nose-pink" strokeWidth="5" />
        <path d="M434 397Q430 422 420 434" className="stroke-muzzle-ink" strokeWidth="5" />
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
