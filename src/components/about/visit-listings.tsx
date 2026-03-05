import Image from 'next/image'
import { getLocale } from 'next-intl/server'
import { urlFor } from '@/sanity/image'
import type { Lodging, Dining, Shopping, Activity } from '@/types/sanity'

type BadgeColor = 'blue' | 'orange' | 'purple' | 'teal'

const BADGE_COLORS: Record<BadgeColor, string> = {
  blue: 'bg-blue-100 text-blue-700',
  orange: 'bg-orange-100 text-orange-700',
  purple: 'bg-purple-100 text-purple-700',
  teal: 'bg-teal-100 text-teal-700',
}

interface ListingCardProps {
  name: string
  description?: string
  url?: string
  photo?: Lodging['photo']
  badge?: string
  badgeColor?: BadgeColor
  promo?: boolean
  officialPartner?: boolean
  locale: 'en' | 'fr'
}

function ListingCard({ name, description, url, photo, badge, badgeColor = 'blue', promo, officialPartner, locale }: ListingCardProps) {
  const content = (
    <div className="group flex gap-3 rounded-xl bg-white p-3 shadow-sm transition-shadow hover:shadow-md">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-primary-50">
        {photo ? (
          <Image
            src={urlFor(photo).width(128).height(128).url()}
            alt={name}
            fill
            className="object-cover"
            sizes="64px"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-primary-200">
            <span className="text-lg font-semibold">{name.charAt(0)}</span>
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-primary-800">{name}</h3>
        {description && (
          <p className="mt-0.5 line-clamp-2 text-xs text-primary-600">{description}</p>
        )}
        <div className="mt-1 flex flex-wrap gap-1">
          {badge && (
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${BADGE_COLORS[badgeColor]}`}>
              {badge}
            </span>
          )}
          {promo && (
            <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-medium text-green-700">
              Promo
            </span>
          )}
          {officialPartner && (
            <span className="relative overflow-hidden rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-medium text-white">
              {locale === 'fr' ? 'Partenaire officiel' : 'Official Partner'}
              <span className="absolute inset-0 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            </span>
          )}
        </div>
      </div>
    </div>
  )

  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  return content
}

const LODGING_TYPE_LABELS: Record<string, { en: string; fr: string }> = {
  hotel: { en: 'Hotel', fr: 'Hôtel' },
  bnb: { en: 'B&B', fr: 'Gîte' },
  camping: { en: 'Camping', fr: 'Camping' },
  cottage: { en: 'Cottage', fr: 'Chalet' },
}

const SHOPPING_TYPE_LABELS: Record<string, { en: string; fr: string }> = {
  boutique: { en: 'Boutique', fr: 'Boutique' },
  gallery: { en: 'Gallery', fr: 'Galerie' },
  market: { en: 'Market', fr: 'Marché' },
  giftShop: { en: 'Gift Shop', fr: 'Boutique cadeaux' },
  other: { en: 'Other', fr: 'Autre' },
}

const ACTIVITY_TYPE_LABELS: Record<string, { en: string; fr: string }> = {
  outdoor: { en: 'Outdoor', fr: 'Plein air' },
  culture: { en: 'Culture', fr: 'Culture' },
  wellness: { en: 'Wellness', fr: 'Bien-être' },
  sports: { en: 'Sports', fr: 'Sports' },
  other: { en: 'Other', fr: 'Autre' },
}

function sortListings<T extends { officialPartner?: boolean; promo?: boolean; order?: number; name_en: string; name_fr: string }>(
  items: T[],
  locale: 'en' | 'fr',
): T[] {
  return [...items].sort((a, b) => {
    const aPartner = a.officialPartner ? 1 : 0
    const bPartner = b.officialPartner ? 1 : 0
    if (bPartner !== aPartner) return bPartner - aPartner
    const aPromo = a.promo ? 1 : 0
    const bPromo = b.promo ? 1 : 0
    if (bPromo !== aPromo) return bPromo - aPromo
    const aOrder = a.order ?? Infinity
    const bOrder = b.order ?? Infinity
    if (aOrder !== bOrder) return aOrder - bOrder
    const nameKey = locale === 'fr' ? 'name_fr' : 'name_en'
    return a[nameKey].localeCompare(b[nameKey], locale)
  })
}

interface LodgingGridProps {
  items: Lodging[]
}

export async function LodgingGrid({ items }: LodgingGridProps) {
  const locale = (await getLocale()) as 'en' | 'fr'

  if (items.length === 0) return null

  const sorted = sortListings(items, locale)

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {sorted.map((item) => (
        <ListingCard
          key={item._id}
          name={locale === 'fr' ? item.name_fr : item.name_en}
          description={locale === 'fr' ? item.description_fr : item.description_en}
          url={item.url}
          photo={item.photo}
          badge={item.type ? LODGING_TYPE_LABELS[item.type]?.[locale] : undefined}
          badgeColor="blue"
          promo={item.promo}
          officialPartner={item.officialPartner}
          locale={locale}
        />
      ))}
    </div>
  )
}

interface DiningGridProps {
  items: Dining[]
}

export async function DiningGrid({ items }: DiningGridProps) {
  const locale = (await getLocale()) as 'en' | 'fr'

  if (items.length === 0) return null

  const sorted = sortListings(items, locale)

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {sorted.map((item) => (
        <ListingCard
          key={item._id}
          name={locale === 'fr' ? item.name_fr : item.name_en}
          description={locale === 'fr' ? item.description_fr : item.description_en}
          url={item.url}
          photo={item.photo}
          badge={locale === 'fr' ? item.cuisineType_fr : item.cuisineType_en}
          badgeColor="orange"
          promo={item.promo}
          officialPartner={item.officialPartner}
          locale={locale}
        />
      ))}
    </div>
  )
}

interface ShoppingGridProps {
  items: Shopping[]
}

export async function ShoppingGrid({ items }: ShoppingGridProps) {
  const locale = (await getLocale()) as 'en' | 'fr'

  if (items.length === 0) return null

  const sorted = sortListings(items, locale)

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {sorted.map((item) => (
        <ListingCard
          key={item._id}
          name={locale === 'fr' ? item.name_fr : item.name_en}
          description={locale === 'fr' ? item.description_fr : item.description_en}
          url={item.url}
          photo={item.photo}
          badge={item.type ? SHOPPING_TYPE_LABELS[item.type]?.[locale] : undefined}
          badgeColor="purple"
          promo={item.promo}
          officialPartner={item.officialPartner}
          locale={locale}
        />
      ))}
    </div>
  )
}

interface ActivityGridProps {
  items: Activity[]
}

export async function ActivityGrid({ items }: ActivityGridProps) {
  const locale = (await getLocale()) as 'en' | 'fr'

  if (items.length === 0) return null

  const sorted = sortListings(items, locale)

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {sorted.map((item) => (
        <ListingCard
          key={item._id}
          name={locale === 'fr' ? item.name_fr : item.name_en}
          description={locale === 'fr' ? item.description_fr : item.description_en}
          url={item.url}
          photo={item.photo}
          badge={item.type ? ACTIVITY_TYPE_LABELS[item.type]?.[locale] : undefined}
          badgeColor="teal"
          promo={item.promo}
          officialPartner={item.officialPartner}
          locale={locale}
        />
      ))}
    </div>
  )
}
