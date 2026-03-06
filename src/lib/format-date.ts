/**
 * Convert locale shorthand to BCP-47 locale ID
 */
export function toLocaleId(locale: 'en' | 'fr'): string {
  return locale === 'fr' ? 'fr-CA' : 'en-CA'
}

/**
 * Parse a date-only string (YYYY-MM-DD) anchored at noon to avoid timezone shifts.
 * ISO datetime strings are passed through as-is.
 */
function parseDate(dateStr: string): Date {
  if (dateStr.length === 10) return new Date(dateStr + 'T12:00:00')
  return new Date(dateStr)
}

/**
 * Format a date string as a day label (e.g., "Saturday, July 12")
 */
export function formatDayLabel(dateStr: string, locale: 'en' | 'fr'): string {
  return parseDate(dateStr).toLocaleDateString(toLocaleId(locale), {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Format a date string as a long date (e.g., "July 12, 2025" / "12 juillet 2025")
 */
export function formatLongDate(dateStr: string, locale: 'en' | 'fr'): string {
  return parseDate(dateStr).toLocaleDateString(toLocaleId(locale), {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Format a datetime string as a time (e.g., "7:00 PM" or "14 h 00")
 * Manual formatting to avoid hydration mismatch — Node and browsers produce
 * different output for toLocaleTimeString (e.g., "14 h 00" vs "14:00" for fr-CA,
 * "2:00 p.m." vs "2:00 PM" for en-CA).
 */
export function formatTime(dateStr: string, locale: 'en' | 'fr'): string {
  const d = new Date(dateStr)
  const h = d.getHours()
  const m = d.getMinutes().toString().padStart(2, '0')

  if (locale === 'fr') {
    return `${h} h ${m}`
  }

  const hour12 = h % 12 || 12
  const ampm = h < 12 ? 'AM' : 'PM'
  return `${hour12}:${m} ${ampm}`
}

const SHORT_DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const SHORT_DAYS_FR = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.']

/**
 * Format a date string as a short day label for tabs (e.g., "Thu 10" / "jeu. 10")
 * Manual formatting to avoid hydration mismatch in client components.
 */
export function formatShortDayLabel(dateStr: string, locale: 'en' | 'fr'): string {
  const d = parseDate(dateStr)
  const dayName = (locale === 'fr' ? SHORT_DAYS_FR : SHORT_DAYS_EN)[d.getDay()]
  return `${dayName} ${d.getDate()}`
}
