import { localizedField } from '@/lib/localize'
import type { GalleryPhoto } from '@/types/sanity'

/**
 * Resolves localized metadata for a gallery photo.
 * Returns credit (left) and context string (right: edition — event).
 */
export function resolvePhotoMeta(photo: GalleryPhoto, locale: 'en' | 'fr') {
  const credit = localizedField(photo, 'credit', locale) || null
  const editionLabel = photo.edition ? `${photo.edition.year}` : null
  const eventTitle = photo.event ? localizedField(photo.event, 'title', locale) : null
  const context = [editionLabel, eventTitle].filter(Boolean).join(' \u2014 ') || null

  return { credit, context }
}
