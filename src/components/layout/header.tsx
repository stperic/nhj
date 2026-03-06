'use client'

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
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
  const [compact, setCompact] = useState(false)
  const aboutRef = useRef<HTMLDivElement>(null)
  const aboutTimeoutRef = useRef<ReturnType<typeof setTimeout>>(null)
  const headerRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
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
    let ticking = false
    function handleScroll() {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20)
          ticking = false
        })
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Clean up aboutTimeoutRef on unmount
  useEffect(() => {
    return () => {
      if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current)
    }
  }, [])

  // Auto-detect when nav or right zone overlaps the centered logo
  // Auto-detect when nav overlaps the centered logo.
  // Desktop row is always in flow (visibility:hidden when compact) so measurements stay stable.
  // Hysteresis prevents oscillation at the threshold.
  useEffect(() => {
    const LG = 1024
    let isCompact = false

    function checkOverlap() {
      if (window.innerWidth < LG) {
        if (isCompact) { isCompact = false; setCompact(false) }
        return
      }
      const nav = navRef.current
      const logo = logoRef.current
      const right = rightRef.current
      if (!nav || !logo || !right) return

      const navRect = nav.getBoundingClientRect()
      const logoRect = logo.getBoundingClientRect()
      const rightRect = right.getBoundingClientRect()

      const gap = isCompact ? 48 : 16 // hysteresis: wider gap to exit compact
      const overlaps = navRect.right + gap > logoRect.left || logoRect.right + gap > rightRect.left

      if (overlaps && !isCompact) {
        isCompact = true
        setCompact(true)
      } else if (!overlaps && isCompact) {
        isCompact = false
        setCompact(false)
      }
    }

    checkOverlap()
    window.addEventListener('resize', checkOverlap)
    return () => window.removeEventListener('resize', checkOverlap)
  }, [])

  const handleAboutEnter = () => {
    if (aboutTimeoutRef.current) clearTimeout(aboutTimeoutRef.current)
    setAboutOpen(true)
  }

  const handleAboutLeave = () => {
    aboutTimeoutRef.current = setTimeout(() => setAboutOpen(false), 150)
  }

  const navItems = useMemo(() => navKeys.map((item) => ({
    key: item.key,
    href: item.href as '/',
    label: tNav(item.key),
    hasDropdown: 'hasDropdown' in item && item.hasDropdown,
  })), [tNav])

  const aboutItems = useMemo(() => aboutSubItems.map((item) => ({
    key: item.key,
    href: item.href as '/',
    label: tNav(item.key),
  })), [tNav])

  const mobileNavItems = useMemo(() => {
    const items = navKeys.flatMap((item) => {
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
    items.push({ label: tNav('contact'), href: '/contact' as typeof items[0]['href'] })
    return items
  }, [tNav])

  // Style helpers based on scroll state
  const linkClass = useMemo(() => cn(
    'font-body text-[15px] font-bold transition-colors',
    scrolled
      ? isDark
        ? 'text-primary-500 hover:text-accent-300'
        : 'text-primary-800 hover:text-accent-600'
      : 'text-white drop-shadow-md hover:text-accent-300'
  ), [scrolled, isDark])

  // Memoize icon classes to avoid recalculation
  const iconClass = useMemo(() => cn(
    scrolled
      ? 'text-primary-600 hover:text-accent-600'
      : 'text-white drop-shadow-md hover:text-accent-300'
  ), [scrolled])

  return (
    <>
      <header
        ref={headerRef}
        style={{ top: bannerHeight }}
        className={cn(
          'fixed z-30 w-full left-0 transition-all duration-300',
          scrolled
            ? isDark ? 'bg-primary-950 shadow-md' : 'bg-white shadow-md'
            : 'bg-transparent'
        )}
      >
        {/* Scrim gradient for readability over hero images */}
        <div
          className={cn(
            'absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/60 via-black/30 to-transparent pointer-events-none transition-opacity duration-300',
            scrolled ? 'opacity-0' : 'opacity-100'
          )}
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Mobile header: logo centered, lang+hamburger right */}
          <div className={cn('flex h-20 items-center', compact ? '' : 'lg:hidden')}>
            <div className="w-20" /> {/* Spacer to balance right side */}
            <div className="flex flex-1 justify-center">
              <Link href="/" aria-label="North Hatley Jazz Festival — Home">
                <Logo
                  variant={scrolled ? (isDark ? 'dark-color' : 'color') : 'white'}
                  className={cn(
                    'transition-all duration-300',
                    scrolled ? 'w-[75px] lg:w-[85px]' : 'w-[120px] lg:w-[160px]'
                  )}
                />
              </Link>
            </div>
            <div className="flex items-center gap-1">
              <DarkModeToggle iconClassName={iconClass} />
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

          {/* Desktop header — always in flow for overlap measurement; invisible when compact */}
          <div
            className={cn(
              'h-20 justify-between items-center transition-[padding] duration-300',
              compact ? 'invisible hidden lg:flex' : 'hidden lg:flex',
            )}
            aria-hidden={compact || undefined}
            style={{ paddingTop: scrolled ? '0px' : '2rem' }}
          >

            {/* Center: Logo (absolute for true centering) */}
            <div
              ref={logoRef}
              className="absolute left-1/2 z-10 transition-[top] duration-300 will-change-[top]"
              style={{ top: scrolled ? '50%' : '3.5rem', translate: '-50% -50%' }}
            >
              <Link href="/" aria-label="North Hatley Jazz Festival — Home">
                <Logo
                  variant={scrolled ? (isDark ? 'dark-color' : 'color') : 'white'}
                  className={cn(
                    'transition-all duration-300',
                    scrolled ? 'w-[75px] lg:w-[85px]' : 'w-[120px] lg:w-[160px]'
                  )}
                />
              </Link>
            </div>

            {/* Left zone: All nav items */}
            <nav ref={navRef} className="flex items-center gap-6" aria-label="Main navigation">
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
                      onClick={() => setAboutOpen((v) => !v)}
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
                            ? isDark
                              ? 'bg-primary-900 border border-primary-700'
                              : 'bg-white border border-primary-100'
                            : 'bg-primary-900/95'
                        )}>
                          {aboutItems.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className={cn(
                                'block px-4 py-2.5 text-sm font-bold transition-colors',
                                scrolled
                                  ? isDark
                                    ? 'text-primary-500 hover:bg-primary-800 hover:text-accent-300'
                                    : 'text-primary-700 hover:bg-primary-50 hover:text-accent-600'
                                  : 'text-white hover:bg-primary-800 hover:text-accent-300'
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
            <div ref={rightRef} className="flex items-center gap-4">
              <SocialIcons iconClassName={iconClass} />
              <DarkModeToggle iconClassName={iconClass} />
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
