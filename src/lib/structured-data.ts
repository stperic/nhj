import { BASE_URL } from '@/lib/metadata'

export function getFestivalJsonLd(locale: 'en' | 'fr') {
  const isFr = locale === 'fr'

  return {
    '@context': 'https://schema.org',
    '@type': 'MusicFestival',
    name: isFr
      ? 'Festival de Jazz de North Hatley'
      : 'North Hatley Jazz Festival',
    description: isFr
      ? 'Festival de jazz annuel à North Hatley, Québec.'
      : 'Annual jazz festival in North Hatley, Quebec.',
    url: `${BASE_URL}/${locale}`,
    startDate: '2026-08-06',
    endDate: '2026-08-09',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: 'North Hatley',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'North Hatley',
        addressRegion: 'QC',
        addressCountry: 'CA',
      },
    },
    organizer: {
      '@type': 'Organization',
      name: 'Festival de Jazz de North Hatley',
      url: BASE_URL,
    },
    inLanguage: [locale],
  }
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Festival de Jazz de North Hatley',
    url: BASE_URL,
    logo: `${BASE_URL}/images/logos/main-logo-colored/jazz-main-color-logo.png`,
    sameAs: [],
  }
}
