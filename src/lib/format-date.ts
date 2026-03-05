/**
 * Convert locale shorthand to BCP-47 locale ID
 */
export function toLocaleId(locale: 'en' | 'fr'): string {
  return locale === 'fr' ? 'fr-CA' : 'en-CA'
}

/**
 * Format a date string as a day label (e.g., "Saturday, July 12")
 */
export function formatDayLabel(dateStr: string, locale: 'en' | 'fr'): string {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString(toLocaleId(locale), {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Format a date string as a short date (e.g., "Jul 12, 2025")
 */
export function formatShortDate(dateStr: string, locale: 'en' | 'fr'): string {
  return new Date(dateStr).toLocaleDateString(toLocaleId(locale), {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

/**
 * Format a time string (e.g., "7:00 PM" or "19 h 00")
 */
export function formatTime(dateStr: string, locale: 'en' | 'fr'): string {
  return new Date(dateStr).toLocaleTimeString(toLocaleId(locale), {
    hour: 'numeric',
    minute: '2-digit',
  })
}
