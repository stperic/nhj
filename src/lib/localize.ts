type Locale = 'en' | 'fr'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function localizedField(
  doc: any,
  field: string,
  locale: Locale
): string {
  const primary = doc[`${field}_${locale}`] as string | undefined
  const fallback = doc[`${field}_${locale === 'fr' ? 'en' : 'fr'}`] as string | undefined
  return primary || fallback || ''
}

/** Like localizedField but for non-string types (rich text, arrays, etc.) */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function localizedContent<T>(
  doc: any,
  field: string,
  locale: Locale
): T | undefined {
  return (doc?.[`${field}_${locale}`] ?? doc?.[`${field}_${locale === 'fr' ? 'en' : 'fr'}`]) as T | undefined
}

/** Resolve a URL that may be relative (e.g. /contact) to a locale-prefixed path */
export function resolveLocalizedUrl(url: string | undefined, locale: string): string | undefined {
  if (!url) return undefined
  return url.startsWith('/') ? `/${locale}${url}` : url
}
