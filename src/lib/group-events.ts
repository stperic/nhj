import type { ProgramEvent, ProgramDay, Artist } from '@/types/sanity'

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

/** Extract unique artists from all events (for the artist slider) */
export function extractUniqueArtists(
  events: ProgramEvent[]
): Pick<Artist, '_id' | 'name' | 'slug' | 'photo' | 'genre_en' | 'genre_fr'>[] {
  const seen = new Set<string>()
  const artists: Pick<Artist, '_id' | 'name' | 'slug' | 'photo' | 'genre_en' | 'genre_fr'>[] = []

  for (const event of events) {
    if (!event.artists) continue
    for (const artist of event.artists) {
      if (!seen.has(artist._id)) {
        seen.add(artist._id)
        artists.push(artist)
      }
    }
  }

  return artists
}
