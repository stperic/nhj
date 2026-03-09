import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Logo } from './logo'
import { SocialIcons } from '@/components/shared/social-icons'
import { RssIcon } from '@/components/icons'
import { FooterNewsletter } from './footer-newsletter'
import { getSiteSettings } from '@/sanity/fetchers'

const linksCol1 = [
  { key: 'news', href: '/news' },
  { key: 'program', href: '/program' },
  { key: 'gallery', href: '/gallery' },
  { key: 'getInvolved', href: '/get-involved' },
] as const

const linksCol2 = [
  { key: 'festival', href: '/about/festival' },
  { key: 'team', href: '/about/team' },
  { key: 'visit', href: '/about/visit' },
] as const

const linksCol3 = [
  { key: 'mediaKit', href: '/about/media-kit' },
] as const

export async function Footer() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const tNav = await getTranslations('nav')
  const tFooter = await getTranslations('footer')
  const settings = await getSiteSettings()
  const subscribeUrl = locale === 'fr'
    ? settings?.subscribeUrl_fr
    : settings?.subscribeUrl_en
  const rssHref = locale === 'fr' ? '/feed.xml' : '/en/feed.xml'

  return (
    <footer className="border-t border-primary-100 bg-white text-primary-800">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* ── Mobile / Tablet layout (below lg) ── */}
        <div className="lg:hidden">
          {/* Logo centered */}
          <div className="mb-8 flex justify-center">
            <Link href="/" aria-label="North Hatley Jazz Festival — Home">
              <span className="nhj-logo-color"><Logo variant="color" shape="circle" size="footer" /></span>
              <span className="nhj-logo-white hidden"><Logo variant="dark-color" shape="circle" size="footer" /></span>
            </Link>
          </div>

          {/* Links — 3 columns, centered */}
          <div className="mb-8 text-center">
            <h3 className="font-heading mb-4 text-sm font-semibold uppercase tracking-wider text-primary-900">
              {tFooter('quickLinks')}
            </h3>
            <div className="flex justify-center gap-8 sm:gap-12">
              <ul className="space-y-2">
                {linksCol1.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href as '/'}
                      className="font-body text-sm text-primary-500 transition-colors hover:text-accent-600"
                    >
                      {tNav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {linksCol2.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href as '/'}
                      className="font-body text-sm text-primary-500 transition-colors hover:text-accent-600"
                    >
                      {tNav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {linksCol3.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href as '/'}
                      className="font-body text-sm text-primary-500 transition-colors hover:text-accent-600"
                    >
                      {tNav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact + Follow + Newsletter — side by side on tablet, stacked on mobile */}
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 sm:text-left">
            <div>
              <h3 className="font-heading mb-3 text-sm font-semibold uppercase tracking-wider text-primary-900">
                {tFooter('followUs')}
              </h3>
              <div className="mb-3 flex justify-center sm:justify-start">
                <SocialIcons iconClassName="text-primary-500 hover:text-accent-600" />
              </div>
              <div className="mb-5">
                <a href={rssHref} aria-label="RSS" className="inline-flex items-center gap-1.5 text-primary-500 transition-colors hover:text-accent-600">
                  <RssIcon />
                  <span className="font-body text-xs">RSS</span>
                </a>
              </div>
              <Link
                href={'/contact' as '/'}
                className="inline-flex items-center rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
              >
                {tFooter('contactUs')}
              </Link>
            </div>
            <FooterNewsletter subscribeUrl={subscribeUrl} />
          </div>
        </div>

        {/* ── Desktop layout (lg+) ── */}
        <div className="hidden lg:grid lg:grid-cols-[220px_1fr_1fr_1fr] [&>div]:lg:px-8 [&>div:first-child]:lg:pl-0 [&>div:last-child]:lg:pr-0 [&>div:not(:first-child)]:lg:border-l [&>div:not(:first-child)]:lg:border-primary-200">

          {/* Col 1: Logo */}
          <div className="flex items-center justify-center self-center">
            <Link href="/" aria-label="North Hatley Jazz Festival — Home">
              <span className="nhj-logo-color"><Logo variant="color" shape="circle" size="footer" /></span>
              <span className="nhj-logo-white hidden"><Logo variant="dark-color" shape="circle" size="footer" /></span>
            </Link>
          </div>

          {/* Col 2: Quick Links — two sub-columns */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold uppercase tracking-wider text-primary-900">
              {tFooter('quickLinks')}
            </h3>
            <div className="flex gap-10">
              <ul className="space-y-2.5">
                {[...linksCol1].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href as '/'}
                      className="font-body text-sm text-primary-500 transition-colors hover:text-accent-600"
                    >
                      {tNav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2.5">
                {[...linksCol2, ...linksCol3].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href as '/'}
                      className="font-body text-sm text-primary-500 transition-colors hover:text-accent-600"
                    >
                      {tNav(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3: Social + Contact */}
          <div className="flex flex-col">
            <h3 className="font-heading mb-4 text-sm font-semibold uppercase tracking-wider text-primary-900">
              {tFooter('followUs')}
            </h3>
            <div className="mb-3">
              <SocialIcons iconClassName="text-primary-500 hover:text-accent-600" />
            </div>
            <a href={rssHref} aria-label="RSS" className="mb-6 inline-flex items-center gap-1.5 text-primary-500 transition-colors hover:text-accent-600">
              <RssIcon />
              <span className="font-body text-xs">RSS</span>
            </a>
            <Link
              href={'/contact' as '/'}
              className="mt-auto self-start inline-flex items-center rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
            >
              {tFooter('contactUs')}
            </Link>
          </div>

          {/* Col 4: Newsletter */}
          <FooterNewsletter subscribeUrl={subscribeUrl} />

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-100">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-3 px-4 py-5 text-center sm:px-6 md:grid md:grid-cols-3 md:gap-4 md:text-left lg:px-8">
          <p className="font-body text-xs text-primary-400">
            {tFooter('copyright', { year: new Date().getFullYear() })}
            {process.env.NEXT_PUBLIC_BUILD_HASH && (
              <span className="ml-2 text-primary-300">
                {process.env.NEXT_PUBLIC_BUILD_HASH}
                {process.env.NEXT_PUBLIC_BUILD_TIME && ` · ${new Date(process.env.NEXT_PUBLIC_BUILD_TIME).toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' })}`}
              </span>
            )}
          </p>
          <span className="font-body text-xs text-primary-400 md:text-center">
            {locale === 'fr' ? 'Créé par' : 'Created by'}{' '}
            <a
              href="https://genwork.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent-600"
            >
              gen|work
            </a>
          </span>
          <div className="flex gap-4 md:justify-end">
            <Link
              href={'/privacy' as '/'}
              className="font-body text-xs text-primary-400 transition-colors hover:text-accent-600"
            >
              {tFooter('privacyPolicy')}
            </Link>
            <Link
              href={'/accessibility' as '/'}
              className="font-body text-xs text-primary-400 transition-colors hover:text-accent-600"
            >
              {tFooter('accessibilityStatement')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
