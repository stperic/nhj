import { describe, it, expect } from 'vitest'
import { getFestivalJsonLd, getOrganizationJsonLd, getMusicEventJsonLd, getBreadcrumbJsonLd } from './structured-data'

describe('getFestivalJsonLd()', () => {
  it('returns MusicFestival type', () => {
    const ld = getFestivalJsonLd('fr')
    expect(ld['@type']).toBe('MusicFestival')
    expect(ld['@context']).toBe('https://schema.org')
  })

  it('uses French name for FR locale', () => {
    const ld = getFestivalJsonLd('fr')
    expect(ld.name).toBe('Festival de Jazz de North Hatley')
  })

  it('uses English name for EN locale', () => {
    const ld = getFestivalJsonLd('en')
    expect(ld.name).toBe('North Hatley Jazz Festival')
  })

  it('includes start and end dates when provided', () => {
    const ld = getFestivalJsonLd('fr', { startDate: '2026-08-06', endDate: '2026-08-09' })
    expect(ld.startDate).toBe('2026-08-06')
    expect(ld.endDate).toBe('2026-08-09')
  })

  it('omits dates when not provided', () => {
    const ld = getFestivalJsonLd('fr')
    expect(ld).not.toHaveProperty('startDate')
    expect(ld).not.toHaveProperty('endDate')
  })

  it('includes location in North Hatley, QC', () => {
    const ld = getFestivalJsonLd('fr')
    expect(ld.location['@type']).toBe('Place')
    expect(ld.location.address.addressRegion).toBe('QC')
    expect(ld.location.address.addressCountry).toBe('CA')
  })

  it('sets locale-aware URL', () => {
    expect(getFestivalJsonLd('fr').url).toContain('/fr')
    expect(getFestivalJsonLd('en').url).toContain('/en')
  })
})

describe('getOrganizationJsonLd()', () => {
  it('returns Organization type', () => {
    const ld = getOrganizationJsonLd()
    expect(ld['@type']).toBe('Organization')
    expect(ld['@context']).toBe('https://schema.org')
  })

  it('includes logo URL', () => {
    expect(getOrganizationJsonLd().logo).toContain('main_light_color')
  })
})

describe('getMusicEventJsonLd()', () => {
  const baseParams = {
    title: 'Jazz Night',
    startTime: '2026-08-07T20:00:00',
    slug: 'jazz-night',
    locale: 'fr' as const,
  }

  it('returns MusicEvent type', () => {
    const ld = getMusicEventJsonLd(baseParams)
    expect(ld['@type']).toBe('MusicEvent')
    expect(ld['@context']).toBe('https://schema.org')
  })

  it('includes start date and URL', () => {
    const ld = getMusicEventJsonLd(baseParams)
    expect(ld.startDate).toBe('2026-08-07T20:00:00')
    expect(ld.url).toContain('/fr/program/jazz-night')
  })

  it('includes end date when provided', () => {
    const ld = getMusicEventJsonLd({ ...baseParams, endTime: '2026-08-07T23:00:00' })
    expect(ld.endDate).toBe('2026-08-07T23:00:00')
  })

  it('omits end date when not provided', () => {
    const ld = getMusicEventJsonLd(baseParams)
    expect(ld).not.toHaveProperty('endDate')
  })

  it('includes venue with address', () => {
    const ld = getMusicEventJsonLd({
      ...baseParams,
      venue: { name: 'Salle communautaire', address: '123 Main St' },
    })
    const location = ld.location as Record<string, unknown>
    expect(location['@type']).toBe('Place')
    expect(location.name).toBe('Salle communautaire')
    const address = location.address as Record<string, unknown>
    expect(address.streetAddress).toBe('123 Main St')
    expect(address.addressLocality).toBe('North Hatley')
  })

  it('includes performers', () => {
    const ld = getMusicEventJsonLd({
      ...baseParams,
      artists: [{ name: 'Miles Davis' }, { name: 'John Coltrane' }],
    })
    const performers = ld.performer as Record<string, unknown>[]
    expect(performers).toHaveLength(2)
    expect(performers[0].name).toBe('Miles Davis')
    expect(performers[0]['@type']).toBe('MusicGroup')
  })

  it('marks free events', () => {
    const ld = getMusicEventJsonLd({ ...baseParams, isFree: true })
    expect(ld.isAccessibleForFree).toBe(true)
    expect(ld).not.toHaveProperty('offers')
  })

  it('includes offer for paid events', () => {
    const ld = getMusicEventJsonLd({ ...baseParams, price: 25, ticketUrl: 'https://tickets.example.com' })
    const offers = ld.offers as Record<string, unknown>
    expect(offers['@type']).toBe('Offer')
    expect(offers.price).toBe(25)
    expect(offers.priceCurrency).toBe('CAD')
    expect(offers.url).toBe('https://tickets.example.com')
  })

  it('uses correct locale in URL', () => {
    const ldEn = getMusicEventJsonLd({ ...baseParams, locale: 'en' })
    expect(ldEn.url).toContain('/en/program/')
  })
})

describe('getBreadcrumbJsonLd()', () => {
  it('returns BreadcrumbList type', () => {
    const ld = getBreadcrumbJsonLd([{ name: 'Home', path: '' }], 'fr')
    expect(ld['@type']).toBe('BreadcrumbList')
    expect(ld['@context']).toBe('https://schema.org')
  })

  it('creates ordered list items', () => {
    const ld = getBreadcrumbJsonLd(
      [
        { name: 'Accueil', path: '' },
        { name: 'Programme', path: '/program' },
        { name: 'Concert', path: '/program/concert' },
      ],
      'fr'
    )
    expect(ld.itemListElement).toHaveLength(3)
    expect(ld.itemListElement[0].position).toBe(1)
    expect(ld.itemListElement[1].position).toBe(2)
    expect(ld.itemListElement[2].position).toBe(3)
    expect(ld.itemListElement[1].item).toContain('/fr/program')
  })

  it('uses locale in URLs', () => {
    const ld = getBreadcrumbJsonLd([{ name: 'Home', path: '' }], 'en')
    expect(ld.itemListElement[0].item).toContain('/en')
  })
})
