import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

export async function ProgramHero() {
  const t = await getTranslations('program')

  return (
    <section className="relative h-[50vh] min-h-[320px] w-full overflow-hidden">
      <Image
        src="/images/Programme.jpg"
        alt=""
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/40 to-transparent" />
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-20 text-center text-white">
        <h1 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl">
          {t('heroTitle')}
        </h1>
        <p className="mt-4 text-lg text-white/80 md:text-xl">
          {t('heroSubtitle')}
        </p>
      </div>
    </section>
  )
}
