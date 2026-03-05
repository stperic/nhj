import { groq } from 'next-sanity'

export const HOMEPAGE_QUERY = groq`{
  "edition": *[_type == "edition"] | order(year desc)[0] {
    _id,
    year,
    startDate,
    endDate,
    live,
    about_en,
    about_fr,
    galleryImages
  },
  "featuredEvents": *[_type == "event" && featured == true] | order(startTime asc) {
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
    ticketStatus,
    venue->{name_en, name_fr},
    artists[]->{name, slug, photo}
  },
  "latestNews": *[_type == "newsArticle" && archived != true] | order(publishedAt desc)[0...3] {
    _id,
    title_en,
    title_fr,
    slug,
    excerpt_en,
    excerpt_fr,
    coverImage,
    publishedAt,
    ctaLabel_fr,
    ctaLabel_en,
    ctaUrl_fr,
    ctaUrl_en
  },
  "partners": *[_type == "partner"] | order(tier asc, order asc) {
    _id,
    name_fr,
    name_en,
    logo,
    url,
    tier
  },
  "allEvents": *[_type == "event" && edition._ref == *[_type == "edition"] | order(year desc)[0]._id] | order(startTime asc) {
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
    ticketStatus,
    venue->{name_en, name_fr},
    artists[]->{_id, name, slug, photo, genre_en, genre_fr}
  },
  "siteSettings": *[_type == "siteSettings"][0] {
    _id,
    heroSlides[] {
      mediaType,
      image,
      videoUrl,
      heading_en,
      heading_fr,
      subheading_en,
      subheading_fr
    },
    heroAutoplay,
    heroTransitionInterval,
    announcementEnabled,
    announcement_en,
    announcement_fr,
    announcementLink_fr,
    announcementLink_en,
    announcementStyle,
    homepageSections,
    subscribeUrl_en,
    subscribeUrl_fr,
    socialLinks,
    contactEmail,
    contactPhone,
    address
  }
}`

export const FESTIVAL_PAGE_QUERY = groq`*[_type == "festivalPage"][0] {
  _id,
  heroImage,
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

export const VISIT_PAGE_QUERY = groq`*[_type == "visitPage"][0] {
  _id,
  heroImage,
  mapEmbedUrl,
  gettingThere_fr,
  gettingThere_en,
  whereToStay_fr,
  whereToStay_en,
  makeAWeekend_fr,
  makeAWeekend_en
}`

export const MEDIA_KIT_PAGE_QUERY = groq`*[_type == "mediaKitPage"][0] {
  _id,
  heroImage,
  press_fr,
  press_en,
  mediaKitDescription_fr,
  mediaKitDescription_en,
  mediaKitUrl
}`

export const GET_INVOLVED_PAGE_QUERY = groq`*[_type == "getInvolvedPage"][0] {
  _id,
  heroImage,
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

export const ALL_NEWS_QUERY = groq`*[_type == "newsArticle" && archived != true] | order(publishedAt desc) {
  _id,
  title_en,
  title_fr,
  slug,
  excerpt_en,
  excerpt_fr,
  coverImage,
  publishedAt,
  ctaLabel_fr,
  ctaLabel_en,
  ctaUrl_fr,
  ctaUrl_en
}`

export const PROMOTED_NEWS_QUERY = groq`*[_type == "newsArticle" && promoteToBanner == true][0] {
  _id,
  title_en,
  title_fr,
  slug,
  bannerText_fr,
  bannerText_en
}`

export const SHOWCASE_NEWS_QUERY = groq`*[_type == "newsArticle" && showcaseOnHomepage == true && archived != true] | order(publishedAt desc) {
  _id,
  title_en,
  title_fr,
  slug,
  excerpt_en,
  excerpt_fr,
  coverImage,
  publishedAt,
  ctaLabel_fr,
  ctaLabel_en,
  ctaUrl_fr,
  ctaUrl_en
}`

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
  "edition": *[_type == "edition"] | order(year desc)[0] {
    _id,
    year,
    startDate,
    endDate,
    live,
    about_en,
    about_fr
  },
  "events": *[_type == "event" && edition._ref == *[_type == "edition"] | order(year desc)[0]._id] | order(startTime asc) {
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
    ticketStatus,
    venue->{name_en, name_fr},
    artists[]->{_id, name, slug, photo, genre_en, genre_fr}
  }
}`

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0] {
  _id,
  heroSlides[] {
    mediaType,
    image,
    videoUrl,
    heading_en,
    heading_fr,
    subheading_en,
    subheading_fr
  },
  heroAutoplay,
  heroTransitionInterval,
  announcementEnabled,
  announcement_en,
  announcement_fr,
  announcementLink_fr,
  announcementLink_en,
  announcementStyle,
  showShowcaseNews,
  showLatestNews,
  subscribeUrl_en,
  subscribeUrl_fr,
  socialLinks,
  contactEmail,
  contactPhone,
  address
}`
