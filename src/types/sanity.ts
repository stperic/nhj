import type { PortableTextBlock } from '@portabletext/types'

// Sanity image reference
export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  hotspot?: {
    x: number
    y: number
    width: number
    height: number
  }
}

export interface HeroSlide {
  mediaType: 'image' | 'video'
  image?: SanityImage
  videoUrl?: string
  heading_en?: string
  heading_fr?: string
  subheading_en?: string
  subheading_fr?: string
}

export interface SiteSettings {
  _id: string
  announcementEnabled?: boolean
  announcement_en?: string
  announcement_fr?: string
  announcementLink_fr?: string
  announcementLink_en?: string
  announcementStyle?: 'gold' | 'navy' | 'urgent'
  homepageSections?: { _key: string; key: string }[]
  socialLinks?: {
    facebook?: string
    instagram?: string
    youtube?: string
  }
  heroSlides?: HeroSlide[]
  heroAutoplay?: boolean
  heroTransitionInterval?: number
  subscribeUrl_en?: string
  subscribeUrl_fr?: string
  contactEmail?: string
  contactPhone?: string
  address?: string
}

export interface Edition {
  _id: string
  year: number
  startDate: string
  endDate: string
  live?: boolean
  archive?: boolean
  about_en?: PortableTextBlock[]
  about_fr?: PortableTextBlock[]
  galleryImages?: SanityImage[]
}

export interface Artist {
  _id: string
  name: string
  slug: { current: string }
  bio_en?: PortableTextBlock[]
  bio_fr?: PortableTextBlock[]
  photo?: SanityImage
  genre_en?: string
  genre_fr?: string
  website?: string
  instagram?: string
  spotify?: string
  isCoreMember?: boolean
}

export interface Venue {
  _id: string
  name_en: string
  name_fr: string
  slug?: { current: string }
  address?: string
  coordinates?: { lat: number; lng: number }
  photo?: SanityImage
  description_en?: string
  description_fr?: string
}

export interface Event {
  _id: string
  title_en: string
  title_fr: string
  description_en?: PortableTextBlock[]
  description_fr?: PortableTextBlock[]
  startTime: string
  endTime?: string
  isFree: boolean
  price?: number
  featured?: boolean
  ticketLabel_en?: string
  ticketLabel_fr?: string
  ticketUrl_en?: string
  ticketUrl_fr?: string
  ticketStatus?: 'available' | 'soldOutSoon' | 'soldOut'
  venue?: Pick<Venue, 'name_en' | 'name_fr'>
  artists?: Pick<Artist, 'name' | 'slug' | 'photo'>[]
}

// Event with dereferenced venue + artists (used on program page & homepage)
export interface ProgramEvent {
  _id: string
  title_en: string
  title_fr: string
  startTime: string
  endTime?: string
  isFree: boolean
  price?: number
  ticketLabel_en?: string
  ticketLabel_fr?: string
  ticketUrl_en?: string
  ticketUrl_fr?: string
  ticketStatus?: 'available' | 'soldOutSoon' | 'soldOut'
  venue?: { name_en: string; name_fr: string }
  artists?: Pick<Artist, '_id' | 'name' | 'slug' | 'photo' | 'genre_en' | 'genre_fr'>[]
}

export interface ProgramDay {
  date: string
  events: ProgramEvent[]
}

export interface Partner {
  _id: string
  name_fr: string
  name_en: string
  logo: SanityImage
  url?: string
  tier: 'principal' | 'public' | 'business' | 'community'
}

export interface NewsArticle {
  _id: string
  title_en: string
  title_fr: string
  slug: { current: string }
  excerpt_en?: string
  excerpt_fr?: string
  body_en?: PortableTextBlock[]
  body_fr?: PortableTextBlock[]
  coverImage?: SanityImage
  coverImageAlign?: 'top' | 'center' | 'bottom'
  publishedAt: string
  ctaLabel_fr?: string
  ctaLabel_en?: string
  ctaUrl_fr?: string
  ctaUrl_en?: string
  archived?: boolean
  promoteToBanner?: boolean
  bannerText_fr?: string
  bannerText_en?: string
  showcaseOnHomepage?: boolean
}

export interface FaqItem {
  _id: string
  category_en?: string
  category_fr?: string
  question_en: string
  question_fr: string
  answer_en?: PortableTextBlock[]
  answer_fr?: PortableTextBlock[]
}

export interface Page {
  _id: string
  title_en: string
  title_fr: string
  slug: { current: string }
  body_en?: PortableTextBlock[]
  body_fr?: PortableTextBlock[]
  heroImage?: SanityImage
}

export interface Lodging {
  _id: string
  name: string
  type: 'hotel' | 'bnb' | 'camping' | 'cottage'
  url?: string
  description_en?: string
  description_fr?: string
  photo?: SanityImage
}

export interface Dining {
  _id: string
  name: string
  url?: string
  description_en?: string
  description_fr?: string
  cuisineType?: string
  photo?: SanityImage
}

export interface TeamMember {
  _key: string
  name: string
  role_fr?: string
  role_en?: string
  photo?: SanityImage
}

export interface GalleryImage {
  _key: string
  image: SanityImage
  size?: 'small' | 'medium' | 'large'
}

export interface FestivalPageData {
  _id: string
  heroImage?: SanityImage
  mission_fr?: PortableTextBlock[]
  mission_en?: PortableTextBlock[]
  story_fr?: PortableTextBlock[]
  story_en?: PortableTextBlock[]
  storyImage?: SanityImage
  bottomImages?: GalleryImage[]
}

export interface TeamPageData {
  _id: string
  heroImage?: SanityImage
  joinAdventure_fr?: PortableTextBlock[]
  joinAdventure_en?: PortableTextBlock[]
  boardMembers?: TeamMember[]
  founders_fr?: PortableTextBlock[]
  founders_en?: PortableTextBlock[]
  bottomImages?: GalleryImage[]
}

export interface VisitPageData {
  _id: string
  heroImage?: SanityImage
  mapEmbedUrl?: string
  gettingThere_fr?: PortableTextBlock[]
  gettingThere_en?: PortableTextBlock[]
  whereToStay_fr?: PortableTextBlock[]
  whereToStay_en?: PortableTextBlock[]
  makeAWeekend_fr?: PortableTextBlock[]
  makeAWeekend_en?: PortableTextBlock[]
}

export interface MediaKitPageData {
  _id: string
  heroImage?: SanityImage
  press_fr?: PortableTextBlock[]
  press_en?: PortableTextBlock[]
  mediaKitDescription_fr?: PortableTextBlock[]
  mediaKitDescription_en?: PortableTextBlock[]
  mediaKitUrl?: string
}

export interface GetInvolvedPageData {
  _id: string
  heroImage?: SanityImage
  friendTitle_fr?: string
  friendTitle_en?: string
  friendDescription_fr?: string
  friendDescription_en?: string
  friendImage?: SanityImage
  friendCtaLabel_fr?: string
  friendCtaLabel_en?: string
  friendCtaUrl_fr?: string
  friendCtaUrl_en?: string
  partnerTitle_fr?: string
  partnerTitle_en?: string
  partnerDescription_fr?: string
  partnerDescription_en?: string
  partnerImage?: SanityImage
  partnerCtaLabel_fr?: string
  partnerCtaLabel_en?: string
  partnerCtaUrl_fr?: string
  partnerCtaUrl_en?: string
  auctionTitle_fr?: string
  auctionTitle_en?: string
  auctionDescription_fr?: string
  auctionDescription_en?: string
  auctionImage?: SanityImage
  auctionCtaLabel_fr?: string
  auctionCtaLabel_en?: string
  auctionCtaUrl_fr?: string
  auctionCtaUrl_en?: string
  volunteerTitle_fr?: string
  volunteerTitle_en?: string
  volunteerDescription_fr?: string
  volunteerDescription_en?: string
  volunteerImage?: SanityImage
  volunteerCtaLabel_fr?: string
  volunteerCtaLabel_en?: string
  volunteerCtaUrl_fr?: string
  volunteerCtaUrl_en?: string
  friendBody_fr?: PortableTextBlock[]
  friendBody_en?: PortableTextBlock[]
  partnerBody_fr?: PortableTextBlock[]
  partnerBody_en?: PortableTextBlock[]
  auctionBody_fr?: PortableTextBlock[]
  auctionBody_en?: PortableTextBlock[]
  volunteerBody_fr?: PortableTextBlock[]
  volunteerBody_en?: PortableTextBlock[]
}

// Aggregated homepage data type
export interface HomepageData {
  edition: Edition | null
  featuredEvents: Event[]
  allEvents: ProgramEvent[]
  latestNews: NewsArticle[]
  partners: Partner[]
  siteSettings: SiteSettings | null
}
