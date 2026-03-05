import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Logo } from './logo'
import { SocialIcons } from '@/components/shared/social-icons'
import { FooterNewsletter } from './footer-newsletter'
import { getSiteSettings } from '@/sanity/fetchers'

const currentYear = new Date().getFullYear()

const linksCol1 = [
  { key: 'news', href: '/news' },
  { key: 'program', href: '/program' },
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

  return (
    <footer className="border-t border-primary-100 bg-white text-primary-800">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* ── Mobile / Tablet layout (below lg) ── */}
        <div className="lg:hidden">
          {/* Logo centered */}
          <div className="mb-8 flex justify-center">
            <Link href="/" aria-label="North Hatley Jazz Festival — Home">
              <span className="nhj-logo-color"><Logo variant="color" className="w-[190px] lg:w-[253px]" /></span>
              <span className="nhj-logo-white hidden"><Logo variant="white" className="w-[190px] lg:w-[253px]" /></span>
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
                {tFooter('contactUs')}
              </h3>
              <p className="font-body mb-5 text-sm text-primary-500">
                <a
                  href="mailto:info@northhatleyjazz.ca"
                  className="transition-colors hover:text-accent-600"
                >
                  info@northhatleyjazz.ca
                </a>
              </p>
              <h3 className="font-heading mb-3 text-sm font-semibold uppercase tracking-wider text-primary-900">
                {tFooter('followUs')}
              </h3>
              <div className="flex justify-center sm:justify-start">
                <SocialIcons iconClassName="text-primary-500 hover:text-accent-600" />
              </div>
            </div>
            <FooterNewsletter subscribeUrl={subscribeUrl} />
          </div>
        </div>

        {/* ── Desktop layout (lg+) ── */}
        <div className="hidden lg:grid lg:grid-cols-[180px_1fr_1fr_1fr] lg:divide-x lg:divide-primary-200 [&>div]:lg:px-8 [&>div:first-child]:lg:pl-0 [&>div:last-child]:lg:pr-0">

          {/* Col 1: Logo */}
          <div className="flex items-center justify-center self-center">
            <Link href="/" aria-label="North Hatley Jazz Festival — Home">
              <span className="nhj-logo-color"><Logo variant="color" className="w-[190px] lg:w-[253px]" /></span>
              <span className="nhj-logo-white hidden"><Logo variant="white" className="w-[190px] lg:w-[253px]" /></span>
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

          {/* Col 3: Contact + Social */}
          <div>
            <h3 className="font-heading mb-4 text-sm font-semibold uppercase tracking-wider text-primary-900">
              {tFooter('contactUs')}
            </h3>
            <p className="font-body mb-6 text-sm text-primary-500">
              <a
                href="mailto:info@northhatleyjazz.ca"
                className="transition-colors hover:text-accent-600"
              >
                info@northhatleyjazz.ca
              </a>
            </p>
            <h3 className="font-heading mb-4 text-sm font-semibold uppercase tracking-wider text-primary-900">
              {tFooter('followUs')}
            </h3>
            <SocialIcons iconClassName="text-primary-500 hover:text-accent-600" />
          </div>

          {/* Col 4: Newsletter */}
          <FooterNewsletter subscribeUrl={subscribeUrl} />

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-100">
        <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="font-body text-center text-xs text-primary-400">
            {tFooter('copyright', { year: currentYear })}
          </p>
        </div>
      </div>
    </footer>
  )
}
