import { groq } from 'next-sanity'

// Shared GROQ fragments to avoid repetition
const SITE_SETTINGS_PROJECTION = `{
  _id,
  timezone,
  theme,
  heroDefaultHeading_en,
  heroDefaultHeading_fr,
  heroDefaultSubheading_en,
  heroDefaultSubheading_fr,
  heroSlides[] {
    mediaType,
    image,
    video { asset },
    videoUrl,
    heading_en,
    heading_fr,
    subheading_en,
    subheading_fr,
    caption_en,
    caption_fr,
    captionColor,
    imageAlign,
    duration
  },
  heroButtons[] {
    _key,
    visible,
    label_en,
    label_fr,
    url_en,
    url_fr,
    color,
    textColor
  },
  heroAutoplay,
  heroTransitionInterval,
  presentedByVisible,
  presentedByCaption_fr,
  presentedByCaption_en,
  presentedByLogoLight,
  presentedByLogoDark,
  announcementEnabled,
  announcement_en,
  announcement_fr,
  announcementLink_fr,
  announcementLink_en,
  announcementColor,
  announcementTextColor,
  navbarItems,
  mobileMenuBg,
  homepageSections[] { _key, key, title_en, title_fr, subtitle_en, subtitle_fr, friendCardSize, partnerCardSize, auctionCardSize, volunteerCardSize },
  subscribeUrl_en,
  subscribeUrl_fr,
  socialLinks,
  contactEmail,
  contactPhone,
  address
}`

const NEWS_CARD_PROJECTION = `{
  _id,
  title_en,
  title_fr,
  slug,
  excerpt_en,
  excerpt_fr,
  coverImage,
  publishedAt,
  featured,
  ctaLabel_fr,
  ctaLabel_en,
  ctaUrl_fr,
  ctaUrl_en
}`

const EVENT_PROJECTION = `{
  _id,
  title_en,
  title_fr,
  slug,
  startTime,
  endTime,
  isFree,
  price,
  ticketLabel_en,
  ticketLabel_fr,
  ticketUrl_en,
  ticketUrl_fr,
  cancelled,
  ticketStatus,
  coverImage,
  venue->{_id, name_en, name_fr, slug},
  artists[]->{_id, name, slug, photo, genre_en, genre_fr, featured}
}`

export const HOMEPAGE_QUERY = groq`{
  "testDateTime": *[_type == "programPage"][0].testDateTime,
  "currentEditionRef": *[_type == "programPage"][0].edition._ref,
  "editionId": *[_type == "programPage"][0].edition._ref,
  "edition": *[_type == "programPage"][0].edition->{
    _id,
    year,
    startDate,
    endDate,
    live,
    about_en,
    about_fr,
    galleryImages
  },
  "featuredEvents": *[_type == "event" && confirmed == true && featured == true && edition._ref == *[_type == "programPage"][0].edition._ref] | order(startTime asc) {
    _id,
    title_en,
    title_fr,
    startTime,
    endTime,
    isFree,
    price,
    ticketLabel_en,
    ticketLabel_fr,
    ticketUrl_en,
    ticketUrl_fr,
    cancelled,
    ticketStatus,
    venue->{_id, name_en, name_fr, slug},
    artists[]->{_id, name, slug, photo}
  },
  "latestNews": *[_type == "newsArticle" && archived != true] | order(publishedAt desc)[0...3] ${NEWS_CARD_PROJECTION},
  "partners": *[_type == "partner"] | order(order asc) {
    _id,
    name_fr,
    name_en,
    logo,
    url,
    level
  },
  "allEvents": *[_type == "event" && confirmed == true && edition._ref == *[_type == "programPage"][0].edition._ref] | order(startTime asc) ${EVENT_PROJECTION},
  "bookedArtists": *[_type == "artist" && booked == true] | order(name asc) {
    _id,
    name,
    slug,
    photo,
    genre_en,
    genre_fr,
    featured
  },
  "siteSettings": *[_type == "siteSettings"][0] ${SITE_SETTINGS_PROJECTION}
}`

export const FESTIVAL_PAGE_QUERY = groq`*[_type == "festivalPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr,
  mission_fr,
  mission_en,
  story_fr,
  story_en,
  storyImage,
  bottomImages[] {
    _key,
    image,
    size
  }
}`

export const TEAM_PAGE_QUERY = groq`*[_type == "teamPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr,
  joinAdventure_fr,
  joinAdventure_en,
  boardMembers[] {
    _key,
    name,
    role_fr,
    role_en,
    photo
  },
  founders_fr,
  founders_en,
  bottomImages[] {
    _key,
    image,
    size
  }
}`

export const VISIT_PAGE_QUERY = groq`{
  "visitPage": *[_type == "visitPage"][0] {
    _id,
    heroImage,
    heroImageAlign,
    heroTitle_en,
    heroTitle_fr,
    heroSubtitle_en,
    heroSubtitle_fr,
    mapEmbedUrl,
    visitPageSections[] {
      _key, key, title_en, title_fr,
      content_en, content_fr,
      showListings,
      buttonLabel_en, buttonLabel_fr,
      buttonUrl
    }
  },
  "lodging": *[_type == "lodging" && hidden != true] | order(officialPartner desc, promo desc, order asc, name_en asc) {
    _id,
    name_en,
    name_fr,
    type,
    url,
    description_en,
    description_fr,
    photo,
    promo,
    officialPartner
  },
  "dining": *[_type == "dining" && hidden != true] | order(officialPartner desc, promo desc, order asc, name_en asc) {
    _id,
    name_en,
    name_fr,
    url,
    description_en,
    description_fr,
    cuisineType_en,
    cuisineType_fr,
    photo,
    promo,
    officialPartner
  },
  "shopping": *[_type == "shopping" && hidden != true] | order(officialPartner desc, promo desc, order asc, name_en asc) {
    _id,
    name_en,
    name_fr,
    type,
    url,
    description_en,
    description_fr,
    photo,
    promo,
    officialPartner
  },
  "activities": *[_type == "activity" && hidden != true] | order(officialPartner desc, promo desc, order asc, name_en asc) {
    _id,
    name_en,
    name_fr,
    type,
    url,
    description_en,
    description_fr,
    photo,
    promo,
    officialPartner
  }
}`

export const MEDIA_KIT_PAGE_QUERY = groq`*[_type == "mediaKitPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr,
  press_fr,
  press_en,
  mediaKitDescription_fr,
  mediaKitDescription_en,
  mediaKitUrl
}`

export const PARTNERS_PAGE_QUERY = groq`{
  "partnersPage": *[_type == "partnersPage"][0] {
    _id,
    heroImage,
    heroImageAlign,
    heroTitle_en,
    heroTitle_fr,
    heroSubtitle_en,
    heroSubtitle_fr
  },
  "partners": *[_type == "partner"] | order(order asc) {
    _id,
    name_fr,
    name_en,
    logo,
    url,
    level
  },
  "getInvolvedPage": *[_type == "getInvolvedPage"][0] {
    partnerTitle_fr,
    partnerTitle_en,
    partnerBody_fr,
    partnerBody_en,
    partnerCtaLabel_fr,
    partnerCtaLabel_en,
    partnerCtaUrl_fr,
    partnerCtaUrl_en,
    partnerImage
  }
}`

export const GET_INVOLVED_PAGE_QUERY = groq`*[_type == "getInvolvedPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr,
  sections[] { _key, key, imagePosition },
  friendTitle_fr,
  friendTitle_en,
  friendDescription_fr,
  friendDescription_en,
  friendImage,
  friendCtaLabel_fr,
  friendCtaLabel_en,
  friendCtaUrl_fr,
  friendCtaUrl_en,
  partnerTitle_fr,
  partnerTitle_en,
  partnerDescription_fr,
  partnerDescription_en,
  partnerImage,
  partnerCtaLabel_fr,
  partnerCtaLabel_en,
  partnerCtaUrl_fr,
  partnerCtaUrl_en,
  auctionTitle_fr,
  auctionTitle_en,
  auctionDescription_fr,
  auctionDescription_en,
  auctionImage,
  auctionCtaLabel_fr,
  auctionCtaLabel_en,
  auctionCtaUrl_fr,
  auctionCtaUrl_en,
  volunteerTitle_fr,
  volunteerTitle_en,
  volunteerDescription_fr,
  volunteerDescription_en,
  volunteerImage,
  volunteerCtaLabel_fr,
  volunteerCtaLabel_en,
  volunteerCtaUrl_fr,
  volunteerCtaUrl_en,
  friendBody_fr,
  friendBody_en,
  partnerBody_fr,
  partnerBody_en,
  auctionBody_fr,
  auctionBody_en,
  volunteerBody_fr,
  volunteerBody_en
}`

export const ALL_NEWS_QUERY = groq`*[_type == "newsArticle" && archived != true] | order(featured desc, publishedAt desc) ${NEWS_CARD_PROJECTION}`

export const PROMOTED_NEWS_QUERY = groq`*[_type == "newsArticle" && promoteToBanner == true][0] {
  _id,
  title_en,
  title_fr,
  slug,
  bannerText_fr,
  bannerText_en,
  bannerColor,
  bannerTextColor
}`

export const SHOWCASE_NEWS_QUERY = groq`*[_type == "newsArticle" && showcaseOnHomepage == true && archived != true] | order(publishedAt desc) ${NEWS_CARD_PROJECTION}`

export const NEWS_ARTICLE_BY_SLUG_QUERY = groq`*[_type == "newsArticle" && slug.current == $slug][0] {
  _id,
  title_en,
  title_fr,
  slug,
  excerpt_en,
  excerpt_fr,
  body_en,
  body_fr,
  coverImage,
  coverImageAlign,
  publishedAt,
  ctaLabel_fr,
  ctaLabel_en,
  ctaUrl_fr,
  ctaUrl_en
}`

export const PROGRAM_PAGE_QUERY = groq`{
  "programPage": *[_type == "programPage"][0] {
    _id,
    heroImage,
    heroImageAlign,
    heroTitle_en,
    heroTitle_fr,
    heroSubtitle_en,
    heroSubtitle_fr,
    sections[] { _key, key },
    edition->{
      _id,
      year,
      startDate,
      endDate,
      live,
      about_en,
      about_fr
    },
    maxColumns,
    testDateTime,
    previousEditionsDisplay
  },
  "events": *[_type == "event" && confirmed == true && edition._ref == *[_type == "programPage"][0].edition._ref] | order(startTime asc) ${EVENT_PROJECTION},
  "venues": *[_type == "venue"] | order(name_en asc) {
    _id,
    name_en,
    name_fr,
    slug,
    address,
    photo,
    photoAlign,
    description_en,
    description_fr
  },
  "faqs": *[_type == "faqItem" && "program" in pages] | order(category_en asc, question_en asc) {
    _id,
    category_en,
    category_fr,
    question_en,
    question_fr,
    answer_en,
    answer_fr
  },
  "archivedEditions": *[_type == "edition" && archive == true] | order(year desc) {
    _id,
    year,
    startDate,
    endDate
  }
}`

export const EVENT_DETAIL_QUERY = groq`*[_type == "event" && (slug.current == $slug || _id == $slug)][0] {
  _id,
  title_en,
  title_fr,
  slug,
  description_en,
  description_fr,
  startTime,
  endTime,
  isFree,
  price,
  featured,
  useArtistPhoto,
  coverImage,
  coverImageAlign,
  ticketLabel_en,
  ticketLabel_fr,
  ticketUrl_en,
  ticketUrl_fr,
  cancelled,
  ticketStatus,
  venue->{
    _id,
    name_en,
    name_fr,
    slug,
    address,
    photo,
    photoAlign,
    description_en,
    description_fr
  },
  artists[]->{
    _id,
    name,
    slug,
    photo,
    photoAlign,
    bio_en,
    bio_fr,
    genre_en,
    genre_fr,
    website,
    instagram,
    spotify,
    facebook,
    bandcamp
  }
}`

export const ARTIST_DETAIL_QUERY = groq`*[_type == "artist" && (slug.current == $slug || _id == $slug)][0] {
  _id,
  name,
  slug,
  photo,
  photoAlign,
  bio_en,
  bio_fr,
  genre_en,
  genre_fr,
  website,
  instagram,
  spotify,
  facebook,
  bandcamp,
  "events": *[_type == "event" && confirmed == true && references(^._id)] | order(startTime asc) {
    _id,
    title_en,
    title_fr,
    slug,
    startTime,
    endTime,
    isFree,
    price,
    ticketLabel_en,
    ticketLabel_fr,
    ticketUrl_en,
    ticketUrl_fr,
    cancelled,
    ticketStatus,
    venue->{_id, name_en, name_fr, slug}
  }
}`

export const NEWS_PAGE_QUERY = groq`*[_type == "newsPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr
}`

export const PRIVACY_PAGE_QUERY = groq`*[_type == "privacyPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr,
  body_fr,
  body_en
}`

export const ACCESSIBILITY_PAGE_QUERY = groq`*[_type == "accessibilityPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr,
  body_fr,
  body_en
}`

export const CONTACT_PAGE_QUERY = groq`*[_type == "contactPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr,
  intro_fr,
  intro_en
}`

export const FAQS_BY_PAGE_QUERY = groq`*[_type == "faqItem" && $page in pages] | order(category_en asc, question_en asc) {
  _id,
  category_en,
  category_fr,
  question_en,
  question_fr,
  answer_en,
  answer_fr
}`

export const GALLERY_PAGE_QUERY = groq`*[_type == "galleryPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr,
  images[] {
    _key,
    image,
    credit_en,
    credit_fr,
    year,
    edition->{_id, year},
    event->{_id, title_en, title_fr}
  }
}`

// ── Archives ─────────────────────────────────────────

export const ARCHIVES_PAGE_QUERY = groq`*[_type == "archivesPage"][0] {
  _id,
  heroImage,
  heroImageAlign,
  heroTitle_en,
  heroTitle_fr,
  heroSubtitle_en,
  heroSubtitle_fr,
  buttonLabel_en,
  buttonLabel_fr
}`

export const ARCHIVED_EDITIONS_QUERY = groq`*[_type == "edition" && archive == true] | order(year desc) {
  _id,
  year,
  startDate,
  endDate,
  about_en,
  about_fr
}`

export const ARCHIVE_EDITION_EVENTS_QUERY = groq`{
  "edition": *[_type == "edition" && year == $year && archive == true][0] {
    _id,
    year,
    startDate,
    endDate,
    about_en,
    about_fr
  },
  "events": *[_type == "event" && edition->year == $year && edition->archive == true] | order(startTime asc) ${EVENT_PROJECTION}
}`

export const VENUE_DETAIL_QUERY = groq`*[_type == "venue" && (slug.current == $slug || _id == $slug)][0] {
  _id,
  name_en,
  name_fr,
  slug,
  address,
  photo,
  photoAlign,
  description_en,
  description_fr,
  "events": *[_type == "event" && confirmed == true && venue._ref == ^._id && edition._ref == *[_type == "programPage"][0].edition._ref] | order(startTime asc) ${EVENT_PROJECTION}
}`

export const CURRENT_EDITION_VENUES_QUERY = groq`{
  "venues": *[_type == "venue" && _id in *[_type == "event" && confirmed == true && edition._ref == *[_type == "programPage"][0].edition._ref].venue._ref] | order(name_en asc) {
    _id,
    name_en,
    name_fr,
    slug,
    address,
    photo,
    photoAlign,
    description_en,
    description_fr,
    "eventCount": count(*[_type == "event" && confirmed == true && venue._ref == ^._id && edition._ref == *[_type == "programPage"][0].edition._ref])
  },
  "edition": *[_type == "programPage"][0].edition->{
    _id, year, live
  }
}`

export const CURRENT_EDITION_ARTISTS_QUERY = groq`{
  "artists": *[_type == "artist" && _id in *[_type == "event" && confirmed == true && edition._ref == *[_type == "programPage"][0].edition._ref].artists[]._ref] | order(name asc) {
    _id,
    name,
    slug,
    photo,
    photoAlign,
    genre_en,
    genre_fr,
    featured,
    "eventCount": count(*[_type == "event" && confirmed == true && references(^._id) && edition._ref == *[_type == "programPage"][0].edition._ref])
  },
  "edition": *[_type == "programPage"][0].edition->{
    _id, year, live
  }
}`

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0] ${SITE_SETTINGS_PROJECTION}`
