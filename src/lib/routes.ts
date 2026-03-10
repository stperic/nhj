export function eventHref(
  event: { slug?: { current: string } | null; _id: string },
  locale?: string,
): string {
  const id = event.slug?.current || event._id
  return locale ? `/${locale}/program/${id}` : `/program/${id}`
}

export function venueHref(
  venue: { slug?: { current: string } | null; _id: string },
  locale?: string,
): string {
  const id = venue.slug?.current || venue._id
  return locale ? `/${locale}/program/venues/${id}` : `/program/venues/${id}`
}

export function artistHref(
  artist: { slug?: { current: string } | null; _id: string },
  locale?: string,
): string {
  const id = artist.slug?.current || artist._id
  return locale ? `/${locale}/program/artists/${id}` : `/program/artists/${id}`
}
