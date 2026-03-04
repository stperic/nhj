# PRD: North Hatley Jazz Festival Website

**Version:** 1.0 — Review Draft
**Last updated:** 2026-03-03
**Author:** Eric St-Pierre

---

## 1. Overview

Rebuild the North Hatley Jazz Festival website (northhatleyjazz.ca) from WordPress/Divi/Weglot to a modern, bilingual (FR/EN) stack that is fast, easy for non-technical contributors to maintain, and supports interactive programming features.

### Goals

- **Easy to maintain** — Non-technical contributors can update content (events, news, partners) without coding
- **Bilingual** — Full FR/EN support with clean URL routing and field-level translations
- **Performant** — Fast load times, strong SEO, optimized images
- **Interactive programming** — Filterable, tabbed schedule with Artists/Schedule toggle
- **Accessible** — WCAG 2.1 AA compliant across all components
- **Low cost** — Leverage free tiers (Sanity, Vercel) for a small festival org

### Non-goals

- E-commerce / ticket sales (handled externally — but a gateway page is included)
- User accounts / login for visitors
- Live streaming integration
- Mobile app (PWA home-screen install is supported)

---

## 2. Tech Stack

| Layer | Tool | Notes |
|---|---|---|
| Framework | **Next.js 15** (App Router) | Static/ISR pages, React Server Components |
| CMS | **Sanity** | Hosted Studio, structured content, image CDN |
| i18n | **next-intl** | Locale routing (`/en/...`, `/fr/...`), message files for UI strings |
| Styling | **Tailwind CSS 4** | Utility-first, design tokens via CSS variables |
| Animations | **Framer Motion** | Layout animations for filters, page transitions, kinetic typography |
| Maps | **Leaflet** (or Google Maps) | Venue map on Venues page |
| Deployment | **Vercel** | Preview deploys, edge functions, OG image generation |
| Forms | **TBD** | Newsletter signup, volunteer form, contact form (Formspree, Mailchimp, or Sanity webhook) |
| Analytics | **TBD** | Vercel Analytics, Plausible, or Google Analytics |

---

## 3. Site Structure

### 3.1 Global Layout

```
┌──────────────────────────────────────────────────────────┐
│  [Announcement Banner]                    (dismissible)   │
├──────────────────────────────────────────────────────────┤
│  [☰] [🔍] [Program]       🎵 LOGO 🎵       [EN▾] f 📷 ▶  │
├──────────────────────────────────────────────────────────┤
│                                                          │
│                    [ Page Content ]                       │
│                                                          │
├──────────────────────────────────────────────────────────┤
│  Footer: Subscribe | Donate | About links | Get Involved | Social │
│  © 2026 North Hatley Jazz                  Privacy Policy │
└──────────────────────────────────────────────────────────┘
```

### 3.2 Navigation

#### Header Layout (3-zone, center-logo)

The header uses a **centered logo** layout inspired by the Festival International de Jazz de Montréal:

| Zone | Position | Contents |
|---|---|---|
| **Left** | Left-aligned | Hamburger menu icon (☰), search icon (🔍), "Program" shortcut button (pill/highlight) |
| **Center** | Centered | Festival logo (larger, prominent) |
| **Right** | Right-aligned | Language toggle (EN ▾ / FR ▾), social media icons (Facebook, Instagram, YouTube) |

**Desktop behavior:**
- Header has a dark navy background, or **glassmorphism** (`backdrop-filter: blur()`) over the hero for depth — frosted glass effect lets hero content show through subtly
- Logo is visually prominent in the center — the focal point
- "Program" shortcut button is highlighted (gold pill) as a quick-access CTA since it's the most visited page
- Social icons are compact (icon-only, no labels)

**Mobile behavior:**
- Same 3-zone layout but compressed
- Hamburger (☰) opens a **full-screen** slide-out menu with all nav items
- Logo shrinks but stays centered
- Social icons hidden on mobile (available in slide-out menu and footer)
- Language toggle stays visible in header

#### Hamburger Slide-Out Menu

When the ☰ is tapped/clicked, a full-screen overlay opens:

```
┌──────────────────────────┐
│  ✕ Close                 │
│                          │
│  Home                    │
│  Program                 │
│  Tickets                 │
│  News                    │
│  Get Involved        ▸   │
│    → Support the Festival│
│    → Volunteer           │
│  About                   │
│  Venues & Map            │
│  FAQ                     │
│  Contact                 │
│                          │
│  ─────────────────────── │
│  FR | EN                 │
│  f  📷  ▶  (social)     │
└──────────────────────────┘
```

**Accessibility requirements:**
- Focus traps inside the menu when open — Tab/Shift+Tab cycles within the menu only
- Focus moves to the close button (✕) when the menu opens
- Pressing Escape closes the menu
- Background content has `aria-hidden="true"` and `inert` attribute while menu is open
- Smooth slide-in animation (from left), respects `prefers-reduced-motion`
- Closes on item click or ✕ button

#### Navigation Items

**Primary nav (in hamburger + header pill):**

| Label (EN) | Label (FR) | Route (EN) | Route (FR) | Type |
|---|---|---|---|---|
| Home | Accueil | `/en` | `/fr` | Link |
| Program | Programmation | `/en/program` | `/fr/programmation` | Link (+ header shortcut pill) |
| Tickets | Billetterie | `/en/tickets` | `/fr/billetterie` | Link |
| News | Nouvelles | `/en/news` | `/fr/nouvelles` | Link |
| Get Involved | S'impliquer | — | — | Expandable group |
| → Support the Festival | → Soutenir le festival | `/en/get-involved/support` | `/fr/impliquez-vous/soutenir` | Sub-link |
| → Volunteer | → Bénévolat | `/en/get-involved/volunteer` | `/fr/impliquez-vous/benevole` | Sub-link |
| About | À propos | `/en/about` | `/fr/a-propos` | Link |

**Secondary nav (in hamburger only):**

| Label (EN) | Label (FR) | Route (EN) | Route (FR) |
|---|---|---|---|
| Venues & Map | Lieux et carte | `/en/venues` | `/fr/lieux` |
| Gallery | Galerie | `/en/gallery` | `/fr/galerie` |
| FAQ | FAQ | `/en/faq` | `/fr/faq` |
| Travel & Lodging | Se rendre et hébergement | `/en/visit` | `/fr/visiter` |
| Contact | Contact | `/en/contact` | `/fr/contact` |

**Language switcher:** EN ▾ / FR ▾ dropdown in header (right zone). Preserves current page path when switching. Non-active language displayed in its own language (e.g. when viewing EN, toggle shows "FR"). Screen reader announces "Passer en français" / "Switch to English."

**Announcement banner:** Above the header. Editable from Sanity (text + optional link). Dismissible per session (stored in sessionStorage). Can be hidden globally via siteSettings.

### 3.3 Footer

5-column layout on desktop, stacked on mobile:

| Column | Content |
|---|---|
| **Subscribe** | Heading + newsletter email input + subscribe button |
| **Donate** | Heading + Donate CTA button (links to external donation page) |
| **About** | Links: Program, About Us, Our Artists, News & Updates, Venues |
| **Get Involved** | Links: Sponsor, Volunteer, Become a Member, Tickets & Donations |
| **Follow Us** | Facebook, Instagram, YouTube icons |

**Bottom bar:** `© {year} North Hatley Jazz. All rights reserved` | Privacy Policy | Accessibility Statement

---

## 4. Pages

### 4.1 Homepage (`/en`, `/fr`)

| # | Section | Description | CMS-managed? |
|---|---|---|---|
| 1 | **Hero carousel** | Full-width **image/video slideshow** — auto-advances every 5 seconds with crossfade. Festival name, dates, CTA overlaid. Persistent date/location bar below: "August 6–9, 2026 · North Hatley, Quebec" | Yes — ordered array of media items with overlay text |
| 2 | **Countdown / Status bar** | Before festival: countdown timer to opening day. During festival: "Happening Now" with current event + "Up Next" with next event (auto-updates). After festival: "See you in {year+1}" + newsletter CTA. | Semi — dates from `edition`, events from `event` documents |
| 3 | **Featured events** | 3–4 highlighted event cards in a **horizontal scroll** container (drag on desktop, swipe on mobile). "See Full Program →" CTA at the end. | Yes — editors flag events as `isFeatured` |
| 4 | **About snippet** | 1–2 paragraph festival description + "Learn More →" link to About page | Yes — rich text (FR/EN) |
| 5 | **Latest news** | 2–3 most recent news cards in a horizontal row. "All News →" CTA. | Auto — pulled from latest `newsArticle` documents |
| 6 | **Get Involved strip** | Full-width band with 3 CTAs side by side: Volunteer / Donate / Become a Partner. Each with icon, short text, and button. | Yes — text + links from Sanity |
| 7 | **Photo/video highlight** | Full-width photo from last edition, or a 30-second sizzle reel (muted autoplay, controls visible). Gives first-time visitors a feel for the festival. | Yes — image or video from Sanity |
| 8 | **Partners** | Tiered sponsor logos, **each tier in a horizontal auto-scrolling marquee slider**. Tiers: Principal, Public, Business, Community. | Yes — partner documents with tier, logo, link |
| 9 | **Newsletter signup** | Full-width dark band with heading, short pitch, email input + subscribe button. Not just the footer — a prominent homepage CTA. | Partially — text from Sanity, form integration TBD |

#### Hero Carousel Details

- **Media types:** Sanity image assets + Sanity file assets (MP4 video, ≤30s recommended)
- **Behavior:** Auto-advances every 5s, crossfade transition, loops infinitely
- **Controls:** Dot indicators (real buttons with `aria-label="Slide 1 of N"`, `aria-current="true"` on active), **visible pause/play button**, swipe on mobile
- **Overlay:** Title, subtitle, CTA button — configurable per slide or global
- **Performance:** Images via Sanity CDN (auto WebP/AVIF, responsive srcset). Videos lazy-loaded, muted autoplay, poster frame from Sanity
- **Mobile video:** On mobile connections, serve poster image only — do not load video. Use `<source media="(min-width: 768px)">` to conditionally load video on tablet+
- **Fallback:** If only 1 slide, renders as static hero (no carousel UI)
- **Accessibility:**
  - `role="region"` with `aria-label` (localized: "Festival highlights" / "Points saillants du festival")
  - Auto-advance pauses when any element inside receives focus (not just hover)
  - Respects `prefers-reduced-motion` — stops autoplay, shows static first slide
  - Visible pause/play button (not hover-dependent — keyboard accessible)

#### Countdown / Status Bar Details

- **Before festival:** Animated countdown (days, hours, minutes) + "Get Your Tickets →" CTA
- **During festival:** Shows current event name + venue ("Now: Auburn Trio at Dreamland Park") and next event ("Up Next: Isabella Hallia Quartet, 7:15 PM"). Auto-refreshes every minute. Links to today's schedule.
- **After festival:** "Thank you! See you August X–X, {year+1}" + newsletter signup CTA
- **Logic:** Driven by `edition.startDate` / `edition.endDate` and current `event` documents

#### Partner Marquee Slider Details

- **Layout:** One horizontal slider row per tier, with tier heading above
- **Behavior:** Continuous auto-scroll (marquee), pauses on hover, infinite loop
- **Logos:** Uniform height per tier (e.g. Principal=80px, Business=50px, Community=40px), auto-width
- **Responsive:** Fewer visible logos on mobile, same scroll behavior. Sufficient vertical padding to avoid conflict with touch scroll
- **Library:** CSS-only marquee (preferred for performance) or lightweight lib (e.g. Embla Carousel)
- **CMS control:** Editors add/remove/reorder partners per tier, upload logos, set optional link URL
- **Accessibility:** Respects `prefers-reduced-motion` — stops all marquee animation and shows a **static grid** of logos instead. Provides a visible pause button per row for keyboard users (WCAG 2.1 SC 2.2.2)

### 4.2 Program (`/en/program`, `/fr/programmation`)

Inspired by the [Festival International de Jazz de Montréal](https://montrealjazzfest.com/en/program/schedule) schedule UI, adapted for NHJ's smaller 4-day festival.

#### View Toggle

A pill/segmented control at the top lets users switch between two views:

| View | Description | Best for |
|---|---|---|
| **Schedule** (default) | Timeline view grouped by day, events sorted by time | "What's happening when?" |
| **Artists** | Card grid of all performing artists with photos | "Who's playing?" — browse & discover |

#### Controls Bar (sticky on scroll)

```
┌──────────────────────────────────────────────────────────┐
│  [🎵 Artists]  [⏰ Schedule]                              │
├──────────────────────────────────────────────────────────┤
│  [Venue ▾]  [Free & paid ▾]  [🔍]        ● Free  ● Paid │
└──────────────────────────────────────────────────────────┘
```

| Control | Type | Behavior |
|---|---|---|
| **View toggle** | Segmented pill (Artists / Schedule) | Switches between grid and timeline views |
| **Venue filter** | Dropdown | Filter by venue (Dreamland Park, Ste-Elisabeth Church, etc.). Multi-select. Shows count of active filters |
| **Free & Paid filter** | Dropdown | "All", "Free only", "Paid only" |
| **Search** | Expandable search icon → text field | Filters events/artists by name in real-time. Debounced, client-side |
| **Legend** | Color dots + text labels | Persistent visual reference: blue dot + "Free", gold dot + "Paid" (color alone is never the only indicator — WCAG 1.4.1) |

#### Day Picker (Schedule view only)

```
┌─────────────┬─────────────┬─────────────┬─────────────┐
│  Wednesday  │  Thursday   │   Friday    │  Saturday   │ ← → arrows
│   Aug 5     │   Aug 7     │   Aug 8     │   Aug 9     │   on mobile
└─────────────┴─────────────┴─────────────┴─────────────┘
```

- **Desktop:** Horizontal row of day cards, all visible. Click to scroll to that day's events below
- **Mobile:** Horizontally scrollable day pills (min 44×44px touch targets). Swipe to see more days. Tap to jump
- **Active state:** Selected day is highlighted (filled background)
- **Smart default:** Auto-selects "today" during festival dates; otherwise shows first day

#### Schedule View — Event Cards

Events are listed vertically per day, grouped by time slot:

```
── 4:30 pm [Free] ──────────────────────────
┌──────────────────────────────────┐
│  [Photo]  Artist Name            │
│           4:30 – 5:30 pm         │
│           📍 Sainte Elisabeth    │
│           [Free]                 │
│           [📅 Add to Calendar]   │
│           [↗ Share]              │
│           [SOLD OUT badge]       │
└──────────────────────────────────┘

── 6:00 pm [Paid] ──────────────────────────
┌──────────────────────────────────┐
│  [Photo]  Another Artist         │
│           ...                    │
└──────────────────────────────────┘
```

| Element | Details |
|---|---|
| **Time separator** | Dashed line with time label + text label "Free" or "Paid" alongside colored dot (not color alone) |
| **Event card** | Artist photo (thumbnail), artist name, time range, venue with pin icon, free/paid badge, optional "SOLD OUT" overlay |
| **Card click** | Expands inline (accordion-style) with full description — keeps user in schedule flow |
| **Expanded state** | Full description, "Add to Calendar" (.ics download), "Share" (native share API on mobile, copy-link on desktop), venue quick-view link |
| **Venue quick-view** | Tapping the venue name shows a tooltip/popover with venue photo, address, and mini-map. Avoids requiring a separate page visit |
| **Desktop** | Multi-column (events side-by-side per day, like FIJM) |
| **Mobile** | Single-column stacked cards, full-width |

#### Artists View — Card Grid

```
┌──────────┐  ┌──────────┐  ┌──────────┐
│  [Photo] │  │  [Photo] │  │  [Photo] │
│  Artist  │  │  Artist  │  │  Artist  │
│  Name    │  │  Name    │  │  Name    │
│  Aug 8   │  │  Aug 7-9 │  │  Aug 9   │
│  7:00 pm │  │          │  │  3:00 pm │
└──────────┘  └──────────┘  └──────────┘
```

- **Grid:** 3 columns desktop, 2 tablet, 1 mobile
- **Card:** Artist photo, name, performance date(s), time, venue
- **Sort:** Alphabetical by default
- **Click:** Opens an **artist detail modal/drawer** with: full bio (FR/EN), photo, links (Spotify, website, Instagram), list of their events at this edition with times/venues. "View in Schedule →" link scrolls to their event in the Schedule view.
- **Horizontal scroll option:** On homepage "Featured Events" section, artists are in a drag-to-scroll container

#### Responsive Behavior Summary

| Feature | Desktop (≥1024px) | Tablet (768–1023px) | Mobile (<768px) |
|---|---|---|---|
| View toggle | Pill bar | Pill bar | Pill bar |
| Filters | Inline dropdowns | Inline dropdowns | Collapsible filter bar — single compact row (~44px) showing active filter count + "Filters" button |
| Day picker | All days visible | All days visible | Horizontal scroll pills (44×44px min touch targets) |
| Schedule | Multi-column per day | 2 columns | Single column, stacked |
| Artists grid | 3 columns | 2 columns | Single column |
| Search | Expandable inline | Expandable inline | Full-width overlay |

#### Animations & Polish

- **Filter transitions:** Layout animations with Framer Motion (`AnimatePresence` + `layout` prop) — cards smoothly reposition when filters change, not just snap
- **Day scroll:** Smooth scroll to day section when tapping a day pill
- **Card hover (desktop):** Subtle lift/shadow on event cards
- **Sticky controls:** Filter bar sticks to top on scroll so it's always accessible
- **Skeleton loading:** Grey shimmer placeholder cards (`animate-pulse`) while events load via client-side filtering
- **Empty state:** Friendly message if no events match filters ("No events match your filters. Try adjusting your selection." / "Aucun événement ne correspond à vos filtres.")
- **Back to top:** Floating "↑" button appears after scrolling past the fold

### 4.3 News & Events (`/en/news`, `/fr/nouvelles`)

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner with page title | Yes |
| **Article grid** | Card layout: image, title, excerpt, date, "Read More" link | Yes — article documents |

**Individual article page** (`/en/news/[slug]`):
- Hero image
- Title, date, author (optional)
- Rich text body (Portable Text)
- Share buttons (native share API)
- Back to news link
- Related articles (2–3, based on recency)

### 4.4 About (`/en/about`, `/fr/a-propos`)

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner with "About the Festival" | Yes |
| **Story** | Rich text — "How It All Began" narrative | Yes |
| **Mission** | Full-width dark band with mission statement | Yes |
| **Artists** | Card grid for core/recurring artists: photo, name, bio excerpt, links (Spotify, website). Clicking opens the same artist modal/drawer as the Program page. | Yes — artist documents with `isCore: true` |
| **Bento grid** (optional) | Mixed-size cards showing: key stats, quotes, photos, video clip from past editions. Visually dynamic layout. | Yes — configurable blocks from Sanity |

### 4.5 Tickets (`/en/tickets`, `/fr/billetterie`)

Gateway page for ticket information, even though sales are handled externally.

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner "Tickets & Passes" | Yes |
| **Pricing tiers** | Cards for each ticket type: single event, day pass, full festival pass, free events info. Each with price, description, "Buy" CTA linking to external ticketing platform. | Yes |
| **Ticket FAQ** | Collapsible accordion: refund policy, will-call, accessibility, age restrictions | Yes — FAQ items |
| **CTA** | "Most concerts are free!" messaging + link to Program | Yes |

### 4.6 Venues & Map (`/en/venues`, `/fr/lieux`)

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner "Venues & Map" | Yes |
| **Interactive map** | Leaflet/Google Map with pins for each venue. Click pin → venue name, photo, address. | Auto — generated from `venue` documents with coordinates |
| **Venue list** | Below the map: card for each venue with photo, name, address, description, upcoming events at this venue | Yes — venue documents |

### 4.7 Get Involved — Support (`/en/get-involved/support`, `/fr/impliquez-vous/soutenir`)

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner "Support the Festival" | Yes |
| **Intro** | Description paragraph | Yes |
| **4 support options** | Cards: Become a Friend, Join Festival Partners, Silent Auction, Volunteer — each with description + CTA | Yes |

### 4.8 Get Involved — Volunteer (`/en/get-involved/volunteer`, `/fr/impliquez-vous/benevole`)

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner | Yes |
| **Description** | What volunteering involves, benefits | Yes — rich text |
| **Sign-up** | Embedded form or link to external form | TBD |

### 4.9 Gallery (`/en/gallery`, `/fr/galerie`)

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner "Gallery" | Yes |
| **Edition picker** | Tabs or dropdown to select year (2025, 2026…) | Auto — from `edition` documents |
| **Photo grid** | Masonry or uniform grid of photos. Click to open lightbox (full-screen with prev/next). | Yes — gallery images array on `edition` |
| **Video highlights** | Optional embedded video reel per edition | Yes — video asset on `edition` |

### 4.10 FAQ (`/en/faq`, `/fr/faq`)

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner "FAQ" | Yes |
| **Accordion list** | Grouped by category (General, Getting There, Accessibility, Tickets, etc.). Each question expands to show the answer. | Yes — FAQ documents with `category` and `question_en/fr`, `answer_en/fr` |

Suggested FAQ categories:
- **General** — What is the festival? When is it? Is it family-friendly?
- **Getting There** — Driving directions from Sherbrooke/Montreal, parking, bus options
- **Accessibility** — Wheelchair access, hearing assistance, service animals
- **Tickets** — Pricing, free events, refund policy
- **Food & Drink** — What's available on-site, BYO policy
- **Weather** — Rain policy, what to bring
- **Lodging** — Where to stay nearby

### 4.11 Travel & Lodging (`/en/visit`, `/fr/visiter`)

Critical for a village festival — visitors need practical info.

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner "Visit North Hatley" | Yes |
| **Getting there** | Driving directions from key cities (Montreal, Sherbrooke, Quebec City), bus/shuttle info, parking locations | Yes — rich text |
| **Where to stay** | Curated list of accommodations: B&Bs, inns, hotels, Airbnb recommendations. Each with name, link, distance from festival. | Yes — lodging items array |
| **Where to eat** | Recommended restaurants and cafés nearby | Yes — dining items array |
| **Map** | Reuse the venue map component, with lodging/parking pins added | Auto — from venue + lodging data |

### 4.12 Contact (`/en/contact`, `/fr/contact`)

| Section | Description | CMS-managed? |
|---|---|---|
| **Hero** | Banner "Contact Us" | Yes |
| **Contact form** | Name, email, subject, message. Sends to festival email. | Form integration TBD |
| **Direct info** | Email address, mailing address, social media links | Yes — from siteSettings |

### 4.13 Privacy Policy (`/en/privacy`, `/fr/confidentialite`)

- Simple rich text page managed in Sanity

### 4.14 Accessibility Statement (`/en/accessibility`, `/fr/accessibilite`)

- Statement of WCAG 2.1 AA commitment
- Known limitations
- Contact info for accessibility issues
- Managed as a `page` document in Sanity

### 4.15 Custom 404 Page

- Festival logo
- Friendly message in both languages (detected from URL prefix)
- Links to homepage and program
- Search bar

---

## 5. Content Model (Sanity)

### 5.1 Document Types

| Type | Purpose | Key Fields |
|---|---|---|
| `siteSettings` | Global config (singleton) | `announcementText_en/fr`, `announcementLink`, `announcementVisible`, `socialLinks[]`, `donateUrl`, `newsletterUrl`, `contactEmail`, `mailingAddress` |
| `edition` | Festival year/edition | `year`, `title_en/fr`, `startDate`, `endDate`, `description_en/fr`, `heroSlides[]`, `galleryImages[]`, `highlightVideo` |
| `heroSlide` | Object (inline in edition) | `mediaType` (image\|video), `image`, `video` (MP4), `videoPoster`, `overlayTitle_en/fr`, `overlaySubtitle_en/fr`, `ctaText_en/fr`, `ctaLink` |
| `event` | Individual performance/activity | `title_en/fr`, `edition` (ref), `date`, `startTime`, `endTime`, `venue` (ref), `artists` (ref[]), `description_en/fr`, `isFree`, `isSoldOut`, `isFeatured`, `ticketUrl` |
| `artist` | Performer profile | `name`, `slug`, `bio_en/fr`, `photo`, `website`, `spotifyUrl`, `instagramUrl`, `isCore` (for About page) |
| `venue` | Performance location | `name_en/fr`, `address`, `description_en/fr`, `photo`, `coordinates` (lat/lng) |
| `partner` | Sponsor/partner | `name`, `logo` (Sanity image), `url`, `tier` (principal\|public\|business\|community), `order` |
| `newsArticle` | News/blog post | `title_en/fr`, `slug_en/fr`, `excerpt_en/fr`, `body_en/fr` (Portable Text), `coverImage`, `publishedAt`, `author` |
| `faqItem` | FAQ entry | `category_en/fr`, `question_en/fr`, `answer_en/fr` (Portable Text), `order` |
| `lodging` | Accommodation listing | `name`, `type` (hotel\|bnb\|inn\|other), `url`, `description_en/fr`, `distanceFromFestival` |
| `dining` | Restaurant listing | `name`, `url`, `description_en/fr`, `cuisineType` |
| `page` | Generic content page | `title_en/fr`, `slug_en/fr`, `body_en/fr` (Portable Text), `heroImage` |

### 5.2 Media Management

**All media is managed in Sanity.** Editors upload images and videos directly in the Studio.

| Media type | Storage | Delivery | Notes |
|---|---|---|---|
| **Images** (hero, partners, artists, news, gallery) | Sanity image asset | Sanity CDN — auto WebP/AVIF, responsive `srcset`, crop/hotspot | Editors set crop & focal point in Studio |
| **Videos** (hero carousel, highlight reel) | Sanity file asset (MP4) | Sanity file CDN | Keep ≤30s, ≤20MB. Muted autoplay, poster image as fallback |
| **Partner logos** | Sanity image asset | Sanity CDN, SVG pass-through | Prefer SVG uploads for crisp logos at any size |

Sanity's free tier includes **500K API requests/month** and **20GB bandwidth** — more than sufficient for a festival site.

### 5.3 Bilingual Strategy

**Field-level localization** — each translatable field has `_en` and `_fr` variants:

```
title_en: "Friday Jazz Evenings"
title_fr: "Les vendredis jazz"
```

**Rationale:** The site is small, content rarely diverges between languages, and this is simpler for contributors than managing separate documents per locale.

**UI strings** (buttons, labels, nav) are stored in `next-intl` JSON message files (`messages/en.json`, `messages/fr.json`), managed in code.

**Sanity Studio UX for bilingual editing:**
- Use a **tabbed UI** for large Portable Text fields (show one language at a time within the same document, not two stacked editors)
- Configure `slug_fr` to auto-generate from `title_fr` (not `title_en`)

**Missing translation fallback:**
- If a field (e.g. `body_fr`) is empty, fall back to the other language with a notice banner: *"This content is not yet available in French."* / *"Ce contenu n'est pas encore disponible en anglais."*
- Never hide content entirely due to a missing translation — always show something
- Call this out in editor onboarding documentation

**Non-localized fields:**
- Artist `name` — same in both languages (artist names don't change)
- Partner `name` and `logo` — same in both languages
- Dates, times, coordinates — universal

---

## 6. Design Direction

### 6.1 Visual Identity

- **Primary colors:** Dark navy (`#1a2744`), gold/warm amber for CTAs and accents (ensure **4.5:1 contrast ratio** against all backgrounds — copper #b87333 on white fails at ~3.2:1, so darken to ~#8a5a2b or use gold on dark backgrounds only)
- **Typography:** Serif for headings (elegant, jazzy feel), sans-serif for body text
- **Photography:** Full-width hero images of the lake, gazebo, performers — warm summer evening mood
- **Tone:** Welcoming, community-driven, culturally rich
- **Dark mode consideration:** Jazz + evening performances naturally lend themselves to a darker palette. Consider defaulting to dark navy backgrounds with cream text, using white content areas sparingly

### 6.2 Design Flourishes

- **Kinetic typography on hero:** Festival name animates with staggered letter reveals or subtle parallax on load. Uses Framer Motion with `prefers-reduced-motion` fallback (static text)
- **Glassmorphism header:** Frosted-glass effect (`backdrop-filter: blur()`) on the navbar over hero sections — creates depth, works well with photography-heavy pages
- **Horizontal scroll sections:** Featured events and artist highlights use drag-to-scroll containers, implying "there's more to discover"
- **Bento grid:** On About page, mixed-size cards showing stats, quotes, photos, and video clips in an asymmetric grid layout
- **Layout animations:** When filtering events on the Program page, cards smoothly reposition (Framer Motion `layout` prop) rather than snapping

### 6.3 Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| **Desktop** (≥1024px) | Full 3-zone header, multi-column layouts, side-by-side partner marquees |
| **Tablet** (768–1023px) | Slightly condensed, 2-column grids, full header |
| **Mobile** (<768px) | Hamburger menu, single-column, stacked footer, collapsed filters |

### 6.4 Key UI Components

- **Announcement bar** — Above header, dark background, dismissible (✕ button), CMS-editable
- **Navbar** — 3-zone layout: hamburger+search+Program pill (left), centered logo (center), language+social icons (right). Glassmorphism or dark navy. Full-screen slide-out menu on hamburger click
- **Hero carousel** — Full-width image/video slideshow with crossfade (5s). Dot indicators, visible pause/play button, swipe on mobile. `<video>` muted autoplay for video slides (tablet+ only)
- **Countdown bar** — Context-aware: countdown / "Happening Now" / "See you next year"
- **Hero sections (inner pages)** — Full-width static image with overlay text, per-page
- **Partner marquee sliders** — One continuous-scroll row per tier. Pause on hover. Static grid fallback for `prefers-reduced-motion`
- **Event card** — Compact card with left color border + text badge (free/paid), time, artist thumbnail, venue. Expands inline on click
- **Artist card** — Photo, name, date/time summary. Opens modal/drawer with full bio + events
- **Artist detail modal** — Full bio (FR/EN), photo, social/music links, list of their events at this edition
- **Venue quick-view** — Tooltip/popover on venue name click: photo, address, mini-map
- **News card** — Image top, title, excerpt, date, CTA button
- **Day picker pills** — Horizontal scrollable day selector with highlighted active state
- **FAQ accordion** — Grouped by category, smooth expand/collapse animation
- **Lightbox** — For gallery photos: full-screen with prev/next, close on Escape, swipe on mobile
- **Skeleton loaders** — Grey shimmer placeholders during client-side data loads
- **Back to top** — Floating button on long pages (Program, Gallery)
- **Empty state** — Friendly bilingual message when filters match nothing
- **404 page** — Branded with logo, bilingual message, links to home + program + search

---

## 7. SEO & Performance

### 7.1 Core Performance

- **Static generation (SSG/ISR)** for all pages — rebuild on Sanity webhook
- **Sanity image CDN** — auto WebP/AVIF, responsive srcset
- **Lighthouse target:** 90+ on Performance, Accessibility, Best Practices, SEO

### 7.2 SEO

- **next-intl** generates proper `hreflang` tags and locale-prefixed URLs
- **Metadata** — Per-page title/description from Sanity, with festival dates in homepage `<title>`: "North Hatley Jazz Festival | August 6–9, 2026"
- **Open Graph images** — Dynamic OG images generated per event via `@vercel/og` — branded card with artist name, date, venue for social sharing
- **Sitemap** — Auto-generated at `/sitemap.xml` with both locale variants
- **RSS feed** — `/feed.xml` for the news section, generated from `newsArticle` documents (useful for local media outlets)
- **Schema.org structured data (JSON-LD):**
  - `Festival` on homepage
  - `Event` / `MusicEvent` on each event (in Program page and individual event expansions)
  - `Organization` in footer/site-wide
  - `BreadcrumbList` on all pages
  - `FAQPage` on the FAQ page

### 7.3 PWA

- **Favicon set** — Including apple-touch-icon for iOS home screen
- **`manifest.json`** — Festival name, icon, theme color. Allows "Add to Home Screen" on mobile
- **Not a full PWA** — No offline support or service worker needed; just home-screen install

### 7.4 Print Stylesheet

- `@media print` for the Program/Schedule page: strips navigation, darkens text, formats events in a compact list. Jazz festival audience skews older — some attendees will print the schedule.

---

## 8. Accessibility (WCAG 2.1 AA)

### 8.1 Global Requirements

- All interactive elements have minimum **44×44px** touch targets
- All color-coded information has a **text alternative** (never color alone — WCAG 1.4.1)
- All CTA colors meet **4.5:1 contrast ratio** against their backgrounds (WCAG 1.4.3)
- All animations respect **`prefers-reduced-motion`** — fallback to static/instant transitions
- Keyboard navigation works across all pages and components
- Screen reader tested with VoiceOver (macOS/iOS) and NVDA (Windows)

### 8.2 Component-Specific

| Component | Requirements |
|---|---|
| **Hero carousel** | `role="region"`, `aria-label`, visible pause/play button, auto-pause on focus, dot indicators as real buttons with `aria-label` and `aria-current` |
| **Partner marquee** | Visible pause button per row, static grid fallback for `prefers-reduced-motion` (WCAG 2.2.2) |
| **Slide-out menu** | Focus trap, Escape to close, `aria-hidden` + `inert` on background, focus moves to close button on open |
| **Language toggle** | Screen reader announces "Switch to French" / "Passer en anglais" |
| **Event cards** | Free/Paid badges use text + color (not color alone), time separators include text labels |
| **FAQ accordion** | `aria-expanded`, `aria-controls`, keyboard Enter/Space to toggle |
| **Lightbox** | Focus trap, Escape to close, arrow keys for prev/next, `aria-label` on controls |
| **Modals/drawers** | Focus trap, Escape to close, return focus to trigger element on close |

### 8.3 Accessibility Statement Page

Dedicated page (Section 4.14) with:
- WCAG 2.1 AA commitment statement
- Known limitations
- How to report accessibility issues
- Contact info

---

## 9. Contributor Workflow

### Who edits what

| Role | What they edit | How |
|---|---|---|
| **Content editor** | News articles, event details, partner logos, page text, FAQ, lodging/dining listings | Sanity Studio (web UI) |
| **Festival admin** | Announcement banner, site settings, featured events, hero slides, gallery uploads | Sanity Studio |
| **Developer** | Layout, components, new features, UI strings/translations, schema changes | Code (Next.js + Sanity schemas) |

### Sanity Studio access

- Hosted at `studio.northhatleyjazz.ca` (or embedded at `/studio`)
- Role-based access: Editor, Admin
- Preview: Draft content visible via Sanity preview mode before publishing
- Bilingual editing: Tabbed UI for EN/FR rich text fields

### Onboarding checklist for editors

- How to create/edit events and assign artists + venues
- How to upload and crop images (hotspot tool)
- How to manage hero carousel slides (image vs video)
- How to add/reorder partners by tier
- Slug auto-generation per language
- What happens with missing translations (fallback behavior)

---

## 10. Milestones

| Phase | Scope | Target |
|---|---|---|
| **Phase 1 — Foundation** | Project setup, Sanity schemas, global layout (header/footer/nav), homepage (all 9 sections), bilingual routing, 404 page | — |
| **Phase 2 — Program** | Program page (Schedule + Artists views, filters, day picker, event cards, artist modal, venue quick-view), Tickets gateway page | — |
| **Phase 3 — Content Pages** | About + Artists, News listing + detail, Gallery + lightbox | — |
| **Phase 4 — Community Pages** | Get Involved (Support + Volunteer), Venues & Map, FAQ, Travel & Lodging, Contact, forms integration | — |
| **Phase 5 — Polish** | SEO (structured data, OG images, sitemap, RSS), performance optimization, accessibility audit, print stylesheet, analytics, countdown bar, animations, skeleton loaders | — |
| **Phase 6 — Content & Launch** | Content migration from WordPress, contributor onboarding, DNS cutover, accessibility statement, PWA manifest | — |

---

## 11. Open Questions

- [ ] **Forms:** What tool for newsletter signup, volunteer form, and contact form? (Formspree, Mailchimp, Sanity webhook?)
- [ ] **Donations:** External link (e.g. CanadaHelps) or embedded widget?
- [ ] **Ticketing:** Which external platform for ticket sales? (Eventbrite, Lepointdevente, etc.)
- [ ] **Analytics:** Vercel Analytics, Plausible, or Google Analytics?
- [ ] **Newsletter:** Is there an existing Mailchimp/Brevo list to integrate with?
- [ ] **Domain:** Keep `northhatleyjazz.ca`? DNS managed where?
- [ ] **Map provider:** Leaflet (free, open source) or Google Maps (requires API key)?
- [ ] **Dark mode:** Default dark, light option? Or light default with dark option? Or no toggle?
