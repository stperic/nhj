import { defineArrayMember, defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'theme', title: 'Theme' },
    { name: 'hero', title: 'Hero', default: true },
    { name: 'announcement', title: 'Announcement' },
    { name: 'homepage', title: 'Homepage' },
    { name: 'contact', title: 'Contact & Social' },
  ],
  fields: [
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
              validation: (Rule) =>
                Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
                  name: 'hex color',
                  invert: false,
                }).warning('Must be a valid hex color (e.g. #c9942e)'),
            }),
            defineField({
              name: 'textColor',
              title: 'Button Text Color',
              description: 'Optional hex color (e.g. #ffffff). Uses white when empty.',
              type: 'string',
              validation: (Rule) =>
                Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
                  name: 'hex color',
                  invert: false,
                }).warning('Must be a valid hex color (e.g. #ffffff)'),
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
      validation: (Rule) =>
        Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
          name: 'hex color',
          invert: false,
        }).warning('Must be a valid hex color (e.g. #c9942e)'),
    }),
    defineField({
      name: 'announcementTextColor',
      title: 'Banner Text Color',
      description: 'Optional hex color (e.g. #ffffff). Uses white when empty.',
      type: 'string',
      group: 'announcement',
      validation: (Rule) =>
        Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
          name: 'hex color',
          invert: false,
        }).warning('Must be a valid hex color (e.g. #ffffff)'),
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
          ],
          preview: {
            select: { key: 'key' },
            prepare(selection) {
              const labels: Record<string, string> = {
                showcaseNews: 'Featured News',
                latestNews: 'Latest News',
                countdown: 'Countdown',
                artists: 'Artists',
                program: 'Program',
                featuredEvents: 'Featured Events',
                about: 'About',
                partners: 'Partners',
                getInvolved: 'Get Involved',
                mediaHighlight: 'Media Highlight',
                newsletter: 'Newsletter',
              }
              return { title: labels[selection.key as string] || (selection.key as string) }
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
