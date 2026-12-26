// The keys also identify the square WebP files in public/album/portraits.
export const portraits = {
  rauchhaar: { description: 'Rauhaardackel', photo: 'Rauhaardackel vor pinken Blumen' },
  'cane-corso': { description: 'Cane Corso', photo: 'Cane Corso auf einem sonnigen Waldweg' },
  schlappohren: {
    description: 'Brauner Hund mit ausgebreiteten Ohren',
    photo: 'Brauner Hund mit ausgebreiteten Ohren auf der Wiese',
  },
  herbstblatt: {
    description: 'Retriever mit einem Blatt auf dem Kopf',
    photo: 'Hellbrauner Hund mit gelbem Halsband auf dem Pflaster',
  },
  'rotes-halsband': {
    description: 'Schwarzer Hund mit rotem Halsband',
    photo: 'Schwarzer Hund mit rotem Halsband im Wald',
  },
  sonne: {
    description: 'Dunkelgoldener Retriever mit leicht gedrehtem Kopf',
    photo: 'Golden Retriever mit den Vorderpfoten auf der Sofalehne',
  },
  marke: {
    description: 'Heller Retriever mit blauem Geschirr',
    photo: 'Heller Retriever mit Geschirr auf einem Waldweg',
  },
  stups: {
    description: 'Heller Retriever mit leicht geneigtem Kopf',
    photo: 'Heller Golden Retriever vor rosa Blüten',
  },
  honig: {
    description: 'Honigfarbener Retriever',
    photo: 'Honigfarbener Retriever in der Sonne',
  },
  creme: {
    description: 'Cremeweißer Retriever',
    photo: 'Cremeweißer Retriever vor einem Holzstapel',
  },
  kupfer: {
    description: 'Kupferfarbener Retriever',
    photo: 'Kupferfarbener Retriever auf einer sonnigen Wiese',
  },
  rosa: {
    description: 'Heller Retriever mit rosa Nase',
    photo: 'Nasser Retriever mit rosa Nase und heraushängender Zunge',
  },
  'blaue-augen': {
    description: 'Australian Shepherd',
    photo: 'Blauäugiger Australian Shepherd vor rosa Blüten',
  },
  locken: {
    description: 'Brauner Hund mit lockigem Fell',
    photo: 'Brauner Lockenkopf mit der Schnauze auf einer Decke',
  },
  dreifarbig: {
    description: 'Dreifarbiger Hund mit weißer Blesse',
    photo: 'Dreifarbiger Hund mit weißer Blesse auf der Terrasse',
  },
  langhaar: { description: 'Langhaardackel', photo: 'Langhaardackel auf einer Holzbank' },
  weiss: {
    description: 'Weißer Hund mit nach vorn geklappten Ohren',
    photo: 'Weißer Hund mit nach vorn geklappten Ohren auf einem Weg',
  },
  stehohren: {
    description: 'Braun-weißer Hund mit Stehohren',
    photo: 'Braun-weißer Hund mit großen Stehohren auf einem Weg',
  },
  wald: {
    description: 'Schwarz-weißer Hund auf der Wiese',
    photo: 'Schwarz-weißer Hund mit offenem Maul auf der Wiese',
  },
  fuchs: {
    description: 'Rotbrauner Hund auf der Wiese',
    photo: 'Rotbrauner Hund mit weißer Blesse auf der Wiese',
  },
} as const

export type PortraitId = keyof typeof portraits
