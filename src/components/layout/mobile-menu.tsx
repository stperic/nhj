'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from '@/i18n/navigation'
import { LanguageSwitcher } from './language-switcher'

interface NavChild {
  label: string
  href: string
}

interface NavItem {
  label: string
  href: string
  children?: NavChild[]
}

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  navItems: NavItem[]
  closeLabel?: string
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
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

export function MobileMenu({ isOpen, onClose, navItems, closeLabel = 'Close menu' }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)
  const [expandedItem, setExpandedItem] = useState<string | null>(null)

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Set inert on sibling content to trap focus inside menu
  useEffect(() => {
    const main = document.querySelector('[data-main-content]')
    if (isOpen) {
      main?.setAttribute('inert', '')
      document.body.style.overflow = 'hidden'
      // Focus first focusable element in menu
      setTimeout(() => {
        const firstFocusable = menuRef.current?.querySelector<HTMLElement>(
          'a, button, input, [tabindex]:not([tabindex="-1"])'
        )
        firstFocusable?.focus()
      }, 100)
    } else {
      main?.removeAttribute('inert')
      document.body.style.overflow = ''
      setExpandedItem(null)
    }
    return () => {
      main?.removeAttribute('inert')
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-primary-950/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Slide-in panel */}
          <motion.div
            key="panel"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed inset-y-0 right-0 z-50 flex w-[80vw] max-w-sm flex-col bg-primary-900 shadow-2xl"
          >
            {/* Close button */}
            <div className="flex items-center justify-end px-6 py-5">
              <button
                onClick={onClose}
                aria-label={closeLabel}
                className="flex h-10 w-10 items-center justify-center rounded-full text-surface transition-colors hover:bg-primary-800"
              >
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
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="space-y-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    {item.children ? (
                      <>
                        <button
                          onClick={() =>
                            setExpandedItem(
                              expandedItem === item.href ? null : item.href
                            )
                          }
                          className="font-heading flex w-full items-center justify-between rounded-lg px-4 py-3 text-xl text-surface transition-colors hover:bg-primary-800 hover:text-accent-300"
                          aria-expanded={expandedItem === item.href}
                        >
                          {item.label}
                          <ChevronDownIcon
                            className={`transition-transform ${
                              expandedItem === item.href ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {expandedItem === item.href && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden pl-4"
                            >
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href as '/'}
                                    onClick={onClose}
                                    className="font-body block rounded-lg px-4 py-2.5 text-lg text-surface/80 transition-colors hover:bg-primary-800 hover:text-accent-300"
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href as '/'}
                        onClick={onClose}
                        className="font-heading block rounded-lg px-4 py-3 text-xl text-surface transition-colors hover:bg-primary-800 hover:text-accent-300"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* Bottom: Language switcher */}
            <div className="border-t border-primary-700 px-6 py-6">
              <LanguageSwitcher />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
