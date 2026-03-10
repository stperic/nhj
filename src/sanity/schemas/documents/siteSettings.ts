import { defineArrayMember, defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons'
import { hexColorValidation } from '../shared/validation'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'general', title: 'General' },
    { name: 'theme', title: 'Theme' },
    { name: 'navbar', title: 'Navbar' },
    { name: 'hero', title: 'Hero', default: true },
    { name: 'announcement', title: 'Announcement' },
    { name: 'homepage', title: 'Homepage' },
    { name: 'contact', title: 'Contact & Social' },
  ],
  fields: [
    // ── General group ─────────────────────────────────
    defineField({
      name: 'timezone',
      title: 'Display Timezone',
      description: 'IANA timezone used to display event times on the website (e.g. America/Montreal, America/Toronto, Europe/Paris). Defaults to America/Montreal if empty.',
      type: 'string',
      group: 'general',
      initialValue: 'America/Montreal',
    }),

    // ── Theme group ───────────────────────────────────
    defineField({
      name: 'theme',
      title: 'Site Theme',
      description: 'Select a color palette and font pairing for the entire site. Change takes effect immediately after publish.',
      type: 'string',
      group: 'theme',
      initialValue: 'classic-jazz',
      options: {
        list: [
          { title: 'Classic Jazz — Navy / Gold / Montserrat', value: 'classic-jazz' },
          { title: 'Sapphire Lounge — Deep navy / Brass / Playfair + Lato', value: 'sapphire-lounge' },
          { title: 'Lakeside Teal — Lake blue / Amber / Lora + Inter', value: 'lakeside-teal' },
          { title: 'Emerald Velvet — Forest green / Old gold / DM Serif + DM Sans', value: 'emerald-velvet' },
          { title: 'Copper Cashmere — Earthy brown / Terracotta / Cormorant + Nunito Sans', value: 'copper-cashmere' },
          { title: 'Garnet Noir — Burgundy / Warm gold / Playfair + Inter', value: 'garnet-noir' },
          { title: 'Ocean Suite — Teal-navy / Brass / Lora + Plus Jakarta Sans', value: 'ocean-suite' },
          { title: 'Charcoal Modern — Charcoal / Blue / Space Grotesk + Inter', value: 'charcoal-modern' },
          { title: 'Slate Pewter — Blue-gray / Teal-green / Figtree', value: 'slate-pewter' },
          { title: 'Midnight Serenade — Indigo / Sky blue / Bebas Neue + Lato', value: 'midnight-serenade' },
          { title: 'Champagne Dusk — Champagne / Orange / Cormorant + DM Sans', value: 'champagne-dusk' },
        ],
        layout: 'dropdown',
      },
    }),

    // ── Navbar group ─────────────────────────────────────
    defineField({
      name: 'navbarItems',
      title: 'Navbar Quick Links',
      type: 'array',
      description: 'Choose which links appear in the floating navbar pill. Drag to reorder. If empty, only the hamburger menu is shown.',
      group: 'navbar',
      of: [
        {
          type: 'object',
          name: 'navbarItem',
          fields: [
            defineField({
              name: 'key',
              title: 'Page',
              type: 'string',
              options: {
                list: [
                  { title: 'Program', value: 'program' },
                  { title: 'News', value: 'news' },
                  { title: 'Get Involved', value: 'getInvolved' },
                  { title: 'The Festival', value: 'festival' },
                  { title: 'Our Team', value: 'team' },
                  { title: 'Plan Your Visit', value: 'visit' },
                  { title: 'Media Kit', value: 'mediaKit' },
                  { title: 'Gallery', value: 'gallery' },
                  { title: 'Contact', value: 'contact' },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { key: 'key' },
            prepare(selection) {
              const labels: Record<string, string> = {
                program: 'Program',
                news: 'News',
                getInvolved: 'Get Involved',
                festival: 'The Festival',
                team: 'Our Team',
                visit: 'Plan Your Visit',
                mediaKit: 'Media Kit',
                gallery: 'Gallery',
                contact: 'Contact',
              }
              return { title: labels[selection.key as string] || (selection.key as string) }
            },
          },
        },
      ],
    }),

    defineField({
      name: 'mobileMenuBg',
      title: 'Mobile Menu Background',
      description: 'Optional SVG or image pattern for the slide-out menu background. Use a subtle, monochrome pattern for best results.',
      type: 'image',
      group: 'navbar',
      options: { accept: 'image/svg+xml,image/png,image/jpeg,image/webp' },
    }),

    // ── Hero group ──────────────────────────────────────
    defineField({
      name: 'heroDefaultHeading_en',
      title: 'Default Heading (English)',
      type: 'string',
      description: 'Shown on slides that do not have their own heading',
      group: 'hero',
    }),
    defineField({
      name: 'heroDefaultHeading_fr',
      title: 'Default Heading (French)',
      type: 'string',
      group: 'hero',
    }),
    defineField({
      name: 'heroDefaultSubheading_en',
      title: 'Default Subheading (English)',
      type: 'string',
      description: 'Shown on slides that do not have their own subheading',
      group: 'hero',
    }),
    defineField({
      name: 'heroDefaultSubheading_fr',
      title: 'Default Subheading (French)',
      type: 'string',
      group: 'hero',
    }),
    defineField({
      name: 'heroSlides',
      title: 'Slides',
      description: 'Drag to reorder. Supports images and videos.',
      type: 'array',
      of: [defineArrayMember({ type: 'heroSlide' })],
      group: 'hero',
    }),
    defineField({
      name: 'heroButtons',
      title: 'Hero Overlay Buttons',
      description: 'Buttons displayed over the hero banner on the left side. Drag to reorder.',
      type: 'array',
      group: 'hero',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'heroButton',
          fields: [
            defineField({
              name: 'visible',
              title: 'Visible',
              type: 'boolean',
              initialValue: true,
            }),
            defineField({
              name: 'label_fr',
              title: 'Label (French)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'label_en',
              title: 'Label (English)',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'url_fr',
              title: 'Link (French)',
              type: 'url',
              validation: (Rule) =>
                Rule.required().uri({ allowRelative: true, scheme: ['http', 'https', 'mailto'] }),
            }),
            defineField({
              name: 'url_en',
              title: 'Link (English)',
              type: 'url',
              validation: (Rule) =>
                Rule.required().uri({ allowRelative: true, scheme: ['http', 'https', 'mailto'] }),
            }),
            defineField({
              name: 'color',
              title: 'Button Background Color',
              description: 'Optional hex color (e.g. #c9942e). Uses default gold when empty.',
              type: 'string',
              validation: hexColorValidation,
            }),
            defineField({
              name: 'textColor',
              title: 'Button Text Color',
              description: 'Optional hex color (e.g. #ffffff). Uses white when empty.',
              type: 'string',
              validation: hexColorValidation,
            }),
          ],
          preview: {
            select: { title: 'label_fr', subtitle: 'url_fr' },
          },
        }),
      ],
    }),
    defineField({
      name: 'heroAutoplay',
      title: 'Autoplay',
      description: 'Auto-advance slides',
      type: 'boolean',
      initialValue: true,
      group: 'hero',
    }),
    defineField({
      name: 'heroTransitionInterval',
      title: 'Transition Interval (seconds)',
      description: 'Default time between slides (individual slides can override)',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.min(2).max(30),
      group: 'hero',
    }),

    // ── Presented By group ─────────────────────────────
    defineField({
      name: 'presentedByVisible',
      title: 'Presented By',
      description: 'Show a "Presented by" sponsor caption and logo in the header',
      type: 'boolean',
      initialValue: false,
      group: 'hero',
    }),
    defineField({
      name: 'presentedByCaption_fr',
      title: 'Presented By Caption (French)',
      type: 'string',
      description: 'e.g. "Site web présenté par"',
      group: 'hero',
      hidden: ({ document }) => !document?.presentedByVisible,
    }),
    defineField({
      name: 'presentedByCaption_en',
      title: 'Presented By Caption (English)',
      type: 'string',
      description: 'e.g. "Website presented by"',
      group: 'hero',
      hidden: ({ document }) => !document?.presentedByVisible,
    }),
    defineField({
      name: 'presentedByLogoLight',
      title: 'Presented By Logo (Light)',
      description: 'White/light version for dark backgrounds (hero, dark mode)',
      type: 'image',
      group: 'hero',
      hidden: ({ document }) => !document?.presentedByVisible,
    }),
    defineField({
      name: 'presentedByLogoDark',
      title: 'Presented By Logo (Dark)',
      description: 'Dark version for light backgrounds (scrolled header)',
      type: 'image',
      group: 'hero',
      hidden: ({ document }) => !document?.presentedByVisible,
    }),

    // ── Announcement group ──────────────────────────────
    defineField({
      name: 'announcementEnabled',
      title: 'Announcement Banner Enabled',
      type: 'boolean',
      group: 'announcement',
    }),
    defineField({
      name: 'announcement_en',
      title: 'Announcement (English)',
      type: 'string',
      group: 'announcement',
    }),
    defineField({
      name: 'announcement_fr',
      title: 'Announcement (French)',
      type: 'string',
      group: 'announcement',
    }),
    defineField({
      name: 'announcementLink_en',
      title: 'Announcement Link (English)',
      type: 'url',
      group: 'announcement',
    }),
    defineField({
      name: 'announcementLink_fr',
      title: 'Announcement Link (French)',
      type: 'url',
      group: 'announcement',
    }),
    defineField({
      name: 'announcementColor',
      title: 'Banner Background Color',
      description: 'Optional hex color (e.g. #c9942e). Uses default gold when empty.',
      type: 'string',
      group: 'announcement',
      validation: hexColorValidation,
    }),
    defineField({
      name: 'announcementTextColor',
      title: 'Banner Text Color',
      description: 'Optional hex color (e.g. #ffffff). Uses white when empty.',
      type: 'string',
      group: 'announcement',
      validation: hexColorValidation,
    }),

    // ── Homepage group ──────────────────────────────────
    defineField({
      name: 'homepageSections',
      title: 'Homepage Sections',
      type: 'array',
      description: 'Drag to reorder sections on the homepage. Remove a section to hide it.',
      group: 'homepage',
      of: [
        {
          type: 'object',
          name: 'homepageSection',
          fields: [
            defineField({
              name: 'key',
              title: 'Section',
              type: 'string',
              options: {
                list: [
                  { title: 'Featured News', value: 'showcaseNews' },
                  { title: 'Latest News', value: 'latestNews' },
                  { title: 'Countdown', value: 'countdown' },
                  { title: 'Booked Artists', value: 'bookedArtists' },
                  { title: 'Artists', value: 'artists' },
                  { title: 'Program', value: 'program' },
                  { title: 'Featured Events', value: 'featuredEvents' },
                  { title: 'About', value: 'about' },
                  { title: 'Partners', value: 'partners' },
                  { title: 'Get Involved', value: 'getInvolved' },
                  { title: 'Media Highlight', value: 'mediaHighlight' },
                  { title: 'Newsletter', value: 'newsletter' },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'title_en',
              title: 'Title Override (English)',
              type: 'string',
              description: 'Leave empty to use the default translation.',
            }),
            defineField({
              name: 'title_fr',
              title: 'Title Override (French)',
              type: 'string',
              description: 'Leave empty to use the default translation.',
            }),
            defineField({
              name: 'subtitle_en',
              title: 'Subtitle Override (English)',
              type: 'string',
              description: 'Leave empty to use the default (if any).',
            }),
            defineField({
              name: 'subtitle_fr',
              title: 'Subtitle Override (French)',
              type: 'string',
              description: 'Leave empty to use the default (if any).',
            }),
            // Get Involved card size settings
            defineField({
              name: 'friendCardSize',
              title: 'Friends Card Size',
              type: 'string',
              hidden: ({ parent }) => parent?.key !== 'getInvolved',
              options: { list: [{ title: 'Small', value: 'small' }, { title: 'Medium', value: 'medium' }, { title: 'Large', value: 'large' }, { title: 'Banner', value: 'banner' }], layout: 'radio', direction: 'horizontal' },
              initialValue: 'large',
            }),
            defineField({
              name: 'partnerCardSize',
              title: 'Partners Card Size',
              type: 'string',
              hidden: ({ parent }) => parent?.key !== 'getInvolved',
              options: { list: [{ title: 'Small', value: 'small' }, { title: 'Medium', value: 'medium' }, { title: 'Large', value: 'large' }, { title: 'Banner', value: 'banner' }], layout: 'radio', direction: 'horizontal' },
              initialValue: 'small',
            }),
            defineField({
              name: 'auctionCardSize',
              title: 'Auction Card Size',
              type: 'string',
              hidden: ({ parent }) => parent?.key !== 'getInvolved',
              options: { list: [{ title: 'Small', value: 'small' }, { title: 'Medium', value: 'medium' }, { title: 'Large', value: 'large' }, { title: 'Banner', value: 'banner' }], layout: 'radio', direction: 'horizontal' },
              initialValue: 'small',
            }),
            defineField({
              name: 'volunteerCardSize',
              title: 'Volunteer Card Size',
              type: 'string',
              hidden: ({ parent }) => parent?.key !== 'getInvolved',
              options: { list: [{ title: 'Small', value: 'small' }, { title: 'Medium', value: 'medium' }, { title: 'Large', value: 'large' }, { title: 'Banner', value: 'banner' }], layout: 'radio', direction: 'horizontal' },
              initialValue: 'banner',
            }),
          ],
          preview: {
            select: { key: 'key', title_en: 'title_en' },
            prepare(selection) {
              const labels: Record<string, string> = {
                showcaseNews: 'Featured News',
                latestNews: 'Latest News',
                countdown: 'Countdown',
                bookedArtists: 'Booked Artists',
                artists: 'Artists',
                program: 'Program',
                featuredEvents: 'Featured Events',
                about: 'About',
                partners: 'Partners',
                getInvolved: 'Get Involved',
                mediaHighlight: 'Media Highlight',
                newsletter: 'Newsletter',
              }
              const label = labels[selection.key as string] || (selection.key as string)
              const custom = selection.title_en ? ` → "${selection.title_en}"` : ''
              return { title: `${label}${custom}` }
            },
          },
        },
      ],
    }),

    // ── Contact & Social group ──────────────────────────
    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'contactPhone',
      title: 'Contact Phone',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      group: 'contact',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'object',
      group: 'contact',
      fields: [
        defineField({
          name: 'facebook',
          title: 'Facebook',
          type: 'url',
        }),
        defineField({
          name: 'instagram',
          title: 'Instagram',
          type: 'url',
        }),
        defineField({
          name: 'youtube',
          title: 'YouTube',
          type: 'url',
        }),
      ],
    }),
    defineField({
      name: 'subscribeUrl_en',
      title: 'Newsletter Subscribe URL (English)',
      type: 'url',
      group: 'contact',
    }),
    defineField({
      name: 'subscribeUrl_fr',
      title: 'Newsletter Subscribe URL (French)',
      type: 'url',
      group: 'contact',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Site Settings' }
    },
  },
})
