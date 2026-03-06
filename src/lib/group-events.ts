import type { ProgramEvent, ProgramDay, ProgramColumn, Artist } from '@/types/sanity'

/** Group events by the date portion of startTime, sorted chronologically */
export function groupEventsByDay(events: ProgramEvent[]): ProgramDay[] {
  const map = new Map<string, ProgramEvent[]>()

  for (const event of events) {
    const date = event.startTime.slice(0, 10) // "YYYY-MM-DD"
    const existing = map.get(date)
    if (existing) {
      existing.push(event)
    } else {
      map.set(date, [event])
    }
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, dayEvents]) => ({ date, events: dayEvents }))
}

/**
 * Merge days into columns. Days with <= mergeThreshold events
 * get combined with the next day's column.
 */
export function groupDaysIntoColumns(
  days: ProgramDay[],
  mergeThreshold: number = 3
): ProgramColumn[] {
  if (days.length === 0) return []

  const columns: ProgramColumn[] = []
  let pendingDays: ProgramDay[] = []

  for (const day of days) {
    pendingDays.push(day)
    const totalEvents = pendingDays.reduce((sum, d) => sum + d.events.length, 0)

    // If this day alone has enough events, or it's the last pending batch
    // that has accumulated enough, flush to a column
    if (day.events.length > mergeThreshold || totalEvents > mergeThreshold) {
      columns.push({ days: pendingDays })
      pendingDays = []
    }
  }

  // Remaining days: merge into the last column if one exists, otherwise create new
  if (pendingDays.length > 0) {
    if (columns.length > 0) {
      columns[columns.length - 1].days.push(...pendingDays)
    } else {
      columns.push({ days: pendingDays })
    }
  }

  return columns
}

export type SliderArtist = Pick<Artist, '_id' | 'name' | 'slug' | 'photo' | 'genre_en' | 'genre_fr' | 'featured'>

/** Extract unique artists from all events (for the artist slider), featured first */
export function extractUniqueArtists(
  events: ProgramEvent[]
): SliderArtist[] {
  const seen = new Set<string>()
  const artists: SliderArtist[] = []

  for (const event of events) {
    if (!event.artists) continue
    for (const artist of event.artists) {
      if (!seen.has(artist._id)) {
        seen.add(artist._id)
        artists.push(artist)
      }
    }
  }

  return artists.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
}
