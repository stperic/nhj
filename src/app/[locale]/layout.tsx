import type { Metadata } from 'next'
import { NextIntlClientProvider, hasLocale } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { cookies, draftMode } from 'next/headers'
import { VisualEditing } from 'next-sanity/visual-editing'
import { routing } from '@/i18n/routing'
import { montserrat } from '@/lib/fonts'
import { BASE_URL } from '@/lib/metadata'
import { SanityLive } from '@/sanity/live'
import { DisableDraftMode } from '@/components/sanity/disable-draft-mode'
import { AnnouncementBannerProvider } from '@/components/layout/announcement-context'
import { AnnouncementBanner } from '@/components/layout/announcement-banner'
import { ThemeProvider } from '@/components/layout/theme-provider'
import Header from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { getSiteSettings, getPromotedNews } from '@/sanity/fetchers'
import { urlFor } from '@/sanity/image'
import { localizedField } from '@/lib/localize'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { ChatToggle } from '@/components/chat/chat-toggle'
import { DARK_MODE_COOKIE, DARK_CSS } from '@/lib/dark-mode-css'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const isFr = locale === 'fr'

  return {
    title: {
      template: isFr
        ? '%s | Festival de Jazz de North Hatley'
        : '%s | North Hatley Jazz Festival',
      default: isFr
        ? 'Festival de Jazz de North Hatley'
        : 'North Hatley Jazz Festival',
    },
    description: isFr
      ? 'Festival de jazz annuel à North Hatley, Québec. Concerts, artistes et ambiance unique au bord du lac Massawippi.'
      : 'Annual jazz festival in North Hatley, Quebec. Concerts, artists, and a unique atmosphere on the shores of Lake Massawippi.',
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: '/fr',
        en: '/en',
      },
      types: {
        'application/rss+xml': isFr ? '/feed.xml' : '/en/feed.xml',
      },
    },
    openGraph: {
      siteName: 'Festival de Jazz de North Hatley',
      locale: isFr ? 'fr_CA' : 'en_CA',
      alternateLocale: isFr ? 'en_CA' : 'fr_CA',
      type: 'website',
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()
  const { isEnabled: isDraftMode } = await draftMode()
  const cookieStore = await cookies()
  const isDarkMode = cookieStore.get(DARK_MODE_COOKIE)?.value === 'true'
  const [siteSettings, promotedNews] = await Promise.all([
    getSiteSettings(),
    getPromotedNews(),
  ])

  const loc = locale as 'en' | 'fr'

  // Site-wide announcement takes priority over promoted news
  let bannerMessage: string | null = null
  let bannerLink: string | undefined
  let bannerColor: string | undefined
  let bannerTextColor: string | undefined

  if (siteSettings?.announcementEnabled) {
    bannerMessage = localizedField(siteSettings, 'announcement', loc)
    bannerLink = localizedField(siteSettings, 'announcementLink', loc)
    bannerColor = siteSettings.announcementColor
    bannerTextColor = siteSettings.announcementTextColor
  } else if (promotedNews) {
    const text = localizedField(promotedNews, 'bannerText', loc)
    bannerMessage = text || localizedField(promotedNews, 'title', loc)
    const slug = promotedNews.slug?.current
    if (slug) bannerLink = `/${loc}/news/${slug}`
    bannerColor = promotedNews.bannerColor
    bannerTextColor = promotedNews.bannerTextColor
  }

  return (
    <html lang={locale} className={isDarkMode ? 'dark' : undefined} suppressHydrationWarning>
      <head>
        <ThemeProvider slug={siteSettings?.theme} />
        {isDarkMode && (
          <style dangerouslySetInnerHTML={{ __html: DARK_CSS }} />
        )}
      </head>
      <body
        className={`${montserrat.variable} antialiased bg-surface text-primary-800`}
      >
        <NextIntlClientProvider messages={messages}>
          <AnnouncementBannerProvider>
            {bannerMessage && (
              <AnnouncementBanner
                message={bannerMessage}
                link={bannerLink}
                color={bannerColor}
                textColor={bannerTextColor}
              />
            )}
            <div className="bg-surface">
              <Header
                navbarItems={siteSettings?.navbarItems?.map((item) => item.key) ?? []}
                mobileMenuBgUrl={siteSettings?.mobileMenuBg?.asset ? urlFor(siteSettings.mobileMenuBg).url() : undefined}
                presentedBy={
                  siteSettings?.presentedByVisible && (siteSettings.presentedByLogoLight || siteSettings.presentedByLogoDark)
                    ? {
                        caption: localizedField(siteSettings, 'presentedByCaption', loc) || '',
                        logoLightUrl: siteSettings.presentedByLogoLight ? urlFor(siteSettings.presentedByLogoLight).height(200).url() : undefined,
                        logoDarkUrl: siteSettings.presentedByLogoDark ? urlFor(siteSettings.presentedByLogoDark).height(200).url() : undefined,
                      }
                    : undefined
                }
              />
              <main>{children}</main>
              <Footer />
            </div>
            <ChatToggle />
          </AnnouncementBannerProvider>
        </NextIntlClientProvider>
        <SpeedInsights />
        <SanityLive />
        {isDraftMode && (
          <>
            <VisualEditing />
            <DisableDraftMode />
          </>
        )}
      </body>
    </html>
  )
}
