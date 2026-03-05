'use client'

import { useTranslations } from 'next-intl'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/shared/section-heading'
import { openSubscribePopup } from '@/lib/zeffy'

interface NewsletterSignupProps {
  subscribeUrl?: string
}

export function NewsletterSignup({ subscribeUrl }: NewsletterSignupProps) {
  const t = useTranslations('sections')
  const tFooter = useTranslations('footer')

  return (
    <section
      className="bg-primary-800 py-12 md:py-16 lg:py-20"
      aria-labelledby="newsletter-heading"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            title={t('newsletter')}
            subtitle={t('newsletterSubtitle')}
            className="[&_h2]:text-surface [&_p]:text-primary-200"
          />

          <div className="mt-8">
            <button
              type="button"
              onClick={() => openSubscribePopup(subscribeUrl)}
              className="rounded-full bg-accent-500 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-800"
            >
              {tFooter('subscribe')}
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
