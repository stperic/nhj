import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/metadata'
import { getAllEditionYears } from '@/data/editions'
import { getAllNewsArticles, getProgramPageData } from '@/sanity/fetchers'

const staticRoutes = [
  '',
  '/about/festival',
  '/about/team',
  '/about/visit',
  '/about/media-kit',
  '/news',
  '/program',
  '/program/archives',
  '/gallery',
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

  const archiveYearRoutes = getAllEditionYears().map(
    (year) => `/program/archives/${year}`
  )

  const allStaticRoutes = [...staticRoutes, ...archiveYearRoutes]

  const [newsArticles, programData] = await Promise.all([
    getAllNewsArticles(),
    getProgramPageData(),
  ])

  const newsRoutes = newsArticles
    .filter((a) => a.slug?.current)
    .map((a) => `/news/${a.slug.current}`)

  const eventRoutes = programData.events
    .filter((e) => e.slug?.current)
    .map((e) => `/program/${e.slug.current}`)

  return [
    ...allStaticRoutes.map((path) => makeEntry(path, now)),
    ...newsRoutes.map((path) => makeEntry(path, now)),
    ...eventRoutes.map((path) => makeEntry(path, now)),
  ]
}
