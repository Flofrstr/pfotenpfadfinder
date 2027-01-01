import { PageSection } from '@/components/page-section'
import { TrailBadge } from '@/components/trail-badge'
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
      alt: 'Wilma sitzt mit pinker Leine im hohen Gras und schaut nach oben.',
    },
    {
      name: 'Pino',
      quote: 'Klappt alles super! Pino und ich sind super zufrieden - sehr zu empfehlen! ❤️',
      designation: 'Alexandra',
      src: pino,
      alt: 'Pino sitzt vor einem roten Holzzaun und schaut mit offenem Maul nach oben.',
    },
    {
      name: 'Filou',
      quote:
        'Liebevolle Betreuung. Vom ersten Moment haben wir gemerkt, dass die Hundis bei Michelle in guten Händen sind. Die Betreuung war herzlich, zuverlässig und professionell - man merkt sofort, dass hier echte Tierliebe dahintersteckt. Es ist ein gutes Gefühl, seine Vierbeiner in vertrauensvolle Hände zu geben. Absolut empfehlenswert!',
      designation: 'Franziska & Riccardo',
      src: filou,
      alt: 'Filou blickt auf einem Waldweg mit aufgestellten Ohren nach oben.',
    },
    {
      name: 'Bea u. Günni',
      quote:
        "Wir sind total glücklich, unsere Hunde nun vertrauensvoll in Michelle's Hände geben zu können, wenn hier mal zeittechnisch Not am Mann ist. Unsere Hunde fühlen sich sichtlich wohl, Michelle ist zuverlässig; es klappt super! 5 von 5 Sternen 😄",
      designation: 'Sandra',
      src: beaUndGuenni,
      alt: 'Bea und Günni sitzen nebeneinander am Rand eines Waldwegs.',
    },
    {
      name: 'Orca',
      quote:
        'Michelle ist eine hochmotivierte Dogsitterin, die aber vielmehr mit ihrer ausgeglichenen, freundlichen und warmherzigen Art überzeugt. Neben der Betreuung war das Vertrauensverhältnis ein wichtiger Punkt für uns, der uns nach dem ersten Treffen für Michelle entscheiden ließ. Wir hoffen auf viele schöne Stunden für unseren Hund Orca und Michelle!',
      designation: 'Tina',
      src: orca,
      alt: 'Orca sitzt zwischen hohen Gräsern und schaut in die Kamera.',
    },
    {
      name: 'Fiebi',
      quote:
        'Fiebi ist wirklich nicht leicht zu knacken, aber dich hat sie sofort ins Herz geschlossen. Man merkt sofort, wie liebevoll und kompetent du mit ihr umgehst – du machst einen ganz wunderbaren Job! Ich werde dich auf jeden Fall weiterempfehlen. ❤️',
      designation: 'Coco',
      src: fiebi,
      alt: 'Fiebi schläft zusammengerollt auf einer hellen Decke in der Sonne.',
    },
    {
      name: 'Frieda',
      quote:
        'Ganz herzlichen Dank für die liebevolle Betreuung von Frieda! ❤️ Die Friedi in so guten Händen zu wissen ist so schön, da konnte ich das Wochenende noch viel besser genießen!',
      designation: 'Angelika',
      src: frieda,
      alt: 'Frieda steht mit heraushängender Zunge auf einem sonnigen Weg.',
    },
  ]

  return (
    <PageSection
      id="stimmen"
      paws="left"
      headingId="testimonials-title"
      tone="sage"
      title={
        <>
          Das sagen meine <span>Kunden</span>
        </>
      }
    >
      <AnimatedTestimonials
        testimonials={testimonials}
        badge={<TrailBadge type="heart" className="-top-5 -right-4 w-[26%] max-w-24 rotate-12" />}
      />
      <GoogleReviews />
    </PageSection>
  )
}
