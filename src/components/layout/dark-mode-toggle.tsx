'use client'

import { useState, useEffect, useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { cn } from '@/lib/utils'
import { DARK_MODE_COOKIE, DARK_STYLE_ID, DARK_CSS } from '@/lib/dark-mode-css'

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

function setDarkCookie(enabled: boolean) {
  document.cookie = `${DARK_MODE_COOKIE}=${enabled ? 'true' : 'false'};path=/;max-age=${365 * 24 * 60 * 60};samesite=lax`
}

interface DarkModeToggleProps {
  className?: string
  iconClassName?: string
}

export function DarkModeToggle({ className, iconClassName }: DarkModeToggleProps) {
  const [dark, setDark] = useState(false)
  const [mounted, setMounted] = useState(false)
  const tA11y = useTranslations('a11y')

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
    // If server already applied the dark class (via cookie), sync state
    const serverApplied = document.documentElement.classList.contains('dark')
    if (serverApplied) {
      setDark(true)
      // Ensure the runtime style tag exists (server injects its own <style>,
      // but the client toggle needs the runtime one for removal on toggle-off)
      if (!document.getElementById(DARK_STYLE_ID)) {
        const style = document.createElement('style')
        style.id = DARK_STYLE_ID
        style.textContent = DARK_CSS
        document.head.appendChild(style)
      }
    } else {
      // Fallback: check localStorage for legacy or first-load
      let stored: string | null = null
      try { stored = localStorage.getItem(STORAGE_KEY) } catch { /* incognito */ }
      if (stored === 'true') {
        setDark(true)
        applyDark(true)
        setDarkCookie(true)
      }
    }
    setMounted(true)
  }, [applyDark])

  function toggle() {
    const next = !dark
    setDark(next)
    applyDark(next)
    try { localStorage.setItem(STORAGE_KEY, String(next)) } catch { /* incognito */ }
    setDarkCookie(next)
  }

  if (!mounted) {
    return <div className={cn('h-5 w-5', className)} />
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? tA11y('lightMode') : tA11y('darkMode')}
      className={cn('transition-colors', className)}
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
