'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { Logo } from './logo'
import { LanguageSwitcher } from './language-switcher'
import { MobileMenu } from './mobile-menu'
import { SocialIcons } from '@/components/shared/social-icons'
import { useAnnouncementBanner } from './announcement-context'

const aboutSubItems = [
  { key: 'festival', href: '/about/festival' },
  { key: 'team', href: '/about/team' },
  { key: 'visit', href: '/about/visit' },
  { key: 'mediaKit', href: '/about/media-kit' },
] as const

const navKeys = [
  { key: 'news', href: '/news' },
  { key: 'program', href: '/program' },
  { key: 'getInvolved', href: '/get-involved' },
  { key: 'about', href: '/about/festival', hasDropdown: true },
] as const

function HamburgerIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

function HeaderWrapper() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const aboutRef = useRef<HTMLDivElement>(null)
  const aboutTimeoutRef = useRef<ReturnType<typeof setTimeout>>(null)
  const headerRef = useRef<HTMLElement>(null)
  const { height: bannerHeight } = useAnnouncementBanner()

  const updateScrollOffset = useCallback(() => {
    const headerH = headerRef.current?.offsetHeight ?? 0
    document.documentElement.style.setProperty(
      '--scroll-offset',
      `${bannerHeight + headerH}px`
    )
  }, [bannerHeight])

  useEffect(() => {
    updateScrollOffset()
    window.addEventListener('resize', updateScrollOffset)
    return () => window.removeEventListener('resize', updateScrollOffset)
  }, [updateScrollOffset])
  const tNav = useTranslations('nav')
  const tA11y = useTranslations('a11y')

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleAboutEnter = () => {
    if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current)
    setAboutOpen(true)
  }

  const handleAboutLeave = () => {
    aboutTimeoutRef.current = setTimeout(() => setAboutOpen(false), 150)
  }

  const navItems = navKeys.map((item) => ({
    key: item.key,
    href: item.href as '/',
    label: tNav(item.key),
    hasDropdown: 'hasDropdown' in item && item.hasDropdown,
  }))

  const aboutItems = aboutSubItems.map((item) => ({
    key: item.key,
    href: item.href as '/',
    label: tNav(item.key),
  }))

  const mobileNavItems = navKeys.flatMap((item) => {
    if ('hasDropdown' in item && item.hasDropdown) {
      return [{
        label: tNav(item.key),
        href: item.href,
        children: aboutSubItems.map((sub) => ({
          label: tNav(sub.key),
          href: sub.href,
        })),
      }]
    }
    return [{ label: tNav(item.key), href: item.href }]
  })

  return (
    <>
      <header
        ref={headerRef}
        style={{ top: bannerHeight }}
        className={cn(
          'fixed z-30 w-full left-0 transition-all duration-300',
          scrolled
            ? 'glass shadow-lg'
            : 'bg-transparent'
        )}
      >
        {/* Scrim gradient for readability over hero images */}
        {!scrolled && (
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/60 via-black/30 to-transparent pointer-events-none" />
        )}
        {/* Half-oval bump behind logo — desktop only */}
        {scrolled && (
          <div className="hidden lg:block absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full w-40 h-10 overflow-hidden pointer-events-none">
            <div className="w-40 h-20 rounded-[50%] glass -mt-10" />
          </div>
        )}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Mobile header: logo centered, lang+hamburger right */}
          <div className="flex h-16 items-center lg:hidden">
            <div className="w-20" /> {/* Spacer to balance right side */}
            <div className="flex flex-1 justify-center">
              <Link href="/" aria-label="North Hatley Jazz Festival — Home">
                <Logo variant="white" />
              </Link>
            </div>
            <div className="flex items-center gap-1">
              <LanguageSwitcher />
              <button
                onClick={() => setMenuOpen(true)}
                aria-label={tA11y('openMenu')}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-white drop-shadow-md transition-colors hover:bg-white/10"
              >
                <HamburgerIcon />
              </button>
            </div>
          </div>

          {/* Desktop header */}
          <div className="hidden lg:flex h-20 items-start justify-between pt-5">

            {/* Center: Logo (absolute for true centering) */}
            <div className="absolute left-1/2 -translate-x-1/2 -mt-8 z-10">
              <Link href="/" aria-label="North Hatley Jazz Festival — Home">
                <Logo variant="white" />
              </Link>
            </div>

            {/* Left zone: All nav items */}
            <nav className="flex items-center gap-6" aria-label="Main navigation">
              {navItems.map((item) =>
                item.hasDropdown ? (
                  <div
                    key={item.href}
                    ref={aboutRef}
                    className="relative"
                    onMouseEnter={handleAboutEnter}
                    onMouseLeave={handleAboutLeave}
                  >
                    <button
                      className={cn(
                        'font-body flex items-center gap-1 text-sm font-medium transition-colors',
                        scrolled
                          ? 'text-surface hover:text-accent-300'
                          : 'text-white drop-shadow-md hover:text-accent-300'
                      )}
                      aria-expanded={aboutOpen}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <ChevronDownIcon className={cn('transition-transform', aboutOpen && 'rotate-180')} />
                    </button>

                    {/* Dropdown panel */}
                    {aboutOpen && (
                      <div className="absolute left-0 top-full pt-2">
                        <div className="min-w-48 rounded-lg bg-primary-900/95 py-2 shadow-xl backdrop-blur-sm">
                          {aboutItems.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className="block px-4 py-2.5 text-sm text-surface/90 transition-colors hover:bg-primary-800 hover:text-accent-300"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'font-body text-sm font-medium transition-colors',
                      scrolled
                        ? 'text-surface hover:text-accent-300'
                        : 'text-white drop-shadow-md hover:text-accent-300'
                    )}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Right zone: Social icons + language */}
            <div className="flex items-center gap-4">
              <SocialIcons
                iconClassName={cn(
                  scrolled
                    ? 'text-surface hover:text-accent-300'
                    : 'text-white drop-shadow-md hover:text-accent-300'
                )}
              />
              <div className="ml-2">
                <LanguageSwitcher />
              </div>
            </div>

          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navItems={mobileNavItems}
        closeLabel={tA11y('closeMenu')}
      />
    </>
  )
}

export default HeaderWrapper
