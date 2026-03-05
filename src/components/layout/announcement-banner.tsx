'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import NextLink from 'next/link'
import { cn } from '@/lib/utils'
import { useAnnouncementBanner } from './announcement-context'

const STORAGE_KEY = 'announcement-dismissed'

function hashMessage(msg: string): string {
  let hash = 0
  for (let i = 0; i < msg.length; i++) {
    hash = ((hash << 5) - hash + msg.charCodeAt(i)) | 0
  }
  return String(hash)
}

export type BannerStyle = 'gold' | 'navy' | 'urgent'

interface AnnouncementBannerProps {
  message: string
  link?: string
  style?: BannerStyle
}

const styleClasses: Record<BannerStyle, string> = {
  gold: 'bg-gold-500 text-white',
  navy: 'bg-navy-800 text-cream',
  urgent: 'bg-red-600 text-white',
}

const dismissClasses: Record<BannerStyle, string> = {
  gold: 'text-white/70 hover:bg-white/20 hover:text-white',
  navy: 'text-cream/70 hover:bg-white/15 hover:text-cream',
  urgent: 'text-white/70 hover:bg-white/20 hover:text-white',
}

export function AnnouncementBanner({ message, link, style = 'gold' }: AnnouncementBannerProps) {
  const [visible, setVisible] = useState(false)
  const bannerRef = useRef<HTMLDivElement>(null)
  const { setHeight } = useAnnouncementBanner()

  useEffect(() => {
    const dismissedHash = localStorage.getItem(STORAGE_KEY)
    if (dismissedHash !== hashMessage(message)) {
      setVisible(true)
    }
  }, [message])

  // Report height changes to context
  const updateHeight = useCallback(() => {
    if (bannerRef.current && visible) {
      setHeight(bannerRef.current.offsetHeight)
    } else {
      setHeight(0)
    }
  }, [visible, setHeight])

  useEffect(() => {
    updateHeight()
    // Reset height when component unmounts (e.g. banner disabled in CMS)
    return () => setHeight(0)
  }, [updateHeight, setHeight])

  // Update on resize
  useEffect(() => {
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [updateHeight])

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, hashMessage(message))
    setVisible(false)
    setHeight(0)
  }

  const content = link ? (
    <NextLink
      href={link}
      className="underline underline-offset-2 hover:no-underline"
    >
      {message}
    </NextLink>
  ) : (
    <span>{message}</span>
  )

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={bannerRef}
          key="announcement"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          onAnimationComplete={updateHeight}
          className="fixed top-0 left-1/2 z-40 w-full max-w-7xl -translate-x-1/2 overflow-hidden"
        >
          <div
            className={cn(
              'relative px-10 py-2.5 text-center text-sm font-medium',
              styleClasses[style]
            )}
          >
            {content}

            <button
              onClick={dismiss}
              aria-label="Dismiss announcement"
              className={cn(
                'absolute right-3 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full transition-colors',
                dismissClasses[style]
              )}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
