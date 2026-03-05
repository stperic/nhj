'use client'

import { useTranslations } from 'next-intl'
import { openSubscribePopup } from '@/lib/zeffy'

interface FooterNewsletterProps {
  subscribeUrl?: string
}

export function FooterNewsletter({ subscribeUrl }: FooterNewsletterProps) {
  const tFooter = useTranslations('footer')

  return (
    <div>
      <h3 className="font-heading mb-4 text-base font-semibold text-accent-300">
        {tFooter('newsletter')}
      </h3>
      <p className="font-body mb-3 text-sm text-surface/70">
        {tFooter('newsletterDescription')}
      </p>
      <button
        type="button"
        onClick={() => openSubscribePopup(subscribeUrl)}
        className="font-body rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
      >
        {tFooter('subscribe')}
      </button>
    </div>
  )
}
