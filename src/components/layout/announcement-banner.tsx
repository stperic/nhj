'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import NextLink from 'next/link'
import { useTranslations } from 'next-intl'
import { CloseIcon } from '@/components/icons'
import { useAnnouncementBanner } from './announcement-context'

const STORAGE_KEY = 'announcement-dismissed'
const DEFAULT_BG = '#e69535' // accent-400

function hashMessage(msg: string): string {
  let hash = 0
  for (let i = 0; i < msg.length; i++) {
    hash = ((hash << 5) - hash + msg.charCodeAt(i)) | 0
  }
  return String(hash)
}

interface AnnouncementBannerProps {
  message: string
  link?: string
  color?: string
  textColor?: string
}

export function AnnouncementBanner({ message, link, color, textColor }: AnnouncementBannerProps) {
  const [visible, setVisible] = useState(false)
  const bannerRef = useRef<HTMLDivElement>(null)
  const { setHeight } = useAnnouncementBanner()
  const tA11y = useTranslations('a11y')

  useEffect(() => {
    try {
      const dismissedHash = localStorage.getItem(STORAGE_KEY)
      if (dismissedHash !== hashMessage(message)) {
        setVisible(true)
      }
    } catch {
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
    try { localStorage.setItem(STORAGE_KEY, hashMessage(message)) } catch { /* incognito */ }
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
          className="fixed top-0 left-0 z-40 w-full overflow-hidden"
        >
          <div
            className="relative px-10 py-2.5 text-center text-sm font-medium"
            style={{ backgroundColor: color || DEFAULT_BG, color: textColor || '#ffffff' }}
          >
            {content}

            <button
              onClick={dismiss}
              aria-label={tA11y('dismissAnnouncement')}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full opacity-70 transition-opacity hover:opacity-100"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
