import { describe, it, expect } from 'vitest'
import { localizedField } from './localize'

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
