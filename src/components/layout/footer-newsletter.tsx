'use client'

import { useTranslations } from 'next-intl'
import { openSubscribePopup } from '@/lib/zeffy'

interface FooterNewsletterProps {
  subscribeUrl?: string
}

export function FooterNewsletter({ subscribeUrl }: FooterNewsletterProps) {
  const tFooter = useTranslations('footer')

  return (
    <div className="flex flex-col items-center sm:items-start">
      <h3 className="font-heading mb-4 text-sm font-semibold uppercase tracking-wider text-primary-900">
        {tFooter('newsletter')}
      </h3>
      <p className="font-body mb-4 text-sm text-primary-500">
        {tFooter('newsletterDescription')}
      </p>
      <button
        type="button"
        onClick={() => openSubscribePopup(subscribeUrl)}
        className="mt-auto inline-flex items-center rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
      >
        {tFooter('subscribe')}
      </button>
    </div>
  )
}
