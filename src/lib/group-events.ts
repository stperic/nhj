import type { ProgramEvent, ProgramDay, ProgramColumn, Artist } from '@/types/sanity'
import { getFestivalDate } from '@/lib/timezone'

/** Group events by the date portion of startTime, sorted chronologically */
export function groupEventsByDay(events: ProgramEvent[], tz?: string): ProgramDay[] {
  const map = new Map<string, ProgramEvent[]>()

  for (const event of events) {
    const date = getFestivalDate(event.startTime, tz)
    const existing = map.get(date)
    if (existing) {
      existing.push(event)
    } else {
      map.set(date, [event])
    }
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, dayEvents]) => ({
      date,
      events: dayEvents.sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()),
    }))
}

/**
 * Distribute days into balanced columns (up to maxColumns).
 * Each day starts as its own column. When there are more days than
 * maxColumns, the two adjacent columns with the fewest combined events
 * are merged — preferring earlier pairs so the last day stays standalone.
 */
export function groupDaysIntoColumns(
  days: ProgramDay[],
  maxColumns: number = 4
): ProgramColumn[] {
  if (days.length === 0) return []

  // Start with each day in its own column
  const columns: ProgramColumn[] = days.map((day) => ({ days: [day] }))

  // Merge adjacent columns until we fit within maxColumns
  while (columns.length > maxColumns) {
    let minScore = Infinity
    let minIdx = 0

    for (let i = 0; i < columns.length - 1; i++) {
      const score = colEventCount(columns[i]) + colEventCount(columns[i + 1])
      // Prefer merging earlier pairs (< not <=) to protect the last day
      if (score < minScore) {
        minScore = score
        minIdx = i
      }
    }

    // Merge columns[minIdx] and columns[minIdx + 1]
    columns[minIdx] = { days: [...columns[minIdx].days, ...columns[minIdx + 1].days] }
    columns.splice(minIdx + 1, 1)
  }

  return columns
}

function colEventCount(col: ProgramColumn): number {
  return col.days.reduce((sum, d) => sum + d.events.length, 0)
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
