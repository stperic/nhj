import type { Metadata } from 'next'

export const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://northhatleyjazz.ca'

const OG_IMAGE_PATH = '/images/logos/main-logo-colored/jazz-main-color-logo.jpg'

export function createMetadata({
  title,
  description,
  path = '',
  locale = 'fr',
  ogImage,
}: {
  title: string
  description: string
  path?: string
  locale?: string
  ogImage?: string
}): Metadata {
  const url = `${BASE_URL}/${locale}${path}`
  const image = ogImage || `${BASE_URL}${OG_IMAGE_PATH}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fr: `${BASE_URL}/fr${path}`,
        en: `${BASE_URL}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Festival de Jazz de North Hatley',
      locale: locale === 'fr' ? 'fr_CA' : 'en_CA',
      alternateLocale: locale === 'fr' ? 'en_CA' : 'fr_CA',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: 'Festival de Jazz de North Hatley' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}
