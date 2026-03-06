'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { Logo } from './logo'
import { LanguageSwitcher } from './language-switcher'
import { MobileMenu } from './mobile-menu'
import { SocialIcons } from '@/components/shared/social-icons'
import { HamburgerIcon, ChevronDownIcon } from '@/components/icons'
import { DarkModeToggle, useDarkMode } from './dark-mode-toggle'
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

function HeaderWrapper() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const aboutRef = useRef<HTMLDivElement>(null)
  const aboutTimeoutRef = useRef<ReturnType<typeof setTimeout>>(null)
  const headerRef = useRef<HTMLElement>(null)
  const { height: bannerHeight } = useAnnouncementBanner()
  const isDark = useDarkMode()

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

  // Style helpers based on scroll state
  const linkClass = cn(
    'font-body text-sm font-bold transition-colors',
    scrolled
      ? 'text-primary-800 hover:text-accent-600'
      : 'text-white drop-shadow-md hover:text-accent-300'
  )

  return (
    <>
      <header
        ref={headerRef}
        style={{
          top: bannerHeight,
          backgroundColor: scrolled
            ? isDark ? 'var(--color-primary-950)' : '#ffffff'
            : 'transparent',
        }}
        className={cn(
          'fixed z-30 w-full left-0 transition-[background-color,box-shadow] duration-500 ease-in-out',
          scrolled && 'shadow-md'
        )}
      >
        {/* Scrim gradient for readability over hero images */}
        {!scrolled && (
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/60 via-black/30 to-transparent pointer-events-none" />
        )}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Mobile header: logo centered, lang+hamburger right */}
          <div className="flex h-16 items-center lg:hidden">
            <div className="w-20" /> {/* Spacer to balance right side */}
            <div className="flex flex-1 justify-center">
              <Link href="/" aria-label="North Hatley Jazz Festival — Home">
                <Logo
                  variant={scrolled && !isDark ? 'color' : 'white'}
                  className={scrolled ? 'w-[100px] lg:w-[120px]' : undefined}
                />
              </Link>
            </div>
            <div className="flex items-center gap-1">
              <DarkModeToggle
                iconClassName={cn(
                  scrolled
                    ? 'text-primary-600 hover:text-accent-600'
                    : 'text-white drop-shadow-md hover:text-accent-300'
                )}
              />
              <LanguageSwitcher scrolled={scrolled} />
              <button
                onClick={() => setMenuOpen(true)}
                aria-label={tA11y('openMenu')}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full transition-colors',
                  scrolled
                    ? 'text-primary-800 hover:bg-primary-100'
                    : 'text-white drop-shadow-md hover:bg-white/10'
                )}
              >
                <HamburgerIcon />
              </button>
            </div>
          </div>

          {/* Desktop header */}
          <div className={cn(
            'hidden lg:flex h-20 justify-between transition-all duration-300',
            scrolled ? 'items-center' : 'items-start pt-5'
          )}>

            {/* Center: Logo (absolute for true centering) */}
            <div className={cn(
              'absolute left-1/2 -translate-x-1/2 z-10 transition-all duration-300',
              scrolled ? 'top-1/2 -translate-y-1/2' : '-mt-8'
            )}>
              <Link href="/" aria-label="North Hatley Jazz Festival — Home">
                <Logo
                  variant={scrolled && !isDark ? 'color' : 'white'}
                  className={scrolled ? 'w-[120px] lg:w-[140px]' : undefined}
                />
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
                      className={cn(linkClass, 'flex items-center gap-1 whitespace-nowrap')}
                      aria-expanded={aboutOpen}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <ChevronDownIcon className={cn('transition-transform', aboutOpen && 'rotate-180')} />
                    </button>

                    {/* Dropdown panel — vertical, above logo */}
                    {aboutOpen && (
                      <div className="absolute left-0 top-full z-20 pt-2">
                        <div className={cn(
                          'min-w-48 rounded-lg py-2 shadow-xl backdrop-blur-sm',
                          scrolled
                            ? 'bg-white border border-primary-100'
                            : 'bg-primary-900/95'
                        )}>
                          {aboutItems.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={cn(
                                'block px-4 py-2.5 text-sm font-bold transition-colors',
                                scrolled
                                  ? 'text-primary-700 hover:bg-primary-50 hover:text-accent-600'
                                  : 'text-primary-100 hover:bg-primary-800 hover:text-accent-300'
                              )}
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
                    className={linkClass}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* Right zone: Social icons + dark mode + language */}
            <div className="flex items-center gap-4">
              <SocialIcons
                iconClassName={cn(
                  scrolled
                    ? 'text-primary-600 hover:text-accent-600'
                    : 'text-white drop-shadow-md hover:text-accent-300'
                )}
              />
              <DarkModeToggle
                iconClassName={cn(
                  scrolled
                    ? 'text-primary-600 hover:text-accent-600'
                    : 'text-white drop-shadow-md hover:text-accent-300'
                )}
              />
              <div className="ml-2">
                <LanguageSwitcher scrolled={scrolled} />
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
