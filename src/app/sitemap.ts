import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/metadata'
import { getAllEditionYears } from '@/data/editions'

const staticRoutes = [
  '',
  '/about/festival',
  '/about/team',
  '/about/visit',
  '/about/media-kit',
  '/news',
  '/program',
  '/program/archives',
  '/get-involved',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const archiveYearRoutes = getAllEditionYears().map(
    (year) => `/program/archives/${year}`
  )

  const allRoutes = [...staticRoutes, ...archiveYearRoutes]

  return allRoutes.map((path) => ({
    url: `${BASE_URL}/fr${path}`,
    lastModified: new Date(),
    alternates: {
      languages: {
        fr: `${BASE_URL}/fr${path}`,
        en: `${BASE_URL}/en${path}`,
      },
    },
  }))
}
