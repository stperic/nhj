import { getFestivalTime, getFestivalDayParts } from '@/lib/timezone'

const DEFAULT_TZ = 'America/Montreal'

/**
 * Convert locale shorthand to BCP-47 locale ID
 */
export function toLocaleId(locale: 'en' | 'fr'): string {
  return locale === 'fr' ? 'fr-CA' : 'en-CA'
}

/**
 * Parse a date-only string (YYYY-MM-DD) anchored at noon in festival timezone.
 * ISO datetime strings are passed through as-is.
 */
function parseDate(dateStr: string): Date {
  if (dateStr.length === 10) return new Date(dateStr + 'T12:00:00')
  return new Date(dateStr)
}

/**
 * Format a date string as a day label (e.g., "Saturday, July 12")
 * Uses explicit timezone to avoid server/client mismatch.
 */
export function formatDayLabel(dateStr: string, locale: 'en' | 'fr', tz: string = DEFAULT_TZ): string {
  return parseDate(dateStr).toLocaleDateString(toLocaleId(locale), {
    timeZone: tz,
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Format a date string as a long date (e.g., "July 12, 2025" / "12 juillet 2025")
 * Uses explicit timezone to avoid server/client mismatch.
 */
export function formatLongDate(dateStr: string, locale: 'en' | 'fr', tz: string = DEFAULT_TZ): string {
  return parseDate(dateStr).toLocaleDateString(toLocaleId(locale), {
    timeZone: tz,
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Format a datetime string as a time (e.g., "7:00 PM" or "14 h 00")
 * Uses explicit timezone so output is identical on the Vercel server (UTC)
 * and the user's browser — no hydration mismatch.
 */
export function formatTime(dateStr: string, locale: 'en' | 'fr', tz: string = DEFAULT_TZ): string {
  const { hours: h, minutes } = getFestivalTime(dateStr, tz)
  const m = minutes.toString().padStart(2, '0')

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
 * Uses explicit timezone to avoid hydration mismatch in client components.
 */
export function formatShortDayLabel(dateStr: string, locale: 'en' | 'fr', tz: string = DEFAULT_TZ): string {
  const { dayOfWeek, dayOfMonth } = getFestivalDayParts(dateStr, tz)
  const dayName = (locale === 'fr' ? SHORT_DAYS_FR : SHORT_DAYS_EN)[dayOfWeek]
  return `${dayName} ${dayOfMonth}`
}
