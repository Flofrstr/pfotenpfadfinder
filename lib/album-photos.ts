import type { StaticImageData } from 'next/image'
import abendlicht from '@/public/pfoten/abendlicht.webp'
import buntedecke from '@/public/pfoten/buntedecke.webp'
import holzzaun from '@/public/pfoten/holzzaun.webp'
import nasenpolster from '@/public/pfoten/nasenpolster.webp'
import planschbecken from '@/public/pfoten/planschbecken.webp'
import sofapause from '@/public/pfoten/sofapause.webp'
import sonnenfleck from '@/public/pfoten/sonnenfleck.webp'
import terrassenpaar from '@/public/pfoten/terrassenpaar.webp'
import waldbach from '@/public/pfoten/waldbach.webp'
import ausruhen from '@/public/pfoten/ausruhen.webp'
import bauchkraulen from '@/public/pfoten/bauchkraulen.webp'
import baumstamm from '@/public/pfoten/baumstamm.webp'
import beisammen from '@/public/pfoten/beisammen.webp'
import bett from '@/public/pfoten/bett.webp'
import blueten from '@/public/pfoten/blueten.webp'
import dackel from '@/public/pfoten/dackel.webp'
import dackelpaar from '@/public/pfoten/dackelpaar.webp'
import doesen from '@/public/pfoten/doesen.webp'
import eingerollt from '@/public/pfoten/eingerollt.webp'
import entdecker from '@/public/pfoten/entdecker.webp'
import fellnase from '@/public/pfoten/fellnase.webp'
import freunde from '@/public/pfoten/freunde.webp'
import garten from '@/public/pfoten/garten.webp'
import gassirunde from '@/public/pfoten/gassirunde.webp'
import gemeinsam from '@/public/pfoten/gemeinsam.webp'
import grossUndKlein from '@/public/pfoten/gross-und-klein.webp'
import halstuch from '@/public/pfoten/halstuch.webp'
import kinn from '@/public/pfoten/kinn.webp'
import kissen from '@/public/pfoten/kissen.webp'
import koerbchen from '@/public/pfoten/koerbchen.webp'
import kraulen from '@/public/pfoten/kraulen.webp'
import kuschelzeit from '@/public/pfoten/kuschelzeit.webp'
import leckmatte from '@/public/pfoten/leckmatte.webp'
import lichtspiele from '@/public/pfoten/lichtspiele.webp'
import lieblingsplatz from '@/public/pfoten/lieblingsplatz.webp'
import lockenkopf from '@/public/pfoten/lockenkopf.webp'
import maulkorb from '@/public/pfoten/maulkorb.webp'
import mittagsruhe from '@/public/pfoten/mittagsruhe.webp'
import neugier from '@/public/pfoten/neugier.webp'
import park from '@/public/pfoten/park.webp'
import pause from '@/public/pfoten/pause.webp'
import pfote from '@/public/pfoten/pfote.webp'
import regen from '@/public/pfoten/regen.webp'
import rudel from '@/public/pfoten/rudel.webp'
import runde from '@/public/pfoten/runde.webp'
import schlaf from '@/public/pfoten/schlaf.webp'
import schlappohren from '@/public/pfoten/schlappohren.webp'
import schnee from '@/public/pfoten/schnee.webp'
import sofa from '@/public/pfoten/sofa.webp'
import sofalehne from '@/public/pfoten/sofalehne.webp'
import sommer from '@/public/pfoten/sommer.webp'
import sonne from '@/public/pfoten/sonne.webp'
import sonnenbad from '@/public/pfoten/sonnenbad.webp'
import sonnenweg from '@/public/pfoten/sonnenweg.webp'
import spaziergang from '@/public/pfoten/spaziergang.webp'
import streicheln from '@/public/pfoten/streicheln.webp'
import tag from '@/public/pfoten/tag.webp'
import trio from '@/public/pfoten/trio.webp'
import urlaub from '@/public/pfoten/urlaub.webp'
import wald from '@/public/pfoten/wald.webp'
import waldbank from '@/public/pfoten/waldbank.webp'
import waldtrio from '@/public/pfoten/waldtrio.webp'
import wasserratte from '@/public/pfoten/wasserratte.webp'
import wiese from '@/public/pfoten/wiese.webp'
import wohnzimmer from '@/public/pfoten/wohnzimmer.webp'
import zuhause from '@/public/pfoten/zuhause.webp'

export interface AlbumPhoto {
  image: StaticImageData
  alt: string
  position?: string
}

export const moments: AlbumPhoto[] = [
  {
    image: abendlicht,
    alt: 'Drei Hunde genießen das Abendlicht im Garten.',
    position: 'object-[50%_44%]',
  },
  {
    image: terrassenpaar,
    alt: 'Ein weißer und ein hellbrauner Hund sitzen auf der Terrasse.',
    position: 'object-[50%_36%]',
  },
  {
    image: waldbach,
    alt: 'Ein dunkler Hund mit bernsteinfarbenen Augen steht am Waldbach.',
    position: 'object-[50%_37%]',
  },
  { image: wald, alt: 'Ein heller Retriever auf dem Waldweg.' },
  {
    image: kissen,
    alt: 'Ein kleiner braun-weißer Hund streckt im Körbchen alle vier Pfoten in die Luft.',
  },
  {
    image: lockenkopf,
    alt: 'Ein kleiner weißer Lockenkopf und ein großer schwarzer Hund mit rotem Halsband schauen nach oben.',
    position: 'object-[50%_32%]',
  },
  {
    image: planschbecken,
    alt: 'Ein brauner Hund kühlt sich im blauen Planschbecken ab.',
    position: 'object-[50%_40%]',
  },
  {
    image: entdecker,
    alt: 'Ein kleiner Hund mit Stehohren und ein großer weißer Hund beim Spaziergang.',
  },

  {
    image: freunde,
    alt: 'Zwei angeleinte Hunde sitzen Seite an Seite im Wald.',
    position: 'object-[50%_62%]',
  },
  {
    image: sonnenfleck,
    alt: 'Ein kleiner Hund schläft zusammengerollt in einem Sonnenfleck.',
    position: 'object-[50%_29%]',
  },
  { image: tag, alt: 'Ein Hund zwischen rosa Blüten.', position: 'object-[50%_40%]' },
  { image: runde, alt: 'Zwei Hunde mit flauschigen Ohren sitzen auf dem Weg.' },
  {
    image: bett,
    alt: 'Ein heller Hund schaut unter der Bettdecke hervor.',
    position: 'object-[50%_40%]',
  },
  {
    image: blueten,
    alt: 'Drei Hunde sitzen vor blühenden Hortensien.',
    position: 'object-[50%_37%]',
  },
  { image: regen, alt: 'Ein kleiner Hund im gelben Regenmantel.', position: 'object-[50%_41%]' },
  {
    image: sofalehne,
    alt: 'Ein Retriever legt beide Vorderpfoten über die Sofalehne.',
    position: 'object-[50%_53%]',
  },

  { image: holzzaun, alt: 'Zwei Hunde schauen am Holzzaun in die Kamera.' },
  {
    image: bauchkraulen,
    alt: 'Zwei Hunde liegen auf dem Rücken im Gras, der weiße wird am Bauch gekrault.',
  },
  {
    image: trio,
    alt: 'Drei Hunde schauen auf dem gepflasterten Weg in die Kamera.',
    position: 'object-[50%_56%]',
  },
  { image: pfote, alt: 'Ein Hund liegt auf dem Rücken im Gras.', position: 'object-[50%_48%]' },
  {
    image: zuhause,
    alt: 'Ein heller Hund legt Kopf und Pfote auf einen Schoß.',
    position: 'object-[50%_53%]',
  },
  {
    image: dackelpaar,
    alt: 'Zwei Dackel schauen auf der sonnigen Terrasse nach oben.',
    position: 'object-[50%_44%]',
  },
  {
    image: ausruhen,
    alt: 'Ein schwarzer Hund liegt lang ausgestreckt auf dem Boden.',
    position: 'object-[50%_47%]',
  },
  {
    image: baumstamm,
    alt: 'Ein weiß-brauner Hund stützt die Vorderpfoten auf einen Baumstamm im Wald.',
    position: 'object-[50%_70%]',
  },

  {
    image: park,
    alt: 'Zwei Hunde sitzen auf einem breiten Baumstumpf im Park.',
    position: 'object-[50%_30%]',
  },
  {
    image: sofapause,
    alt: 'Ein dreifarbiger Hund döst auf einer Decke neben dem Sofa.',
    position: 'object-[50%_49%]',
  },
  {
    image: dackel,
    alt: 'Ein kleiner Hund mit braunem Bart auf der Wiese.',
    position: 'object-[50%_62%]',
  },
  {
    image: beisammen,
    alt: 'Ein Retriever lehnt sich an ein Bein, daneben liegt ein schwarzer Hund auf der Terrasse.',
    position: 'object-[50%_30%]',
  },
  {
    image: leckmatte,
    alt: 'Ein schwarzer Hund frisst von einer Leckmatte mit einem Herz aus Leckerlis.',
    position: 'object-[50%_53%]',
  },
  { image: urlaub, alt: 'Ein Hund lehnt sich an ein Bein, dahinter liegt ein Hund auf dem Sofa.' },
  {
    image: kraulen,
    alt: 'Ein kleiner schwarzer Hund wird am Bauch gekrault.',
    position: 'object-[50%_9%]',
  },
  { image: sommer, alt: 'Ein brauner Hund liegt mit ausgestreckten Pfoten im Gras.' },

  {
    image: rudel,
    alt: 'Drei Hunde schauen auf der Wiese nach oben.',
    position: 'object-[50%_32%]',
  },
  {
    image: doesen,
    alt: 'Ein schwarz-brauner Hund döst mit geschlossenen Augen auf dem Sofa.',
    position: 'object-[50%_30%]',
  },
  { image: lieblingsplatz, alt: 'Ein heller Retriever sitzt aufrecht im grünen Sessel.' },
  {
    image: gassirunde,
    alt: 'Vier Hunde an bunten Leinen beim gemeinsamen Spaziergang.',
    position: 'object-[50%_42%]',
  },
  {
    image: fellnase,
    alt: 'Ein wuscheliger Hund schaut vom Schoß auf.',
    position: 'object-[50%_40%]',
  },
  {
    image: lichtspiele,
    alt: 'Vier angeleinte Hunde im Wechsel von Licht und Schatten auf einem Waldweg.',
  },
  {
    image: buntedecke,
    alt: 'Ein schwarzer Hund schläft auf einer bunten Decke.',
    position: 'object-[50%_68%]',
  },
  {
    image: schlappohren,
    alt: 'Ein brauner Hund blinzelt mit ausgebreiteten Ohren in der Sonne.',
    position: 'object-[50%_40%]',
  },

  {
    image: garten,
    alt: 'Drei Hunde ruhen hintereinander im sonnigen Gras.',
    position: 'object-[50%_14%]',
  },
  {
    image: schlaf,
    alt: 'Ein lockiger Hund ruht mit dem Kopf auf den Pfoten.',
    position: 'object-[50%_48%]',
  },
  {
    image: grossUndKlein,
    alt: 'Ein großer weißer und ein kleiner schwarzer Hund sitzen auf dem Weg.',
    position: 'object-[50%_74%]',
  },
  {
    image: halstuch,
    alt: 'Ein kleiner weißer Hund trägt ein rosafarbenes Halstuch.',
    position: 'object-[50%_23%]',
  },
  {
    image: koerbchen,
    alt: 'Zwei Hunde legen ihre Köpfe auf gegenüberliegenden Seiten des Körbchens ab.',
    position: 'object-[50%_47%]',
  },
  {
    image: waldbank,
    alt: 'Ein Hund mit langem weißem Brustfell und ein kleiner Dackel schauen an einer Waldbank nach oben.',
    position: 'object-[50%_47%]',
  },
  {
    image: mittagsruhe,
    alt: 'Zwei goldbraune Hunde ruhen im Sonnenlicht neben dem Esstisch.',
    position: 'object-[50%_20%]',
  },
  {
    image: spaziergang,
    alt: 'Ein heller Hund auf einem schattigen Waldweg.',
    position: 'object-[50%_35%]',
  },

  {
    image: wohnzimmer,
    alt: 'Ein gefleckter Hund liegt auf dem Teppich, dahinter sitzen ein Dackel und ein heller Hund.',
  },
  {
    image: streicheln,
    alt: 'Ein heller Hund lässt sich mit geschlossenen Augen im Bett den Kopf streicheln.',
    position: 'object-[50%_70%]',
  },
  {
    image: sonnenbad,
    alt: 'Ein Hund mit blauem Geschirr blinzelt vor einer Hecke in die Sonne.',
    position: 'object-[50%_29%]',
  },
  {
    image: eingerollt,
    alt: 'Zwei braune Hunde schlafen eng aneinandergekuschelt an der Terrassentür.',
  },
  { image: sofa, alt: 'Zwei Hundenasen über dem Rand des Sofas.', position: 'object-[50%_39%]' },
  {
    image: gemeinsam,
    alt: 'Ein weißer, ein schwarzer und ein brauner Hund laufen nebeneinander an der Leine.',
  },
  {
    image: wasserratte,
    alt: 'Ein nasser Retriever sitzt mit heraushängender Zunge neben dem Wassernapf.',
    position: 'object-[50%_56%]',
  },
  {
    image: schnee,
    alt: 'Ein paar Schneeflocken auf einer Hundenase.',
    position: 'object-[50%_12%]',
  },
  {
    image: sonnenweg,
    alt: 'Ein großer und ein kleiner Hund schauen auf dem sonnigen Gehweg zurück.',
  },

  {
    image: kuschelzeit,
    alt: 'Ein schwarzer und ein rotbrauner Hund schlafen aneinandergekuschelt auf dem Sofa.',
    position: 'object-[50%_48%]',
  },
  { image: wiese, alt: 'Vier Hunde liegen nebeneinander auf der Wiese.' },
  {
    image: nasenpolster,
    alt: 'Ein brauner Hund mit orangefarbenem Nasenpolster am Maulkorb schaut nach oben.',
    position: 'object-[50%_65%]',
  },
  {
    image: waldtrio,
    alt: 'Ein weißer Lockenkopf und zwei dunkle Hunde stehen auf einem schmalen Waldweg.',
  },
  {
    image: neugier,
    alt: 'Ein kleiner Rauhaardackel schaut vor rosa Blumen neugierig nach oben.',
    position: 'object-[50%_62%]',
  },
  {
    image: kinn,
    alt: 'Ein goldbrauner Hund lässt sich unter dem Kinn kraulen.',
    position: 'object-[50%_41%]',
  },
  {
    image: maulkorb,
    alt: 'Ein schwarzer Hund mit Maulkorb sitzt neben einem hellen Hund in der Küche.',
    position: 'object-[50%_25%]',
  },
  {
    image: sonne,
    alt: 'Zwei Hunde ruhen auf der sonnigen Terrasse.',
    position: 'object-[50%_53%]',
  },
  {
    image: pause,
    alt: 'Die beiden Hunde schlafen zusammen in einem Körbchen.',
    position: 'object-[50%_65%]',
  },
]
