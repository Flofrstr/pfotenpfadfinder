import type { StaticImageData } from 'next/image'
import ausruhen from '@/public/pfoten/ausruhen.webp'
import beisammen from '@/public/pfoten/beisammen.webp'
import bett from '@/public/pfoten/bett.webp'
import blueten from '@/public/pfoten/blueten.webp'
import dackel from '@/public/pfoten/dackel.webp'
import doesen from '@/public/pfoten/doesen.webp'
import eingerollt from '@/public/pfoten/eingerollt.webp'
import entdecker from '@/public/pfoten/entdecker.webp'
import fellnase from '@/public/pfoten/fellnase.webp'
import freunde from '@/public/pfoten/freunde.webp'
import garten from '@/public/pfoten/garten.webp'
import halstuch from '@/public/pfoten/halstuch.webp'
import kissen from '@/public/pfoten/kissen.webp'
import kraulen from '@/public/pfoten/kraulen.webp'
import lieblingsplatz from '@/public/pfoten/lieblingsplatz.webp'
import neugier from '@/public/pfoten/neugier.webp'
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
import sonnenweg from '@/public/pfoten/sonnenweg.webp'
import spaziergang from '@/public/pfoten/spaziergang.webp'
import tag from '@/public/pfoten/tag.webp'
import urlaub from '@/public/pfoten/urlaub.webp'
import wald from '@/public/pfoten/wald.webp'
import wasserratte from '@/public/pfoten/wasserratte.webp'
import wiese from '@/public/pfoten/wiese.webp'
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
    image: eingerollt,
    alt: 'Zwei braune Hunde schlafen eng aneinandergekuschelt an der Terrassentür.',
  },
  {
    image: schlappohren,
    alt: 'Ein brauner Hund blinzelt mit ausgebreiteten Ohren in der Sonne.',
    position: 'object-[50%_41%]',
  },
  { image: tag, alt: 'Ein Hund zwischen rosa Blüten.', position: 'object-[50%_40%]' },
  {
    image: sofalehne,
    alt: 'Ein Retriever legt beide Vorderpfoten über die Sofalehne.',
    position: 'object-[50%_53%]',
  },
  {
    image: rudel,
    alt: 'Drei Hunde schauen auf der Wiese nach oben.',
    position: 'object-[50%_32%]',
  },
  {
    image: kraulen,
    alt: 'Ein kleiner schwarzer Hund wird am Bauch gekrault.',
    position: 'object-[50%_8%]',
  },
  {
    image: schnee,
    alt: 'Ein paar Schneeflocken auf einer Hundenase.',
    position: 'object-[50%_10%]',
  },
  {
    image: dackel,
    alt: 'Ein kleiner Hund mit braunem Bart auf der Wiese.',
    position: 'object-[50%_62%]',
  },
  {
    image: schlaf,
    alt: 'Ein lockiger Hund ruht mit dem Kopf auf den Pfoten.',
    position: 'object-[50%_60%]',
  },
  { image: runde, alt: 'Zwei Hunde mit flauschigen Ohren sitzen auf dem Weg.' },
  { image: zuhause, alt: 'Ein heller Hund legt Kopf und Pfote auf einen Schoß.' },

  {
    image: neugier,
    alt: 'Ein kleiner Rauhaardackel schaut vor rosa Blumen neugierig nach oben.',
    position: 'object-[50%_62%]',
  },
  {
    image: sonne,
    alt: 'Zwei Hunde ruhen auf der sonnigen Terrasse.',
    position: 'object-[50%_53%]',
  },
  {
    image: garten,
    alt: 'Drei Hunde ruhen hintereinander im sonnigen Gras.',
    position: 'object-[50%_14%]',
  },
  { image: bett, alt: 'Ein heller Hund schaut unter der Bettdecke hervor.' },
  {
    image: spaziergang,
    alt: 'Ein heller Hund auf einem schattigen Waldweg.',
    position: 'object-[50%_43%]',
  },
  {
    image: kissen,
    alt: 'Ein kleiner braun-weißer Hund streckt im Körbchen alle vier Pfoten in die Luft.',
  },
  {
    image: wasserratte,
    alt: 'Ein nasser Retriever sitzt mit heraushängender Zunge neben dem Wassernapf.',
    position: 'object-[50%_56%]',
  },
  {
    image: entdecker,
    alt: 'Ein kleiner Hund mit Stehohren und ein großer weißer Hund beim Spaziergang.',
  },
  { image: lieblingsplatz, alt: 'Ein heller Retriever sitzt aufrecht im grünen Sessel.' },
  { image: sommer, alt: 'Ein brauner Hund liegt mit ausgestreckten Pfoten im Gras.' },
  {
    image: halstuch,
    alt: 'Ein kleiner weißer Hund trägt ein rosafarbenes Halstuch.',
    position: 'object-[50%_23%]',
  },
  {
    image: beisammen,
    alt: 'Ein Retriever lehnt sich an ein Bein, daneben liegt ein schwarzer Hund auf der Terrasse.',
    position: 'object-contain',
  },

  { image: regen, alt: 'Ein kleiner Hund im gelben Regenmantel.' },
  {
    image: doesen,
    alt: 'Ein schwarz-brauner Hund döst mit geschlossenen Augen auf dem Sofa.',
    position: 'object-[50%_32%]',
  },
  { image: wald, alt: 'Ein heller Retriever auf dem Waldweg.' },
  {
    image: blueten,
    alt: 'Drei Hunde sitzen vor blühenden Hortensien.',
    position: 'object-[50%_37%]',
  },
  {
    image: ausruhen,
    alt: 'Ein schwarzer Hund liegt lang ausgestreckt auf dem Boden.',
    position: 'object-[50%_45%]',
  },
  {
    image: sonnenweg,
    alt: 'Ein großer und ein kleiner Hund schauen auf dem sonnigen Gehweg zurück.',
  },
  { image: pfote, alt: 'Ein Hund liegt auf dem Rücken im Gras.' },
  { image: urlaub, alt: 'Ein Hund lehnt sich an ein Bein, dahinter liegt ein Hund auf dem Sofa.' },
  {
    image: wiese,
    alt: 'Vier Hunde liegen nebeneinander auf der Wiese.',
    position: 'object-contain',
  },
  { image: fellnase, alt: 'Ein wuscheliger Hund schaut vom Schoß auf.' },
  {
    image: pause,
    alt: 'Die beiden Hunde schlafen zusammen in einem Körbchen.',
    position: 'object-[50%_65%]',
  },
  { image: sofa, alt: 'Zwei Hundenasen über dem Rand des Sofas.' },
]
