// Square windows in the two original 1638 × 2048 photographs. Descriptions are for screen readers.
export const portraits = {
  rauchhaar: { description: 'Rauhaardackel', side: 'rechts', viewBox: '367 1564 365 365' },
  'cane-corso': { description: 'Cane Corso', side: 'links', viewBox: '0 775 475 475' },
  schlappohren: {
    description: 'Brauner Hund mit ausgebreiteten Ohren',
    side: 'links',
    viewBox: '79 428 570 570',
  },
  herbstblatt: {
    description: 'Retriever mit einem Blatt auf dem Kopf',
    side: 'links',
    viewBox: '510 1194 369 369',
  },
  'rotes-halsband': {
    description: 'Schwarzer Hund mit rotem Halsband',
    side: 'links',
    viewBox: '322 31 309 309',
  },
  sonne: {
    description: 'Golden Retriever mit geschlossenen Augen',
    side: 'rechts',
    viewBox: '179 1558 290 290',
  },
  marke: {
    description: 'Heller Retriever mit Hundemarke',
    side: 'links',
    viewBox: '1310 1557 328 328',
  },
  stups: {
    description: 'Retriever mit hochgereckter Schnauze',
    side: 'links',
    viewBox: '865 1619 307 307',
  },
  honig: { description: 'Honigfarbener Retriever', side: 'links', viewBox: '1072 1624 353 353' },
  creme: { description: 'Cremeweißer Retriever', side: 'links', viewBox: '368 1663 385 385' },
  kupfer: { description: 'Kupferfarbener Retriever', side: 'rechts', viewBox: '0 1658 266 266' },
  rosa: {
    description: 'Heller Retriever mit rosa Nase',
    side: 'links',
    viewBox: '674 1699 303 303',
  },
  'blaue-augen': {
    description: 'Australian Shepherd',
    side: 'rechts',
    viewBox: '1188 1538 450 450',
  },
  locken: {
    description: 'Brauner Hund mit lockigem Fell',
    side: 'rechts',
    viewBox: '797 251 422 422',
  },
  dreifarbig: {
    description: 'Dreifarbiger Hund mit weißer Blesse',
    side: 'rechts',
    viewBox: '313 0 350 350',
  },
  langhaar: { description: 'Langhaardackel', side: 'rechts', viewBox: '576 1755 293 293' },
  weiss: {
    description: 'Weißer Hund mit nach vorn geklappten Ohren',
    side: 'links',
    viewBox: '460 719 351 351',
  },
  stehohren: {
    description: 'Braun-weißer Hund mit Stehohren',
    side: 'links',
    viewBox: '231 847 339 339',
  },
  wald: {
    description: 'Schwarz-weißer Hund auf der Wiese',
    side: 'rechts',
    viewBox: '677 1423 304 304',
  },
  fuchs: {
    description: 'Rotbrauner Hund auf der Wiese',
    side: 'rechts',
    viewBox: '936 1431 269 269',
  },
} as const

export type PortraitId = keyof typeof portraits
