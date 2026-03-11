import { sanityFetch } from './live'
import {
  VENUE_DETAIL_QUERY,
  CURRENT_EDITION_VENUES_QUERY,
  CURRENT_EDITION_ARTISTS_QUERY,
  PRIVACY_PAGE_QUERY,
  ACCESSIBILITY_PAGE_QUERY,
  CONTACT_PAGE_QUERY,
  FAQS_BY_PAGE_QUERY,
  FESTIVAL_PAGE_QUERY,
  TEAM_PAGE_QUERY,
  VISIT_PAGE_QUERY,
  MEDIA_KIT_PAGE_QUERY,
  GET_INVOLVED_PAGE_QUERY,
  HOMEPAGE_QUERY,
  PROGRAM_PAGE_QUERY,
  NEWS_PAGE_QUERY,
  SITE_SETTINGS_QUERY,
  ALL_NEWS_QUERY,
  PROMOTED_NEWS_QUERY,
  SHOWCASE_NEWS_QUERY,
  NEWS_ARTICLE_BY_SLUG_QUERY,
  EVENT_DETAIL_QUERY,
  ARTIST_DETAIL_QUERY,
  GALLERY_PAGE_QUERY,
  ARCHIVES_PAGE_QUERY,
  ARCHIVED_EDITIONS_QUERY,
  ARCHIVE_EDITION_EVENTS_QUERY,
  PARTNERS_PAGE_QUERY,
} from './queries'
import type {
  FestivalPageData,
  TeamPageData,
  VisitPageResult,
  MediaKitPageData,
  GetInvolvedPageData,
  HomepageData,
  SiteSettings,
  NewsArticle,
  NewsPageData,
  ProgramPageData,
  ProgramEvent,
  EventDetail,
  ArtistDetail,
  Venue,
  FaqItem,
  VenueDetail,
  VenueListItem,
  ArtistListItem,
  ContactPageData,
  LegalPageData,
  GalleryPageData,
  ArchivesPageData,
  ArchivedEdition,
  ArchiveEditionData,
  PartnersPageResult,
} from '@/types/sanity'

const EMPTY_HOMEPAGE: HomepageData = {
  edition: null,
  editionId: null,
  featuredEvents: [],
  allEvents: [],
  bookedArtists: [],
  latestNews: [],
  partners: [],
  siteSettings: null,
}

export async function getHomepageData(): Promise<HomepageData> {
  try {
    const { data } = await sanityFetch({
      query: HOMEPAGE_QUERY,
    })
    return (data as HomepageData) ?? EMPTY_HOMEPAGE
  } catch (error) {
    console.error('Failed to fetch homepage data:', error)
    return EMPTY_HOMEPAGE
  }
}

export async function getProgramPageData(): Promise<{
  events: ProgramEvent[]
  programPage: ProgramPageData | null
  venues: Venue[]
  faqs: FaqItem[]
  archivedEditions: ArchivedEdition[]
}> {
  try {
    const { data } = await sanityFetch({
      query: PROGRAM_PAGE_QUERY,
    })
    const result = data as {
      events: ProgramEvent[]
      programPage: ProgramPageData | null
      venues: Venue[]
      faqs: FaqItem[]
      archivedEditions: ArchivedEdition[]
    } | null
    return {
      events: result?.events ?? [],
      programPage: result?.programPage ?? null,
      venues: result?.venues ?? [],
      faqs: result?.faqs ?? [],
      archivedEditions: result?.archivedEditions ?? [],
    }
  } catch (error) {
    console.error('Failed to fetch program page data:', error)
    return { events: [], programPage: null, venues: [], faqs: [], archivedEditions: [] }
  }
}

export async function getNewsPageData(): Promise<NewsPageData | null> {
  try {
    const { data } = await sanityFetch({
      query: NEWS_PAGE_QUERY,
    })
    return data as NewsPageData | null
  } catch (error) {
    console.error('Failed to fetch news page data:', error)
    return null
  }
}

export async function getFestivalPageData(): Promise<FestivalPageData | null> {
  try {
    const { data } = await sanityFetch({
      query: FESTIVAL_PAGE_QUERY,
    })
    return data as FestivalPageData | null
  } catch (error) {
    console.error('Failed to fetch festival page data:', error)
    return null
  }
}

export async function getTeamPageData(): Promise<TeamPageData | null> {
  try {
    const { data } = await sanityFetch({
      query: TEAM_PAGE_QUERY,
    })
    return data as TeamPageData | null
  } catch (error) {
    console.error('Failed to fetch team page data:', error)
    return null
  }
}

export async function getVisitPageData(): Promise<VisitPageResult> {
  try {
    const { data } = await sanityFetch({
      query: VISIT_PAGE_QUERY,
    })
    const result = data as VisitPageResult | null
    return {
      visitPage: result?.visitPage ?? null,
      lodging: result?.lodging ?? [],
      dining: result?.dining ?? [],
      shopping: result?.shopping ?? [],
      activities: result?.activities ?? [],
    }
  } catch (error) {
    console.error('Failed to fetch visit page data:', error)
    return { visitPage: null, lodging: [], dining: [], shopping: [], activities: [] }
  }
}

export async function getMediaKitPageData(): Promise<MediaKitPageData | null> {
  try {
    const { data } = await sanityFetch({
      query: MEDIA_KIT_PAGE_QUERY,
    })
    return data as MediaKitPageData | null
  } catch (error) {
    console.error('Failed to fetch media kit page data:', error)
    return null
  }
}

export async function getGetInvolvedPageData(): Promise<GetInvolvedPageData | null> {
  try {
    const { data } = await sanityFetch({
      query: GET_INVOLVED_PAGE_QUERY,
    })
    return data as GetInvolvedPageData | null
  } catch (error) {
    console.error('Failed to fetch get involved page data:', error)
    return null
  }
}

export async function getPartnersPageData(): Promise<PartnersPageResult> {
  try {
    const { data } = await sanityFetch({
      query: PARTNERS_PAGE_QUERY,
    })
    const result = data as PartnersPageResult | null
    return {
      partnersPage: result?.partnersPage ?? null,
      partners: result?.partners ?? [],
      getInvolvedPage: result?.getInvolvedPage ?? null,
    }
  } catch (error) {
    console.error('Failed to fetch partners page data:', error)
    return { partnersPage: null, partners: [], getInvolvedPage: null }
  }
}

export async function getAllNewsArticles(): Promise<NewsArticle[]> {
  try {
    const { data } = await sanityFetch({
      query: ALL_NEWS_QUERY,
    })
    return (data as NewsArticle[]) ?? []
  } catch (error) {
    console.error('Failed to fetch news articles:', error)
    return []
  }
}

export async function getNewsArticleBySlug(slug: string): Promise<NewsArticle | null> {
  try {
    const { data } = await sanityFetch({
      query: NEWS_ARTICLE_BY_SLUG_QUERY,
      params: { slug },
    })
    return data as NewsArticle | null
  } catch (error) {
    console.error('Failed to fetch news article:', error)
    return null
  }
}

export async function getPromotedNews(): Promise<NewsArticle | null> {
  try {
    const { data } = await sanityFetch({
      query: PROMOTED_NEWS_QUERY,
    })
    return data as NewsArticle | null
  } catch (error) {
    console.error('Failed to fetch promoted news:', error)
    return null
  }
}

export async function getShowcaseNews(): Promise<NewsArticle[]> {
  try {
    const { data } = await sanityFetch({
      query: SHOWCASE_NEWS_QUERY,
    })
    return (data as NewsArticle[]) ?? []
  } catch (error) {
    console.error('Failed to fetch showcase news:', error)
    return []
  }
}

export async function getArtistBySlug(slug: string): Promise<ArtistDetail | null> {
  try {
    const { data } = await sanityFetch({
      query: ARTIST_DETAIL_QUERY,
      params: { slug },
    })
    return data as ArtistDetail | null
  } catch (error) {
    console.error('Failed to fetch artist:', error)
    return null
  }
}

export async function getEventDetail(slug: string): Promise<EventDetail | null> {
  try {
    const { data } = await sanityFetch({
      query: EVENT_DETAIL_QUERY,
      params: { slug },
    })
    return data as EventDetail | null
  } catch (error) {
    console.error('Failed to fetch event detail:', error)
    return null
  }
}

export async function getContactPageData(): Promise<ContactPageData | null> {
  try {
    const { data } = await sanityFetch({
      query: CONTACT_PAGE_QUERY,
    })
    return data as ContactPageData | null
  } catch (error) {
    console.error('Failed to fetch contact page data:', error)
    return null
  }
}

export async function getFaqsByPage(page: string): Promise<FaqItem[]> {
  try {
    const { data } = await sanityFetch({
      query: FAQS_BY_PAGE_QUERY,
      params: { page },
    })
    return (data as FaqItem[]) ?? []
  } catch (error) {
    console.error('Failed to fetch FAQs for page:', page, error)
    return []
  }
}

export async function getPrivacyPageData(): Promise<LegalPageData | null> {
  try {
    const { data } = await sanityFetch({
      query: PRIVACY_PAGE_QUERY,
    })
    return data as LegalPageData | null
  } catch (error) {
    console.error('Failed to fetch privacy page data:', error)
    return null
  }
}

export async function getAccessibilityPageData(): Promise<LegalPageData | null> {
  try {
    const { data } = await sanityFetch({
      query: ACCESSIBILITY_PAGE_QUERY,
    })
    return data as LegalPageData | null
  } catch (error) {
    console.error('Failed to fetch accessibility page data:', error)
    return null
  }
}

export async function getGalleryPageData(): Promise<GalleryPageData | null> {
  try {
    const { data } = await sanityFetch({
      query: GALLERY_PAGE_QUERY,
    })
    return (data as GalleryPageData) ?? null
  } catch (error) {
    console.error('Failed to fetch gallery page data:', error)
    return null
  }
}

export async function getArchivesPageData(): Promise<ArchivesPageData | null> {
  try {
    const { data } = await sanityFetch({ query: ARCHIVES_PAGE_QUERY })
    return (data as ArchivesPageData) ?? null
  } catch (error) {
    console.error('Failed to fetch archives page data:', error)
    return null
  }
}

export async function getArchivedEditions(): Promise<ArchivedEdition[]> {
  try {
    const { data } = await sanityFetch({
      query: ARCHIVED_EDITIONS_QUERY,
    })
    return (data as ArchivedEdition[]) ?? []
  } catch (error) {
    console.error('Failed to fetch archived editions:', error)
    return []
  }
}

export async function getArchiveEditionData(year: number): Promise<ArchiveEditionData> {
  try {
    const { data } = await sanityFetch({
      query: ARCHIVE_EDITION_EVENTS_QUERY,
      params: { year },
    })
    const result = data as ArchiveEditionData
    return { edition: result?.edition ?? null, events: result?.events ?? [] }
  } catch (error) {
    console.error('Failed to fetch archive edition data:', error)
    return { edition: null, events: [] }
  }
}

export async function getVenueBySlug(slug: string): Promise<VenueDetail | null> {
  try {
    const { data } = await sanityFetch({
      query: VENUE_DETAIL_QUERY,
      params: { slug },
    })
    return data as VenueDetail | null
  } catch (error) {
    console.error('Failed to fetch venue:', error)
    return null
  }
}

export async function getCurrentEditionVenues(): Promise<{ venues: VenueListItem[]; edition: { _id: string; year: number; live?: boolean } | null }> {
  try {
    const { data } = await sanityFetch({
      query: CURRENT_EDITION_VENUES_QUERY,
    })
    const result = data as { venues: VenueListItem[]; edition: { _id: string; year: number; live?: boolean } | null } | null
    return { venues: result?.venues ?? [], edition: result?.edition ?? null }
  } catch (error) {
    console.error('Failed to fetch current edition venues:', error)
    return { venues: [], edition: null }
  }
}

export async function getCurrentEditionArtists(): Promise<{ artists: ArtistListItem[]; edition: { _id: string; year: number; live?: boolean } | null }> {
  try {
    const { data } = await sanityFetch({
      query: CURRENT_EDITION_ARTISTS_QUERY,
    })
    const result = data as { artists: ArtistListItem[]; edition: { _id: string; year: number; live?: boolean } | null } | null
    return { artists: result?.artists ?? [], edition: result?.edition ?? null }
  } catch (error) {
    console.error('Failed to fetch current edition artists:', error)
    return { artists: [], edition: null }
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const { data } = await sanityFetch({
      query: SITE_SETTINGS_QUERY,
    })
    return data as SiteSettings | null
  } catch (error) {
    console.error('Failed to fetch site settings:', error)
    return null
  }
}

const DEFAULT_TZ = 'America/Montreal'

/** Fetch the display timezone from siteSettings (cached via sanityFetch). */
export async function getTimezone(): Promise<string> {
  const settings = await getSiteSettings()
  return settings?.timezone || DEFAULT_TZ
}
