export type EventStatus = 'normal' | 'sold-out' | 'reservation'

export interface ArchiveEvent {
  id: string
  time: string
  artist_fr: string
  artist_en: string
  venue_fr: string
  venue_en: string
  note_fr?: string
  note_en?: string
  status: EventStatus
  isFree: boolean
}

export interface ArchiveDay {
  date: string
  label_fr: string
  label_en: string
  events: ArchiveEvent[]
}

export interface EditionArchive {
  year: number
  startDate: string
  endDate: string
  tagline_fr: string
  tagline_en: string
  days: ArchiveDay[]
}
