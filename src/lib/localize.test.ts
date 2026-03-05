import { describe, it, expect } from 'vitest'
import { localizedField, isUsingFallback } from './localize'

const doc = {
  title_fr: 'Bonjour',
  title_en: 'Hello',
  bio_fr: 'Bio française',
  // bio_en intentionally missing
}

describe('localizedField()', () => {
  it('returns primary locale value', () => {
    expect(localizedField(doc, 'title', 'fr')).toBe('Bonjour')
    expect(localizedField(doc, 'title', 'en')).toBe('Hello')
  })

  it('falls back to other locale when primary is missing', () => {
    expect(localizedField(doc, 'bio', 'en')).toBe('Bio française')
  })

  it('returns empty string when both locales are missing', () => {
    expect(localizedField(doc, 'missing', 'fr')).toBe('')
  })
})

describe('isUsingFallback()', () => {
  it('returns false when primary locale exists', () => {
    expect(isUsingFallback(doc, 'title', 'fr')).toBe(false)
  })

  it('returns true when primary locale is missing', () => {
    expect(isUsingFallback(doc, 'bio', 'en')).toBe(true)
  })

  it('returns true when field does not exist at all', () => {
    expect(isUsingFallback(doc, 'missing', 'fr')).toBe(true)
  })
})
