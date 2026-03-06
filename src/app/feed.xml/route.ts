import { getAllNewsArticles } from '@/sanity/fetchers'
import { BASE_URL } from '@/lib/metadata'

export const revalidate = 3600

export async function GET() {
  return buildFeed('fr')
}

export async function buildFeed(locale: 'en' | 'fr') {
  const articles = await getAllNewsArticles()

  const channelTitle =
    locale === 'fr'
      ? 'Festival de Jazz de North Hatley'
      : 'North Hatley Jazz Festival'
  const channelDescription =
    locale === 'fr'
      ? 'Les dernières nouvelles du Festival de Jazz de North Hatley'
      : 'Latest news from the North Hatley Jazz Festival'
  const channelLang = locale === 'fr' ? 'fr-CA' : 'en-CA'
  const feedPath = locale === 'fr' ? '/feed.xml' : '/en/feed.xml'

  const items = articles
    .filter((a) => a.slug?.current && a.publishedAt)
    .slice(0, 20)
    .map((article) => {
      const title =
        locale === 'fr'
          ? article.title_fr || article.title_en
          : article.title_en || article.title_fr
      const description =
        locale === 'fr'
          ? article.excerpt_fr || article.excerpt_en || ''
          : article.excerpt_en || article.excerpt_fr || ''
      const link = `${BASE_URL}/${locale}/news/${article.slug!.current}`
      const pubDate = new Date(article.publishedAt!).toUTCString()
      return `    <item>
      <title><![CDATA[${title}]]></title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description><![CDATA[${description}]]></description>
      <pubDate>${pubDate}</pubDate>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${channelTitle}</title>
    <link>${BASE_URL}/${locale}</link>
    <description>${channelDescription}</description>
    <language>${channelLang}</language>
    <atom:link href="${BASE_URL}${feedPath}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
