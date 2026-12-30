export const navigation = [
  {
    path: '/',
    label: 'Startseite',
    sections: [
      { id: 'about', label: 'Über mich' },
      { id: 'angebot', label: 'Meine Angebote' },
      { id: 'qualifikationen', label: 'Qualifikationen' },
      { id: 'einblicke', label: 'Fotoalbum' },
      { id: 'stimmen', label: 'Kundenstimmen' },
    ],
  },
  {
    path: '/hundebetreuung',
    label: 'Hundebetreuung',
    sections: [
      { id: 'warum-ich', label: 'Was mir wichtig ist' },
      { id: 'preise', label: 'Preise & Services' },
      { id: 'faq', label: 'Häufige Fragen' },
    ],
  },
  {
    path: '/maulkorbberatung',
    label: 'Maulkorbberatung',
    sections: [
      { id: 'preise', label: 'Preise' },
      { id: 'messanleitung', label: 'Messanleitung' },
      { id: 'passform', label: 'Passform' },
      { id: 'faq', label: 'Häufige Fragen' },
    ],
  },
] as const
