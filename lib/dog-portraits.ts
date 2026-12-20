// Square windows in the two original 1638 × 2048 photographs. The names describe the drawings.
export const portraits = {
  rauchhaar: { title: 'Rauhaardackel', side: 'rechts', viewBox: '367 1564 365 365' },
  'cane-corso': { title: 'Cane Corso', side: 'links', viewBox: '0 775 475 475' },
  schlappohren: { title: 'Schlappohren', side: 'links', viewBox: '79 428 570 570' },
  herbstblatt: { title: 'Herbstblatt', side: 'links', viewBox: '510 1194 369 369' },
  'rotes-halsband': { title: 'Rotes Halsband', side: 'links', viewBox: '322 31 309 309' },
  sonne: { title: 'Sonnenbad', side: 'rechts', viewBox: '179 1558 290 290' },
  marke: { title: 'Mit Hundemarke', side: 'links', viewBox: '1310 1557 328 328' },
  stups: { title: 'Stupsnase', side: 'links', viewBox: '865 1619 307 307' },
  honig: { title: 'Honigfarben', side: 'links', viewBox: '1072 1624 353 353' },
  creme: { title: 'Cremeweiß', side: 'links', viewBox: '368 1663 385 385' },
  kupfer: { title: 'Kupferfarben', side: 'rechts', viewBox: '0 1658 266 266' },
  rosa: { title: 'Rosa Nase', side: 'links', viewBox: '674 1699 303 303' },
  'blaue-augen': { title: 'Australian Shepherd', side: 'rechts', viewBox: '1188 1538 450 450' },
  locken: { title: 'Lockenkopf', side: 'rechts', viewBox: '797 251 422 422' },
  dreifarbig: { title: 'Dreifarbig', side: 'rechts', viewBox: '313 0 350 350' },
  langhaar: { title: 'Langhaardackel', side: 'rechts', viewBox: '576 1755 293 293' },
  weiss: { title: 'Weißes Fell', side: 'links', viewBox: '460 719 351 351' },
  stehohren: { title: 'Stehohren', side: 'links', viewBox: '231 847 339 339' },
  wald: { title: 'Schwarz und Weiß', side: 'rechts', viewBox: '677 1423 304 304' },
  fuchs: { title: 'Fuchsrot', side: 'rechts', viewBox: '936 1431 269 269' },
} as const

export type PortraitId = keyof typeof portraits
