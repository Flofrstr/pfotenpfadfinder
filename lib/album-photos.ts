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
    image: freunde,
    alt: 'Zwei angeleinte Hunde sitzen Seite an Seite im Wald.',
    position: 'object-[50%_62%]',
  },
  {
    image: terrassenpaar,
    alt: 'Ein weißer und ein hellbrauner Hund sitzen auf der Terrasse.',
    position: 'object-[50%_36%]',
  },
  {
    image: schlappohren,
    alt: 'Ein brauner Hund blinzelt mit ausgebreiteten Ohren in der Sonne.',
    position: 'object-[50%_41%]',
  },
  {
    image: tag,
    alt: 'Ein weiß-brauner Hund mit hellblauen Augen schaut vor rosa Blüten nach oben.',
    position: 'object-[50%_40%]',
  },
  {
    image: sofalehne,
    alt: 'Ein goldbrauner Hund lässt beide Vorderpfoten über die Sofalehne hängen.',
    position: 'object-[50%_53%]',
  },
  {
    image: waldbach,
    alt: 'Ein dunkler Hund mit bernsteinfarbenen Augen und schwarzem Mantel blickt nach oben.',
    position: 'object-[50%_37%]',
  },
  {
    image: kraulen,
    alt: 'Ein kleiner schwarzer Hund wird am Bauch gekrault.',
    position: 'object-[50%_8%]',
  },
  {
    image: schnee,
    alt: 'Auf der Nase eines hellbraunen Hundes liegt ein Häufchen Schnee.',
    position: 'object-[50%_10%]',
  },
  {
    image: planschbecken,
    alt: 'Ein brauner Hund kühlt sich im blauen Planschbecken ab.',
  },
  {
    image: holzzaun,
    alt: 'Zwei Hunde schauen am Holzzaun in die Kamera.',
  },
  {
    image: runde,
    alt: 'Ein rot-weißer und ein dunkel gelockter Hund sitzen nebeneinander auf einem Waldweg.',
  },
  { image: zuhause, alt: 'Ein heller Hund legt Kopf und Pfote auf einen Schoß.' },

  {
    image: neugier,
    alt: 'Ein kleiner schwarzer Hund mit braunem Bart schaut vor rosa Blüten nach oben.',
    position: 'object-[50%_62%]',
  },
  {
    image: sonne,
    alt: 'Zwei Hunde ruhen auf der sonnigen Terrasse.',
    position: 'object-[50%_53%]',
  },
  {
    image: garten,
    alt: 'Drei Hunde schauen auf der Wiese zur Kamera. Zwei liegen, der dritte sitzt dahinter.',
    position: 'object-[50%_14%]',
  },
  { image: bett, alt: 'Ein heller Hund schaut unter der Bettdecke hervor.' },
  {
    image: spaziergang,
    alt: 'Ein heller Hund mit blauer Leine sitzt auf einem schattigen Waldweg.',
    position: 'object-[50%_43%]',
  },
  {
    image: kissen,
    alt: 'Ein braun-weißer Hund liegt mit den Pfoten nach oben in seinem Körbchen.',
  },
  {
    image: wasserratte,
    alt: 'Ein nasser Hund mit geflecktem Fell sitzt mit heraushängender Zunge neben einem Wassernapf.',
    position: 'object-[50%_56%]',
  },
  {
    image: entdecker,
    alt: 'Ein kleiner Hund mit Stehohren und ein großer weißer Hund beim Spaziergang.',
  },
  {
    image: lieblingsplatz,
    alt: 'Ein heller Hund sitzt mit einer karierten Fliege auf einem grünen Sofa.',
  },
  {
    image: sommer,
    alt: 'Ein hellbrauner Hund liegt mit angewinkelten Vorderpfoten auf dem Rücken im Gras.',
  },
  {
    image: halstuch,
    alt: 'Ein kleiner weißer Hund trägt ein rosafarbenes Halstuch.',
    position: 'object-[50%_23%]',
  },
  {
    image: beisammen,
    alt: 'Ein goldbrauner Hund legt den Kopf auf ein Knie. Dahinter liegt ein schwarzer Hund auf der Terrasse.',
    position: 'object-contain',
  },

  { image: regen, alt: 'Ein kleiner Hund mit lockigem Fell trägt einen gelben Regenmantel.' },
  {
    image: doesen,
    alt: 'Ein schwarz-brauner Hund döst im Arm einer Person am Schreibtisch.',
    position: 'object-[50%_32%]',
  },
  { image: wald, alt: 'Ein cremefarbener Hund mit blauem Geschirr sitzt auf einem Waldweg.' },
  {
    image: blueten,
    alt: 'Drei Hunde blicken vor hell blühenden Hortensien in die Kamera.',
    position: 'object-[50%_37%]',
  },
  {
    image: ausruhen,
    alt: 'Ein schwarzer Hund liegt lang ausgestreckt auf dem Boden.',
    position: 'object-[50%_45%]',
  },
  {
    image: sonnenweg,
    alt: 'Ein kleiner weißer und ein größerer dreifarbiger Hund schauen auf dem Gehweg zurück.',
  },
  {
    image: pfote,
    alt: 'Ein schwarz-weißer Hund liegt auf dem Rücken im Gras und schaut zur Kamera.',
  },
  {
    image: urlaub,
    alt: 'Ein brauner Hund legt den Kopf auf ein Knie. Dahinter liegt ein weißer Hund auf dem Sofa.',
  },
  {
    image: wiese,
    alt: 'Vier Hunde liegen nebeneinander auf einer Wiese und schauen nach oben.',
    position: 'object-contain',
  },
  { image: fellnase, alt: 'Ein hellbrauner Hund mit zotteligem Fell legt den Kopf schief.' },
  {
    image: pause,
    alt: 'Ein brauner und ein weißer Hund teilen sich ein Körbchen. Davor liegt ein bunter Ball.',
    position: 'object-[50%_65%]',
  },
  { image: sofa, alt: 'Zwei Hunde lassen die Köpfe über den Sofarand hängen.' },

  {
    image: dackelpaar,
    alt: 'Zwei kleine Hunde mit langen Ohren schauen auf der Terrasse nach oben.',
    position: 'object-[50%_44%]',
  },
  {
    image: streicheln,
    alt: 'Ein heller Hund lässt sich mit geschlossenen Augen im Bett den Kopf streicheln.',
    position: 'object-[50%_85%]',
  },
  {
    image: waldtrio,
    alt: 'Ein weißer Hund mit lockigem Fell und zwei dunkle Hunde stehen auf einem schmalen Waldweg.',
  },
  {
    image: sonnenbad,
    alt: 'Ein Hund mit blauem Geschirr hält die Schnauze mit offenem Maul in die Sonne.',
    position: 'object-[50%_29%]',
  },
  {
    image: gassirunde,
    alt: 'Vier Hunde an bunten Leinen beim gemeinsamen Spaziergang.',
    position: 'object-[50%_12%]',
  },
  {
    image: maulkorb,
    alt: 'Ein schwarzer Hund mit Drahtmaulkorb sitzt neben einem hellbraunen Hund in der Küche.',
    position: 'object-[50%_25%]',
  },
  {
    image: mittagsruhe,
    alt: 'Zwei goldbraune Hunde ruhen im Sonnenlicht neben dem Esstisch.',
    position: 'object-[50%_12%]',
  },
  {
    image: bauchkraulen,
    alt: 'Zwei Hunde liegen auf dem Rücken im Gras. Der weiße wird am Bauch gekrault.',
    position: 'object-contain',
  },
  {
    image: lockenkopf,
    alt: 'Ein kleiner weißer Hund mit Locken und ein großer schwarzer Hund mit rotem Halsband schauen nach oben.',
    position: 'object-[50%_32%]',
  },
  {
    image: lichtspiele,
    alt: 'Vier angeleinte Hunde im Wechsel von Licht und Schatten auf einem Waldweg.',
    position: 'object-contain',
  },
  { image: kinn, alt: 'Ein goldbrauner Hund lässt sich unter dem Kinn kraulen.' },
  {
    image: koerbchen,
    alt: 'Zwei Hunde legen ihre Köpfe auf gegenüberliegenden Seiten des Körbchens ab.',
    position: 'object-[50%_60%]',
  },

  {
    image: eingerollt,
    alt: 'Ein goldbrauner Hund schläft zusammengerollt auf einer Matte an der Terrassentür.',
  },
  {
    image: rudel,
    alt: 'Drei Hunde schauen auf der Wiese nach oben.',
    position: 'object-[50%_32%]',
  },
  {
    image: abendlicht,
    alt: 'Drei Hunde schauen im Abendlicht von der Wiese nach oben.',
    position: 'object-[50%_38%]',
  },
  {
    image: schlaf,
    alt: 'Ein brauner Hund mit dichtem Lockenfell liegt am Boden und blickt zur Kamera.',
    position: 'object-[50%_60%]',
  },
  {
    image: nasenpolster,
    alt: 'Ein brauner Hund mit orangefarbenem Nasenpolster am Maulkorb schaut nach oben.',
    position: 'object-[50%_65%]',
  },
  { image: sofapause, alt: 'Ein dreifarbiger Hund döst auf einer Decke neben dem Sofa.' },
  {
    image: dackel,
    alt: 'Ein kleiner schwarzer Hund mit braunem Bart sitzt auf einem Stein vor einer Wiese.',
    position: 'object-[50%_62%]',
  },
  {
    image: sonnenfleck,
    alt: 'Ein kleiner Hund schläft zusammengerollt auf einer hellen Decke in der Sonne.',
    position: 'object-[50%_29%]',
  },
  {
    image: buntedecke,
    alt: 'Ein schwarzer Hund schläft auf einer bunten Decke.',
    position: 'object-[50%_70%]',
  },

  {
    image: grossUndKlein,
    alt: 'Ein großer weißer und ein kleiner schwarzer Hund sitzen auf dem Weg.',
    position: 'object-[50%_74%]',
  },
  {
    image: leckmatte,
    alt: 'Ein schwarzer Hund frisst von einer Leckmatte mit einem Herz aus Leckerlis.',
    position: 'object-[50%_68%]',
  },
  {
    image: waldbank,
    alt: 'Ein Hund mit blauen Augen und ein kleiner schwarzer Hund schauen an einer Waldbank nach oben.',
  },
  {
    image: trio,
    alt: 'Drei Hunde schauen auf dem gepflasterten Weg in die Kamera.',
    position: 'object-[50%_56%]',
  },
  {
    image: kuschelzeit,
    alt: 'Ein schwarzer und ein rotbrauner Hund schlafen aneinandergekuschelt auf dem Sofa.',
    position: 'object-[50%_44%]',
  },
  {
    image: gemeinsam,
    alt: 'Ein weißer, ein schwarzer und ein brauner Hund laufen nebeneinander an der Leine.',
  },
  {
    image: park,
    alt: 'Zwei Hunde sitzen auf einem breiten Baumstumpf im Park.',
    position: 'object-[50%_30%]',
  },
  {
    image: wohnzimmer,
    alt: 'Ein gefleckter Hund liegt am Teppichrand. Dahinter sitzen ein kleiner schwarzer und ein hellbrauner Hund.',
    position: 'object-contain',
  },
  {
    image: baumstamm,
    alt: 'Ein weiß-brauner Hund stützt die Vorderpfoten auf einen Baumstamm im Wald.',
    position: 'object-[50%_76%]',
  },
]
