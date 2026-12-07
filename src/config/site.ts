export const site = {
  name: 'Rheinhessen KI',
  url: 'https://rheinhessen-ki.de',
  email: 'service@rheinhessen-ki.de',
  phone: '',
  region: 'Rheinhessen und Umgebung',
  language: 'de',
  locale: 'de_DE',
  tagline: 'KI, die zu Ihrem Alltag passt.',
  defaultDescription:
    'Persönliche KI-Beratung, lokale KI-Systeme und datenschutzorientierte Automatisierung für Privathaushalte in Rheinhessen und Umgebung.',
  navigation: [
    { label: 'Start', href: '/' },
    { label: 'Leistungen', href: '/leistungen/' },
    { label: 'Lokale KI', href: '/lokale-ki/' },
    { label: 'Über mich', href: '/ueber-mich/' },
    { label: 'Kontakt', href: '/kontakt/' }
  ],
  footerLinks: [
    { label: 'Impressum', href: '/impressum/' },
    { label: 'Datenschutz', href: '/datenschutz/' }
  ]
} as const;
