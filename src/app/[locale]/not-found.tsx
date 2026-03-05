import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import Image from 'next/image'

export default function NotFound() {
  const t = useTranslations('notFound')
  const tNav = useTranslations('nav')
  const tButtons = useTranslations('buttons')

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 text-center">
      <Image
        src="/images/logos/main-logo-colored/jazz-main-color-logo.svg"
        alt="North Hatley Jazz Festival"
        width={160}
        height={80}
        className="mb-8"
      />
      <h1 className="font-heading mb-4 text-4xl text-primary-800">
        {t('title')}
      </h1>
      <p className="mb-8 max-w-md text-lg text-primary-600">
        {t('message')}
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="rounded-full bg-accent-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
        >
          {tButtons('backToHome')}
        </Link>
        <Link
          href="/program"
          className="rounded-full border border-primary-200 px-6 py-3 text-sm font-semibold text-primary-800 transition-colors hover:bg-primary-100"
        >
          {tNav('program')}
        </Link>
      </div>
    </main>
  )
}
