'use client'

import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'
import { Logo } from './logo'
import { LanguageSwitcher } from './language-switcher'
import { MobileMenu } from './mobile-menu'
import { SocialIcons } from '@/components/shared/social-icons'
import { HamburgerIcon } from '@/components/icons'
import { DarkModeToggle, useDarkMode } from './dark-mode-toggle'
import { useAnnouncementBanner } from './announcement-context'

// ── Types ──────────────────────────────────────────────

interface PresentedBy {
  caption: string
  logoLightUrl?: string
  logoDarkUrl?: string
}

interface HeaderProps {
  navbarItems?: string[]
  presentedBy?: PresentedBy
  mobileMenuBgUrl?: string
}

// ── Layout constants ──────────────────────────────────

const HEADER_HEIGHT = 'h-20'                               // 80px — bar height in both states
const LOGO_HERO_OFFSET = 'mt-1 sm:mt-6'                     // push logo below bar center in hero mode
const SCROLL_THRESHOLD = 20                                 // px scrolled before switching to compact mode
const PILL_LOGO_GAP = 24                                    // min px gap between pill links and center logo

const LOGO_SIZE = {
  hero: 'w-[90px] sm:w-[120px] lg:w-[160px]',
  scrolled: 'w-[80px]',
} as const

// ── Nav config ─────────────────────────────────────────

const navbarConfig: Record<string, { href: string; tKey: string }> = {
  program: { href: '/program', tKey: 'program' },
  news: { href: '/news', tKey: 'news' },
  partners: { href: '/partners', tKey: 'partners' },
  getInvolved: { href: '/get-involved', tKey: 'getInvolved' },
  festival: { href: '/about/festival', tKey: 'festival' },
  team: { href: '/about/team', tKey: 'team' },
  visit: { href: '/about/visit', tKey: 'visit' },
  mediaKit: { href: '/about/media-kit', tKey: 'mediaKit' },
  gallery: { href: '/gallery', tKey: 'gallery' },
  contact: { href: '/contact', tKey: 'contact' },
}

const slideOutNavItems = [
  { key: 'news', href: '/news' },
  { key: 'program', href: '/program' },
  { key: 'partners', href: '/partners' },
  { key: 'getInvolved', href: '/get-involved' },
  { key: 'gallery', href: '/gallery' },
  {
    key: 'about',
    href: '/about/festival',
    children: [
      { key: 'festival', href: '/about/festival' },
      { key: 'team', href: '/about/team' },
      { key: 'visit', href: '/about/visit' },
      { key: 'mediaKit', href: '/about/media-kit' },
    ],
  },
  { key: 'contact', href: '/contact' },
] as const

// ── Style helpers ──────────────────────────────────────

const heroOnly = (scrolled: boolean) =>
  scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'

function useHeaderStyles(scrolled: boolean, isDark: boolean) {
  return useMemo(() => {
    const s = scrolled
    const d = isDark
    return {
      header: s
        ? d ? 'bg-primary-950 shadow-md' : 'bg-white shadow-md'
        : 'bg-transparent',
      pill: s
        ? d ? 'bg-primary-900 shadow-md' : 'bg-white shadow-md'
        : 'bg-white/10 backdrop-blur-sm',
      hamburger: s
        ? d ? 'bg-primary-800 text-accent-300 hover:bg-primary-700' : 'bg-accent-500 text-white hover:bg-accent-600'
        : 'bg-white/20 text-white hover:bg-white/30',
      pillLink: s
        ? d ? 'text-primary-300 hover:bg-primary-800 hover:text-accent-300' : 'text-primary-700 hover:bg-primary-50 hover:text-accent-600'
        : 'text-white hover:bg-white/20',
      icon: s
        ? 'text-primary-600 hover:text-accent-600'
        : 'text-white drop-shadow-md hover:text-accent-300',
      divider: s
        ? d ? 'bg-primary-700' : 'bg-primary-200'
        : 'bg-white/20',
      logoVariant: (s ? (d ? 'dark-color' : 'color') : 'white') as 'white' | 'color' | 'dark-color',
    }
  }, [scrolled, isDark])
}

// ── Hooks ──────────────────────────────────────────────

function useScrollDetection() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let ticking = false
    function onScroll() {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > SCROLL_THRESHOLD)
          ticking = false
        })
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return scrolled
}

function useScrollOffset(
  headerRef: React.RefObject<HTMLElement | null>,
  bannerHeight: number
) {
  const update = useCallback(() => {
    const headerH = headerRef.current?.offsetHeight ?? 0
    document.documentElement.style.setProperty(
      '--scroll-offset',
      `${bannerHeight + headerH}px`
    )
  }, [headerRef, bannerHeight])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])
}

function usePillOverflow(
  pillRef: React.RefObject<HTMLDivElement | null>,
  logoRef: React.RefObject<HTMLDivElement | null>,
  itemCount: number
) {
  const [visibleCount, setVisibleCount] = useState(itemCount)

  useEffect(() => {
    if (itemCount === 0) return

    function calc() {
      const logo = logoRef.current
      const pill = pillRef.current
      if (!logo || !pill) return

      const logoLeft = logo.getBoundingClientRect().left
      const links = pill.querySelectorAll<HTMLElement>('[data-pill-link]')
      let fits = 0

      for (const link of links) {
        const wasHidden = link.hidden
        if (wasHidden) link.hidden = false
        const right = link.getBoundingClientRect().right
        if (wasHidden) link.hidden = true

        if (right + PILL_LOGO_GAP < logoLeft) {
          fits++
        } else {
          break
        }
      }
      setVisibleCount(fits)
    }

    let inner: number
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(calc)
    })
    window.addEventListener('resize', calc)
    return () => {
      cancelAnimationFrame(outer)
      cancelAnimationFrame(inner)
      window.removeEventListener('resize', calc)
    }
  }, [itemCount, logoRef, pillRef])

  return visibleCount
}

// ── Header ─────────────────────────────────────────────

function HeaderInner({ navbarItems = [], presentedBy, mobileMenuBgUrl }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const pillRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const { height: bannerHeight } = useAnnouncementBanner()
  const isDark = useDarkMode()
  const tNav = useTranslations('nav')
  const tA11y = useTranslations('a11y')

  const scrolled = useScrollDetection()
  const styles = useHeaderStyles(scrolled, isDark)
  useScrollOffset(headerRef, bannerHeight)

  const pillItems = useMemo(
    () => navbarItems
      .filter((key) => navbarConfig[key])
      .map((key) => ({
        key,
        href: navbarConfig[key].href,
        label: tNav(navbarConfig[key].tKey),
      })),
    [navbarItems, tNav]
  )

  const visibleCount = usePillOverflow(pillRef, logoRef, pillItems.length)

  const menuNavItems = useMemo(() =>
    slideOutNavItems.map((item) => {
      if ('children' in item && item.children) {
        return {
          label: tNav(item.key),
          href: item.href,
          children: item.children.map((sub) => ({
            label: tNav(sub.key),
            href: sub.href,
          })),
        }
      }
      return { label: tNav(item.key), href: item.href }
    }),
  [tNav])

  return (
    <>
      <header
        ref={headerRef}
        style={{ top: bannerHeight }}
        className={cn('fixed z-30 w-full left-0 transition-all duration-300', styles.header)}
      >
        {/* Scrim gradient — fades out when scrolled */}
        <div className={cn(
          'absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/60 via-black/30 to-transparent pointer-events-none transition-opacity duration-300',
          heroOnly(scrolled)
        )} />

        {/* ── CENTER: logo + scrolled presented-by ── */}
        <div
          ref={logoRef}
          className={cn(
            'absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center transition-all duration-300',
            scrolled ? 'mt-0' : LOGO_HERO_OFFSET
          )}
        >
          <Link href="/" aria-label="North Hatley Jazz Festival — Home">
            <Logo
              variant={styles.logoVariant}
              className={cn(
                'transition-all duration-300',
                scrolled ? LOGO_SIZE.scrolled : LOGO_SIZE.hero
              )}
            />
          </Link>
          {presentedBy && (
            <div className={cn(
              'flex items-center justify-center gap-1.5 transition-all duration-300',
              scrolled ? 'opacity-100 max-h-6' : 'opacity-0 max-h-0 overflow-hidden'
            )}>
              <span className="text-[10px] sm:text-xs font-medium text-primary-400 whitespace-nowrap">
                {presentedBy.caption}
              </span>
              {isDark
                ? presentedBy.logoLightUrl && <img src={presentedBy.logoLightUrl} alt="" className="h-3 sm:h-4" />
                : presentedBy.logoDarkUrl && <img src={presentedBy.logoDarkUrl} alt="" className="h-3 sm:h-4" />
              }
            </div>
          )}
        </div>

        {/* ── LEFT + RIGHT bar ── */}
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={cn('flex justify-between items-center', HEADER_HEIGHT)}>

            {/* ── LEFT: hamburger pill with quick-links ── */}
            <div
              ref={pillRef}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-1 py-1 transition-all duration-300',
                styles.pill
              )}
            >
              <button
                onClick={() => setMenuOpen(true)}
                aria-label={tA11y('openMenu')}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full transition-colors shrink-0',
                  styles.hamburger
                )}
              >
                <HamburgerIcon />
              </button>

              {pillItems.map((item, i) => (
                <Link
                  key={item.key}
                  data-pill-link
                  href={item.href as '/'}
                  hidden={i >= visibleCount}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap',
                    styles.pillLink
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* ── RIGHT: dark mode, social (sm+), language ── */}
            <div className="flex items-center gap-3 relative">
              <DarkModeToggle iconClassName={cn('hidden md:block', styles.icon)} className="hidden md:block" />
              <div className={cn('hidden md:block w-px h-5 transition-colors', styles.divider)} />
              <SocialIcons className="hidden md:flex" iconClassName={styles.icon} />
              <div className={cn('hidden md:block w-px h-5 transition-colors', styles.divider)} />
              <LanguageSwitcher className={styles.hamburger} />

              {/* Hero presented-by — below right zone, fades out when scrolled */}
              {presentedBy && (
                <div className={cn(
                  'absolute top-full right-0 flex items-center justify-end gap-2 mt-3 transition-opacity duration-300 flex-wrap whitespace-nowrap',
                  heroOnly(scrolled)
                )}>
                  <span className="text-xs sm:text-sm font-bold text-white/70 drop-shadow-sm">
                    {presentedBy.caption}
                  </span>
                  {presentedBy.logoLightUrl && (
                    <img src={presentedBy.logoLightUrl} alt="" className="h-5 sm:h-7 drop-shadow-sm" />
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navItems={menuNavItems}
        closeLabel={tA11y('closeMenu')}
        backgroundUrl={mobileMenuBgUrl}
      />
    </>
  )
}

export default function Header(props: HeaderProps) {
  return <HeaderInner {...props} />
}
