import { describe, it, expect } from 'vitest'
import { localizedField, localizedContent } from './localize'

const doc = {
  title_fr: 'Bonjour',
  title_en: 'Hello',
  bio_fr: 'Bio française',
  // bio_en intentionally missing
  body_fr: [{ _type: 'block', children: [{ text: 'Contenu' }] }],
  body_en: [{ _type: 'block', children: [{ text: 'Content' }] }],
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

describe('localizedContent()', () => {
  it('returns primary locale value for non-string types', () => {
    expect(localizedContent(doc, 'body', 'fr')).toEqual(doc.body_fr)
    expect(localizedContent(doc, 'body', 'en')).toEqual(doc.body_en)
  })

  it('falls back to other locale when primary is missing', () => {
    expect(localizedContent(doc, 'bio', 'en')).toBe('Bio française')
  })

  it('returns undefined when both locales are missing', () => {
    expect(localizedContent(doc, 'missing', 'fr')).toBeUndefined()
  })

  it('returns undefined when doc is null', () => {
    expect(localizedContent(null, 'body', 'fr')).toBeUndefined()
  })
})
