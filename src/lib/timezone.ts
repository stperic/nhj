/**
 * Festival timezone utilities.
 *
 * The timezone is configurable via Sanity siteSettings. All date/time
 * formatting and grouping uses an explicit IANA timezone to ensure
 * consistent results on both the Vercel server (UTC) and the user's browser.
 */

const DEFAULT_TZ = 'America/Montreal'

/**
 * Extract the local date (YYYY-MM-DD) for the given timezone.
 * Handles both "Z" and offset timestamp formats correctly.
 */
export function getFestivalDate(dateStr: string, tz: string = DEFAULT_TZ): string {
  const d = new Date(dateStr)
  // sv-SE locale produces "YYYY-MM-DD" format
  return d.toLocaleDateString('sv-SE', { timeZone: tz })
}

/**
 * Extract hours and minutes in the given timezone.
 * Works consistently on server (UTC) and client (any timezone).
 */
export function getFestivalTime(dateStr: string, tz: string = DEFAULT_TZ): { hours: number; minutes: number } {
  const d = new Date(dateStr)
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(d)

  const hours = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const minutes = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  return { hours, minutes }
}

/**
 * Get the day-of-week index (0=Sun..6=Sat) and day-of-month in the given timezone.
 */
export function getFestivalDayParts(dateStr: string, tz: string = DEFAULT_TZ): { dayOfWeek: number; dayOfMonth: number } {
  const d = new Date(dateStr)
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz,
    weekday: 'short',
    day: 'numeric',
  }).formatToParts(d)

  const dayOfMonth = Number(parts.find((p) => p.type === 'day')?.value ?? 1)

  // Map short weekday name to index
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? ''
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const dayOfWeek = weekdays.indexOf(weekdayStr)

  return { dayOfWeek: dayOfWeek >= 0 ? dayOfWeek : 0, dayOfMonth }
}
