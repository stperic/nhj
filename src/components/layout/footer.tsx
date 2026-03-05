import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Logo } from './logo'
import { SocialIcons } from '@/components/shared/social-icons'
import { FooterNewsletter } from './footer-newsletter'
import { getSiteSettings } from '@/sanity/fetchers'

const currentYear = new Date().getFullYear()

const quickLinks = [
  { key: 'news', href: '/news' },
  { key: 'program', href: '/program' },
  { key: 'getInvolved', href: '/get-involved' },
  { key: 'festival', href: '/about/festival' },
  { key: 'team', href: '/about/team' },
  { key: 'visit', href: '/about/visit' },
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
    <footer className="bg-primary-900 text-surface">
      {/* Main grid */}
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-primary-700 [&>div]:lg:pl-8 [&>div:first-child]:lg:pl-0">

          {/* Col 1: Logo + description */}
          <div>
            <Logo variant="white" />
          </div>

          {/* Col 2: Quick Links (two columns) */}
          <div>
            <h3 className="font-heading mb-4 text-base font-semibold text-accent-300">
              {tFooter('quickLinks')}
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href as '/'}
                    className="font-body text-sm text-surface/70 transition-colors hover:text-accent-300"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact + Follow */}
          <div className="space-y-6">
            <div>
              <h3 className="font-heading mb-4 text-base font-semibold text-accent-300">
                {tFooter('contactUs')}
              </h3>
              <p className="font-body text-sm text-surface/70">
                <a
                  href="mailto:info@northhatleyjazz.ca"
                  className="transition-colors hover:text-accent-300"
                >
                  info@northhatleyjazz.ca
                </a>
              </p>
            </div>
            <div>
              <h3 className="font-heading mb-4 text-base font-semibold text-accent-300">
                {tFooter('followUs')}
              </h3>
              <SocialIcons iconClassName="text-surface/70 hover:text-accent-300" />
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <FooterNewsletter subscribeUrl={subscribeUrl} />

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-700">
        <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="font-body text-center text-xs text-surface/50">
            {tFooter('copyright', { year: currentYear })}
          </p>
        </div>
      </div>
    </footer>
  )
}
