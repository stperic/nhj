import { describe, it, expect } from 'vitest'
import { getFestivalJsonLd, getOrganizationJsonLd } from './structured-data'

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

  it('includes start and end dates', () => {
    const ld = getFestivalJsonLd('fr')
    expect(ld.startDate).toBeDefined()
    expect(ld.endDate).toBeDefined()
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
    expect(getOrganizationJsonLd().logo).toContain('jazz-main-color-logo')
  })
})
