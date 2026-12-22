import { RetrieverGroup } from '@/components/retriever-group'
import { AnimatedTestimonials } from '@/components/ui/animated-testimonials'
import { GoogleReviews } from '@/components/google-reviews'

import wilma from '@/public/Wilma.jpeg'
import pino from '@/public/Pino.jpeg'
import filou from '@/public/Filou.jpeg'
import beaUndGuenni from '@/public/Bea_u._Günni.jpeg'
import orca from '@/public/Orca.jpeg'
import fiebi from '@/public/Fiebi.jpeg'
import frieda from '@/public/Frieda.jpeg'

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Wilma',
      quote:
        'Liebe Michelle, vielen Dank für deine tolle Betreuung über das letzte Wochenende! Besser kann es gar nicht laufen – vom lockeren und gleichzeitig professionellen Kennenlernen über die Checkliste vorab bis hin zum Wochenende selbst: Es war alles maximal toll! Kleine Updates zwischendurch per WhatsApp, dazu eine total flexible Bringzeit und obendrauf noch eine spontane Verlängerung um eine Nacht. Du hast alles möglich gemacht und mir meine freie Hunde-Zeit maximal sorglos gestaltet. Vielen Dank für deine tolle Art, deine super Betreuung und einfach für den entspannten und fröhlichen Umgang miteinander 🥰 Ich selbst war sehr beruhigt und hatte vollkommenes Vertrauen, dir meine Wilma zu überlassen. Alles war rundum perfekt. Wilma und ich vergeben 5/5 Knochen: 🦴🦴🦴🦴🦴 Liebe Grüße 😇',
      designation: 'Fabian',
      src: wilma,
      alt: 'Heller Retriever sitzt im grünen Gras mit pinker Leine',
    },
    {
      name: 'Pino',
      quote: 'Klappt alles super! Pino und ich sind super zufrieden - sehr zu empfehlen! ❤️',
      designation: 'Alexandra',
      src: pino,
      alt: 'Gelber Labrador mit geöffnetem Maul schaut nach oben',
    },
    {
      name: 'Filou',
      quote:
        'Liebevolle Betreuung. Vom ersten Moment haben wir gemerkt, dass die Hundis bei Michelle in guten Händen sind. Die Betreuung war herzlich, zuverlässig und professionell - man merkt sofort, dass hier echte Tierliebe dahintersteckt. Es ist ein gutes Gefühl, seine Vierbeiner in vertrauensvolle Hände zu geben. Absolut empfehlenswert!',
      designation: 'Franziska & Riccardo',
      src: filou,
      alt: 'Schwarz-weißer Hund mit Stehohren blickt auf Waldweg nach oben',
    },
    {
      name: 'Bea u. Günni',
      quote:
        "Wir sind total glücklich, unsere Hunde nun vertrauensvoll in Michelle's Hände geben zu können, wenn hier mal zeittechnisch Not am Mann ist. Unsere Hunde fühlen sich sichtlich wohl, Michelle ist zuverlässig; es klappt super! 5 von 5 Sternen 😄",
      designation: 'Sandra',
      src: beaUndGuenni,
      alt: 'Zwei Hunde auf Waldweg - schwarzer Hund vorne, brauner Hund dahinter',
    },
    {
      name: 'Orca',
      quote:
        'Michelle ist eine hochmotivierte Dogsitterin, die aber vielmehr mit ihrer ausgeglichenen, freundlichen und warmherzigen Art überzeugt. Neben der Betreuung war das Vertrauensverhältnis ein wichtiger Punkt für uns, der uns nach dem ersten Treffen für Michelle entscheiden ließ. Wir hoffen auf viele schöne Stunden für unseren Hund Orca und Michelle!',
      designation: 'Tina',
      src: orca,
      alt: 'Braun-beiger Hund mit weißer Brust sitzt zwischen grünen Pflanzen',
    },
    {
      name: 'Fiebi',
      quote:
        'Fiebi ist wirklich nicht leicht zu knacken, aber dich hat sie sofort ins Herz geschlossen. Man merkt sofort, wie liebevoll und kompetent du mit ihr umgehst – du machst einen ganz wunderbaren Job! Ich werde dich auf jeden Fall weiterempfehlen. ❤️',
      designation: 'Coco',
      src: fiebi,
      alt: 'Kleiner schwarz-weißer Hund liegt auf heller Decke mit Plüschtier',
    },
    {
      name: 'Frieda',
      quote:
        'Ganz herzlichen Dank für die liebevolle Betreuung von Frieda! ❤️ Die Friedi in so guten Händen zu wissen ist so schön, da konnte ich das Wochenende noch viel besser genießen!',
      designation: 'Angelika',
      src: frieda,
      alt: 'Frieda, ein liebevoll betreuter Hund',
    },
  ]

  return (
    <section id="stimmen" aria-labelledby="testimonials-title" className="overflow-clip bg-grass">
      <RetrieverGroup />
      <div className="container pt-7 pb-16 md:pt-10 md:pb-20">
        <h2 id="testimonials-title" className="section-title text-center">
          Das sagen meine <span className="pen-mark">Kunden</span>
        </h2>
        <p className="copy mt-5 mb-12 text-center">
          Erfahre, was Hundebesitzer über meinen Service denken
        </p>
        <AnimatedTestimonials testimonials={testimonials} />
        <GoogleReviews />
      </div>
      <svg
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="-mb-px h-10 w-full fill-background md:h-16"
      >
        <path d="M0 36Q280-20 603 29C880 69 1190 5 1440 38V74H0Z" />
      </svg>
    </section>
  )
}
