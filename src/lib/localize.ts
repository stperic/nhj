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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function isUsingFallback(
  doc: any,
  field: string,
  locale: Locale
): boolean {
  const primary = doc[`${field}_${locale}`]
  return !primary
}
