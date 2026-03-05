import { describe, it, expect } from 'vitest'
import { createMetadata, BASE_URL } from './metadata'

describe('createMetadata()', () => {
  const meta = createMetadata({
    title: 'Test Page',
    description: 'A test description',
    path: '/about',
    locale: 'fr',
  })

  it('sets title and description', () => {
    expect(meta.title).toBe('Test Page')
    expect(meta.description).toBe('A test description')
  })

  it('builds canonical URL with locale and path', () => {
    expect(meta.alternates?.canonical).toBe(`${BASE_URL}/fr/about`)
  })

  it('includes FR and EN hreflang alternates', () => {
    const langs = meta.alternates?.languages as Record<string, string>
    expect(langs.fr).toBe(`${BASE_URL}/fr/about`)
    expect(langs.en).toBe(`${BASE_URL}/en/about`)
  })

  it('sets OG locale to fr_CA for French', () => {
    expect(meta.openGraph?.locale).toBe('fr_CA')
    expect(meta.openGraph?.alternateLocale).toBe('en_CA')
  })

  it('sets OG locale to en_CA for English', () => {
    const enMeta = createMetadata({
      title: 'Test',
      description: 'Desc',
      locale: 'en',
    })
    expect(enMeta.openGraph?.locale).toBe('en_CA')
    expect(enMeta.openGraph?.alternateLocale).toBe('fr_CA')
  })

  it('uses default OG image when none provided', () => {
    const images = meta.openGraph?.images as Array<{ url: string }>
    expect(images[0].url).toContain(BASE_URL)
    expect(images[0].url).toContain('jazz-main-color-logo')
  })

  it('uses custom OG image when provided', () => {
    const custom = createMetadata({
      title: 'T',
      description: 'D',
      ogImage: 'https://example.com/img.jpg',
    })
    const images = custom.openGraph?.images as Array<{ url: string }>
    expect(images[0].url).toBe('https://example.com/img.jpg')
  })

  it('defaults to root path and FR locale', () => {
    const defaults = createMetadata({ title: 'T', description: 'D' })
    expect(defaults.alternates?.canonical).toBe(`${BASE_URL}/fr`)
  })
})
