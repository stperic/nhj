'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import { localizedField } from '@/lib/localize'
import { RichText } from '@/components/shared/rich-text'
import type { FaqItem } from '@/types/sanity'

interface FaqsSectionProps {
  faqs: FaqItem[]
  title?: string
}

export function FaqsSection({ faqs, title }: FaqsSectionProps) {
  const locale = useLocale() as 'en' | 'fr'
  const [openId, setOpenId] = useState<string | null>(null)

  if (faqs.length === 0) return null

  // Group by category
  const grouped = faqs.reduce<Record<string, FaqItem[]>>((acc, faq) => {
    const category = localizedField(faq, 'category', locale) || (locale === 'fr' ? 'Général' : 'General')
    if (!acc[category]) acc[category] = []
    acc[category].push(faq)
    return acc
  }, {})

  const defaultTitle = locale === 'fr' ? 'Foire aux questions' : 'Frequently Asked Questions'

  return (
    <section className="py-10 md:py-14">
      <h2 className="mb-10 text-center font-heading text-3xl text-primary-800 md:text-4xl">
        {title || defaultTitle}
      </h2>
      <div className="mx-auto max-w-3xl space-y-8 px-4">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category}>
            {Object.keys(grouped).length > 1 && (
              <h3 className="mb-4 font-heading text-lg font-semibold text-primary-700">
                {category}
              </h3>
            )}
            <div className="divide-y divide-primary-100 rounded-xl border border-primary-100">
              {items.map((faq) => {
                const isOpen = openId === faq._id
                const answer = locale === 'fr' ? faq.answer_fr : faq.answer_en
                return (
                  <div key={faq._id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq._id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-primary-800 transition-colors hover:bg-primary-50"
                      aria-expanded={isOpen}
                    >
                      <span>{localizedField(faq, 'question', locale)}</span>
                      <svg
                        className={`h-4 w-4 shrink-0 text-primary-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </button>
                    {isOpen && answer && (
                      <div className="px-5 pb-4">
                        <RichText value={answer} className="text-sm text-primary-600" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
