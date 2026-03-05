import { sanityFetch } from './live'
import {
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
} from '@/types/sanity'

const EMPTY_HOMEPAGE: HomepageData = {
  edition: null,
  editionId: null,
  featuredEvents: [],
  allEvents: [],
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
}> {
  try {
    const { data } = await sanityFetch({
      query: PROGRAM_PAGE_QUERY,
    })
    const result = data as { events: ProgramEvent[]; programPage: ProgramPageData | null } | null
    return { events: result?.events ?? [], programPage: result?.programPage ?? null }
  } catch (error) {
    console.error('Failed to fetch program page data:', error)
    return { events: [], programPage: null }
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

export async function getEventDetail(eventId: string): Promise<EventDetail | null> {
  try {
    const { data } = await sanityFetch({
      query: EVENT_DETAIL_QUERY,
      params: { eventId },
    })
    return data as EventDetail | null
  } catch (error) {
    console.error('Failed to fetch event detail:', error)
    return null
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
