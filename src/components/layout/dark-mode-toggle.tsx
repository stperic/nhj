'use client'

import { useState, useEffect, useCallback } from 'react'
import { cn } from '@/lib/utils'

const DARK_STYLE_ID = 'nhj-dark-mode-css'
const STORAGE_KEY = 'nhj-dark-mode'

/**
 * Hook to read the current dark mode state reactively.
 * Returns false during SSR / before hydration.
 */
export function useDarkMode(): boolean {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    // Initial read
    setDark(document.documentElement.classList.contains('dark'))

    // Watch for changes (from toggle or other tabs)
    const observer = new MutationObserver(() => {
      setDark(document.documentElement.classList.contains('dark'))
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return dark
}

// All dark mode CSS — injected at runtime to bypass Tailwind 4's build pipeline
const DARK_CSS = `
html.dark {
  color-scheme: dark;
  --color-surface: #0a101d;
  --color-surface-dark: #0f1729;
  --color-primary-100: rgba(170, 183, 205, 0.08);
}

/* Body text */
html.dark body { color: #aab7cd; }

/* White cards → dark elevated surface */
html.dark .bg-white { background-color: rgba(255, 255, 255, 0.05) !important; }

/* Text overrides */
html.dark .text-primary-900 { color: #eef1f6 !important; }
html.dark .text-primary-800 { color: #e0e5ed !important; }
html.dark .text-primary-700 { color: #d5dbe6 !important; }
html.dark .text-primary-600 { color: #aab7cd !important; }
html.dark .text-primary-500 { color: #8093b4 !important; }
html.dark .text-primary-400 { color: #6580a6 !important; }

/* Borders */
html.dark .border-primary-100 { border-color: rgba(170, 183, 205, 0.08) !important; }
html.dark .border-primary-200 { border-color: rgba(170, 183, 205, 0.1) !important; }
html.dark .border-primary-300 { border-color: rgba(170, 183, 205, 0.15) !important; }

/* Dividers */
html.dark .divide-primary-200 > :not(:first-child) { border-color: rgba(170, 183, 205, 0.1) !important; }
html.dark .divide-primary-100 > :not(:first-child) { border-color: rgba(170, 183, 205, 0.06) !important; }

/* Background overrides */
html.dark .bg-primary-50 { background-color: rgba(255, 255, 255, 0.04) !important; }
html.dark .bg-primary-100 { background-color: rgba(255, 255, 255, 0.06) !important; }
html.dark .hover\\:bg-primary-100:hover { background-color: rgba(255, 255, 255, 0.08) !important; }
html.dark .hover\\:bg-primary-50:hover { background-color: rgba(255, 255, 255, 0.05) !important; }

/* Shadows */
html.dark .shadow-sm { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important; }
html.dark .shadow-md { box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5) !important; }
html.dark .shadow-xl { box-shadow: 0 20px 25px rgba(0, 0, 0, 0.6) !important; }
html.dark .hover\\:shadow-md:hover { box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5) !important; }
html.dark .hover\\:shadow-xl:hover { box-shadow: 0 20px 25px rgba(0, 0, 0, 0.6) !important; }
html.dark .hover\\:shadow-lg:hover { box-shadow: 0 10px 15px rgba(0, 0, 0, 0.5) !important; }

/* Partner logos: bluish tint by default, full color on hover */
html.dark .grayscale { filter: grayscale(1) sepia(1) hue-rotate(180deg) saturate(0.6) brightness(0.8) !important; }
html.dark .group:hover .grayscale { filter: grayscale(0) !important; }

/* Accent color text on light backgrounds → brighter in dark */
html.dark .text-accent-600 { color: #e69535 !important; }

/* Partner logo cards: keep white background in dark mode */
html.dark .nhj-keep-white { background-color: #ffffff !important; }

/* Footer logo swap: hide color, show white */
html.dark .nhj-logo-color { display: none !important; }
html.dark .nhj-logo-white { display: inline !important; }
`

interface DarkModeToggleProps {
  className?: string
  iconClassName?: string
}

export function DarkModeToggle({ className, iconClassName }: DarkModeToggleProps) {
  const [dark, setDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  const applyDark = useCallback((enabled: boolean) => {
    document.documentElement.classList.toggle('dark', enabled)
    if (enabled) {
      if (!document.getElementById(DARK_STYLE_ID)) {
        const style = document.createElement('style')
        style.id = DARK_STYLE_ID
        style.textContent = DARK_CSS
        document.head.appendChild(style)
      }
    } else {
      document.getElementById(DARK_STYLE_ID)?.remove()
    }
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'true') {
      setDark(true)
      applyDark(true)
    }
    setMounted(true)
  }, [applyDark])

  function toggle() {
    const next = !dark
    setDark(next)
    applyDark(next)
    localStorage.setItem(STORAGE_KEY, String(next))
  }

  if (!mounted) {
    return <div className={cn('h-5 w-5', className)} />
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn('transition-colors', className)}
      title={dark ? 'Light mode' : 'Dark mode'}
    >
      {dark ? (
        <SunIcon className={iconClassName} />
      ) : (
        <MoonIcon className={iconClassName} />
      )}
    </button>
  )
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn('h-5 w-5', className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn('h-5 w-5', className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}
