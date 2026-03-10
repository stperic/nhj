import Link from 'next/link'
import { getLocale, getTranslations } from 'next-intl/server'
import { Container } from '@/components/ui/container'
import { BackLink } from '@/components/shared/back-link'
import { SanityImage } from '@/components/shared/sanity-image'
import { createMetadata } from '@/lib/metadata'
import { getCurrentEditionArtists } from '@/sanity/fetchers'
import { localizedField } from '@/lib/localize'
import { artistHref } from '@/lib/routes'
import type { ArtistListItem } from '@/types/sanity'

export async function generateMetadata() {
  const locale = (await getLocale()) as 'en' | 'fr'

  return createMetadata({
    title: locale === 'fr' ? 'Artistes' : 'Artists',
    description:
      locale === 'fr'
        ? 'Découvrez les artistes du Festival de Jazz de North Hatley.'
        : 'Discover the artists of the North Hatley Jazz Festival.',
    path: '/program/artists',
    locale,
  })
}

export default async function ArtistsPage() {
  const locale = (await getLocale()) as 'en' | 'fr'
  const t = await getTranslations('program')
  const { artists } = await getCurrentEditionArtists()

  return (
    <>
      <div className="bg-primary-800 py-16 text-center text-white">
        <Container>
          <h1 className="font-heading text-3xl font-bold md:text-4xl lg:text-5xl">{t('allArtists')}</h1>
        </Container>
      </div>

      <Container>
        <BackLink href={`/${locale}/program`}>{t('backToProgram')}</BackLink>

        {artists.length === 0 ? (
          <p className="mt-12 text-center text-primary-500">{t('noArtists')}</p>
        ) : (
          <div className="mt-8 grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {artists.map((artist) => (
              <ArtistCard key={artist._id} artist={artist} locale={locale} eventsLabel={t('eventsCount', { count: artist.eventCount })} />
            ))}
          </div>
        )}

        <div className="h-12" />
      </Container>
    </>
  )
}

function ArtistCard({ artist, locale, eventsLabel }: { artist: ArtistListItem; locale: 'en' | 'fr'; eventsLabel: string }) {
  const genre = localizedField(artist, 'genre', locale)

  return (
    <Link
      href={artistHref(artist, locale)}
      className="group flex flex-col items-center text-center"
    >
      <div className="relative h-36 w-36 overflow-hidden rounded-full bg-primary-100 shadow-md transition-transform group-hover:scale-105 sm:h-44 sm:w-44">
        {artist.photo ? (
          <SanityImage
            image={artist.photo}
            alt={artist.name}
            fill
            sizes="(max-width: 640px) 144px, 176px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-primary-300">
            <svg className="h-12 w-12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
            </svg>
          </div>
        )}
      </div>
      <div className="mt-3">
        <p className="font-heading text-sm font-semibold text-primary-800 transition-colors group-hover:text-accent-600 sm:text-base">
          {artist.name}
        </p>
        {genre && (
          <p className="text-xs text-primary-400">{genre}</p>
        )}
        <p className="mt-1 text-xs font-medium text-accent-600">{eventsLabel}</p>
      </div>
    </Link>
  )
}
