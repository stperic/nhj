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

export interface SanityFileAsset {
  _type: 'file'
  asset: {
    _ref: string
    _type: 'reference'
  }
}

export interface HeroSlide {
  mediaType?: 'image' | 'video'
  image?: SanityImage
  video?: SanityFileAsset
  videoUrl?: string
  heading_en?: string
  heading_fr?: string
  subheading_en?: string
  subheading_fr?: string
  caption_en?: PortableTextBlock[]
  caption_fr?: PortableTextBlock[]
  captionColor?: string
  imageAlign?: string
  duration?: number
}

export interface HeroButton {
  _key: string
  visible?: boolean
  label_en: string
  label_fr: string
  url_en: string
  url_fr: string
  color?: string
  textColor?: string
}

export interface HomepageSection {
  _key: string
  key: string
  title_en?: string
  title_fr?: string
  subtitle_en?: string
  subtitle_fr?: string
  friendCardSize?: 'small' | 'medium' | 'large' | 'banner'
  partnerCardSize?: 'small' | 'medium' | 'large' | 'banner'
  auctionCardSize?: 'small' | 'medium' | 'large' | 'banner'
  volunteerCardSize?: 'small' | 'medium' | 'large' | 'banner'
}

export interface SiteSettings {
  _id: string
  timezone?: string
  theme?: string
  heroDefaultHeading_en?: string
  heroDefaultHeading_fr?: string
  heroDefaultSubheading_en?: string
  heroDefaultSubheading_fr?: string
  presentedByVisible?: boolean
  presentedByCaption_fr?: string
  presentedByCaption_en?: string
  presentedByLogoLight?: SanityImage
  presentedByLogoDark?: SanityImage
  announcementEnabled?: boolean
  announcement_en?: string
  announcement_fr?: string
  announcementLink_fr?: string
  announcementLink_en?: string
  announcementColor?: string
  announcementTextColor?: string
  navbarItems?: { _key: string; key: string }[]
  mobileMenuBg?: SanityImage
  homepageSections?: HomepageSection[]
  socialLinks?: {
    facebook?: string
    instagram?: string
    youtube?: string
  }
  heroSlides?: HeroSlide[]
  heroButtons?: HeroButton[]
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
  booked?: boolean
  featured?: boolean
  bio_en?: PortableTextBlock[]
  bio_fr?: PortableTextBlock[]
  photo?: SanityImage
  photoAlign?: string
  genre_en?: string
  genre_fr?: string
  website?: string
  instagram?: string
  spotify?: string
  facebook?: string
  bandcamp?: string
  isCoreMember?: boolean
}

export interface ArtistDetail extends Artist {
  events: Event[]
}

export interface Venue {
  _id: string
  name_en: string
  name_fr: string
  slug?: { current: string }
  address?: string
  coordinates?: { lat: number; lng: number }
  photo?: SanityImage
  photoAlign?: string
  description_en?: string
  description_fr?: string
}

export interface Event {
  _id: string
  title_en: string
  title_fr: string
  slug?: { current: string }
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
  cancelled?: boolean
  ticketStatus?: 'available' | 'soldOutSoon' | 'soldOut'
  venue?: Pick<Venue, '_id' | 'name_en' | 'name_fr' | 'slug'>
  artists?: Pick<Artist, '_id' | 'name' | 'slug' | 'photo'>[]
}

// Event with dereferenced venue + artists (used on program page & homepage)
export interface ProgramEvent {
  _id: string
  title_en: string
  title_fr: string
  slug: { current: string }
  startTime: string
  endTime?: string
  isFree: boolean
  price?: number
  ticketLabel_en?: string
  ticketLabel_fr?: string
  ticketUrl_en?: string
  ticketUrl_fr?: string
  cancelled?: boolean
  ticketStatus?: 'available' | 'soldOutSoon' | 'soldOut'
  coverImage?: SanityImage
  venue?: { _id: string; name_en: string; name_fr: string; slug?: { current: string } }
  artists?: Pick<Artist, '_id' | 'name' | 'slug' | 'photo' | 'genre_en' | 'genre_fr' | 'featured'>[]
}

// Full event detail with complete artist + venue data
export interface EventDetail {
  _id: string
  title_en: string
  title_fr: string
  slug: { current: string }
  description_en?: PortableTextBlock[]
  description_fr?: PortableTextBlock[]
  startTime: string
  endTime?: string
  isFree: boolean
  price?: number
  featured?: boolean
  useArtistPhoto?: boolean
  coverImage?: SanityImage
  coverImageAlign?: string
  cancelled?: boolean
  ticketLabel_en?: string
  ticketLabel_fr?: string
  ticketUrl_en?: string
  ticketUrl_fr?: string
  ticketStatus?: 'available' | 'soldOutSoon' | 'soldOut'
  venue?: Venue
  artists?: Artist[]
}

export interface VenueDetail extends Venue {
  events: ProgramEvent[]
}

export interface VenueListItem extends Venue {
  eventCount: number
}

export interface ArtistListItem {
  _id: string
  name: string
  slug: { current: string }
  photo?: SanityImage
  photoAlign?: string
  genre_en?: string
  genre_fr?: string
  featured?: boolean
  eventCount: number
}

export interface ProgramDay {
  date: string
  events: ProgramEvent[]
}

export interface Partner {
  _id: string
  name_fr: string
  name_en: string
  logo?: SanityImage
  url?: string
  level: 'platinum' | 'gold' | 'silver' | 'bronze'
  order?: number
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
  featured?: boolean
  promoteToBanner?: boolean
  bannerText_fr?: string
  bannerText_en?: string
  bannerColor?: string
  bannerTextColor?: string
  showcaseOnHomepage?: boolean
}

export interface FaqItem {
  _id: string
  pages?: string[]
  category_en?: string
  category_fr?: string
  question_en: string
  question_fr: string
  answer_en?: PortableTextBlock[]
  answer_fr?: PortableTextBlock[]
}

export interface Lodging {
  _id: string
  hidden?: boolean
  name_en: string
  name_fr: string
  type: 'hotel' | 'bnb' | 'camping' | 'cottage'
  url?: string
  description_en?: string
  description_fr?: string
  photo?: SanityImage
  promo?: boolean
  officialPartner?: boolean
  order?: number
}

export interface Shopping {
  _id: string
  hidden?: boolean
  name_en: string
  name_fr: string
  type?: 'boutique' | 'gallery' | 'market' | 'giftShop' | 'other'
  url?: string
  description_en?: string
  description_fr?: string
  photo?: SanityImage
  promo?: boolean
  officialPartner?: boolean
  order?: number
}

export interface Activity {
  _id: string
  hidden?: boolean
  name_en: string
  name_fr: string
  type?: 'outdoor' | 'culture' | 'wellness' | 'sports' | 'other'
  url?: string
  description_en?: string
  description_fr?: string
  photo?: SanityImage
  promo?: boolean
  officialPartner?: boolean
  order?: number
}

export interface Dining {
  _id: string
  hidden?: boolean
  name_en: string
  name_fr: string
  url?: string
  description_en?: string
  description_fr?: string
  cuisineType_en?: string
  cuisineType_fr?: string
  photo?: SanityImage
  promo?: boolean
  officialPartner?: boolean
  order?: number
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
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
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
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
  joinAdventure_fr?: PortableTextBlock[]
  joinAdventure_en?: PortableTextBlock[]
  boardMembers?: TeamMember[]
  founders_fr?: PortableTextBlock[]
  founders_en?: PortableTextBlock[]
  bottomImages?: GalleryImage[]
}

export interface ArchivesPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
  buttonLabel_en?: string
  buttonLabel_fr?: string
}

export interface VisitPageSection {
  _key: string
  key: string
  title_en?: string
  title_fr?: string
  content_en?: PortableTextBlock[]
  content_fr?: PortableTextBlock[]
  showListings?: boolean
  buttonLabel_en?: string
  buttonLabel_fr?: string
  buttonUrl?: string
}

export interface VisitPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
  mapEmbedUrl?: string
  visitPageSections?: VisitPageSection[]
}

export interface VisitPageResult {
  visitPage: VisitPageData | null
  lodging: Lodging[]
  dining: Dining[]
  shopping: Shopping[]
  activities: Activity[]
}

export interface MediaKitPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
  press_fr?: PortableTextBlock[]
  press_en?: PortableTextBlock[]
  mediaKitDescription_fr?: PortableTextBlock[]
  mediaKitDescription_en?: PortableTextBlock[]
  mediaKitUrl?: string
}

export interface GetInvolvedSection {
  _key: string
  key: string
  imagePosition?: 'auto' | 'left' | 'right'
}

export interface GetInvolvedPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
  sections?: GetInvolvedSection[]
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

export interface PartnersPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
}

export interface PartnersPageResult {
  partnersPage: PartnersPageData | null
  partners: Partner[]
  getInvolvedPage: Pick<GetInvolvedPageData,
    'partnerTitle_fr' | 'partnerTitle_en' |
    'partnerBody_fr' | 'partnerBody_en' |
    'partnerCtaLabel_fr' | 'partnerCtaLabel_en' |
    'partnerCtaUrl_fr' | 'partnerCtaUrl_en' |
    'partnerImage'
  > | null
}

export interface ContactPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
  intro_fr?: PortableTextBlock[]
  intro_en?: PortableTextBlock[]
}

export interface LegalPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
  body_fr?: PortableTextBlock[]
  body_en?: PortableTextBlock[]
}

export interface ProgramSection {
  _key: string
  key: string
}

export interface ProgramPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
  sections?: ProgramSection[]
  edition?: Edition
  maxColumns?: number
  testDateTime?: string
  previousEditionsDisplay?: 'button' | 'list' | 'hidden'
}

export interface ProgramColumn {
  days: ProgramDay[]
}

export interface NewsPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
}

export interface GalleryPhoto {
  _key: string
  image: SanityImage
  credit_en?: string
  credit_fr?: string
  year: number
  edition?: { _id: string; year: number }
  event?: { _id: string; title_en?: string; title_fr?: string }
}

export interface GalleryPageData {
  _id: string
  heroImage?: SanityImage
  heroImageAlign?: string
  heroTitle_en?: string
  heroTitle_fr?: string
  heroSubtitle_en?: string
  heroSubtitle_fr?: string
  images?: GalleryPhoto[]
}

// ── Archives ─────────────────────────────────────────

export interface ArchivedEdition {
  _id: string
  year: number
  startDate: string
  endDate: string
  about_en?: PortableTextBlock[]
  about_fr?: PortableTextBlock[]
}

export interface ArchiveEditionData {
  edition: ArchivedEdition | null
  events: ProgramEvent[]
}

// Aggregated homepage data type
export interface BookedArtist {
  _id: string
  name: string
  slug: { current: string }
  photo?: SanityImage
  genre_en?: string
  genre_fr?: string
  featured?: boolean
}

export interface HomepageData {
  testDateTime?: string
  edition: Edition | null
  editionId: string | null
  featuredEvents: Event[]
  allEvents: ProgramEvent[]
  bookedArtists: BookedArtist[]
  latestNews: NewsArticle[]
  partners: Partner[]
  siteSettings: SiteSettings | null
}
