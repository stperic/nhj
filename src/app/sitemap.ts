import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/metadata'
import { getAllNewsArticles, getProgramPageData, getArchivedEditions, getCurrentEditionVenues, getCurrentEditionArtists } from '@/sanity/fetchers'

const staticRoutes = [
  '',
  '/about/festival',
  '/about/team',
  '/about/visit',
  '/about/media-kit',
  '/news',
  '/program',
  '/program/venues',
  '/program/artists',
  '/program/archives',
  '/gallery',
  '/partners',
  '/get-involved',
  '/contact',
  '/privacy',
  '/accessibility',
]

function makeEntry(path: string, lastModified: Date): MetadataRoute.Sitemap[number] {
  return {
    url: `${BASE_URL}/fr${path}`,
    lastModified,
    alternates: {
      languages: {
        fr: `${BASE_URL}/fr${path}`,
        en: `${BASE_URL}/en${path}`,
      },
    },
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()

  const [newsArticles, programData, archivedEditions, venuesData, artistsData] = await Promise.all([
    getAllNewsArticles(),
    getProgramPageData(),
    getArchivedEditions(),
    getCurrentEditionVenues(),
    getCurrentEditionArtists(),
  ])

  const newsRoutes = newsArticles
    .filter((a) => a.slug?.current)
    .map((a) => `/news/${a.slug.current}`)

  const eventRoutes = programData.events
    .filter((e) => e.slug?.current)
    .map((e) => `/program/${e.slug.current}`)

  const venueRoutes = venuesData.venues
    .flatMap((v) => v.slug?.current ? [`/program/venues/${v.slug.current}`] : [])

  const artistRoutes = artistsData.artists
    .flatMap((a) => a.slug?.current ? [`/program/artists/${a.slug.current}`] : [])

  const archiveRoutes = archivedEditions.map(
    (e) => `/program/archives/${e.year}`
  )

  return [
    ...staticRoutes.map((path) => makeEntry(path, now)),
    ...newsRoutes.map((path) => makeEntry(path, now)),
    ...eventRoutes.map((path) => makeEntry(path, now)),
    ...venueRoutes.map((path) => makeEntry(path, now)),
    ...artistRoutes.map((path) => makeEntry(path, now)),
    ...archiveRoutes.map((path) => makeEntry(path, now)),
  ]
}
