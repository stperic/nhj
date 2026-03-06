import { BASE_URL } from '@/lib/metadata'

interface FestivalDates {
  startDate?: string | null
  endDate?: string | null
}

export function getFestivalJsonLd(locale: 'en' | 'fr', dates?: FestivalDates) {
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
    ...(dates?.startDate && { startDate: dates.startDate }),
    ...(dates?.endDate && { endDate: dates.endDate }),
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
    inLanguage: locale,
  }
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Festival de Jazz de North Hatley',
    url: BASE_URL,
    logo: `${BASE_URL}/images/logos/main_light_color.svg`,
    image: `${BASE_URL}/images/socialmedia_2026.png`,
    sameAs: [],
  }
}

interface MusicEventParams {
  title: string
  description?: string
  startTime: string
  endTime?: string
  venue?: { name: string; address?: string }
  artists?: { name: string }[]
  isFree?: boolean
  price?: number
  ticketUrl?: string
  slug: string
  locale: 'en' | 'fr'
  imageUrl?: string
}

export function getMusicEventJsonLd(params: MusicEventParams) {
  const url = `${BASE_URL}/${params.locale}/program/${params.slug}`

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: params.title,
    startDate: params.startTime,
    url,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
  }

  if (params.endTime) jsonLd.endDate = params.endTime
  if (params.description) jsonLd.description = params.description
  if (params.imageUrl) jsonLd.image = params.imageUrl

  if (params.venue) {
    jsonLd.location = {
      '@type': 'Place',
      name: params.venue.name,
      ...(params.venue.address && {
        address: {
          '@type': 'PostalAddress',
          streetAddress: params.venue.address,
          addressLocality: 'North Hatley',
          addressRegion: 'QC',
          addressCountry: 'CA',
        },
      }),
    }
  }

  if (params.artists?.length) {
    jsonLd.performer = params.artists.map((a) => ({
      '@type': 'MusicGroup',
      name: a.name,
    }))
  }

  if (params.isFree) {
    jsonLd.isAccessibleForFree = true
  } else if (params.price != null) {
    jsonLd.offers = {
      '@type': 'Offer',
      price: params.price,
      priceCurrency: 'CAD',
      availability: 'https://schema.org/InStock',
      ...(params.ticketUrl && { url: params.ticketUrl }),
    }
  }

  return jsonLd
}

export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[],
  locale: 'en' | 'fr'
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}/${locale}${item.path}`,
    })),
  }
}
