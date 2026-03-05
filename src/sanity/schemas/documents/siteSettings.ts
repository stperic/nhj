import { defineArrayMember, defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'announcementEnabled',
      title: 'Announcement Banner Enabled',
      type: 'boolean',
    }),
    defineField({
      name: 'announcement_en',
      title: 'Announcement (English)',
      type: 'string',
    }),
    defineField({
      name: 'announcement_fr',
      title: 'Announcement (French)',
      type: 'string',
    }),
    defineField({
      name: 'announcementLink_fr',
      title: 'Announcement Link (French)',
      type: 'url',
    }),
    defineField({
      name: 'announcementLink_en',
      title: 'Announcement Link (English)',
      type: 'url',
    }),
    defineField({
      name: 'announcementStyle',
      title: 'Announcement Style',
      type: 'string',
      options: {
        list: [
          { title: 'Gold', value: 'gold' },
          { title: 'Navy', value: 'navy' },
          { title: 'Urgent (Red)', value: 'urgent' },
        ],
        layout: 'radio',
      },
      initialValue: 'gold',
    }),
    defineField({
      name: 'heroSlides',
      title: 'Homepage Hero Slides',
      description: 'Drag to reorder. Supports images and videos.',
      type: 'array',
      of: [defineArrayMember({ type: 'heroSlide' })],
    }),
    defineField({
      name: 'heroAutoplay',
      title: 'Hero Autoplay',
      description: 'Auto-advance slides',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'heroTransitionInterval',
      title: 'Hero Transition Interval (seconds)',
      description: 'Time between slides in seconds',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.min(2).max(30),
    }),
    defineField({
      name: 'homepageSections',
      title: 'Homepage Sections',
      type: 'array',
      description: 'Drag to reorder sections on the homepage. Remove a section to hide it.',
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
    defineField({
      name: 'subscribeUrl_en',
      title: 'Subscribe URL (English)',
      type: 'url',
      description: 'Newsletter signup form link (English)',
    }),
    defineField({
      name: 'subscribeUrl_fr',
      title: 'Subscribe URL (French)',
      type: 'url',
      description: 'Newsletter signup form link (French)',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'object',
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
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
    }),
    defineField({
      name: 'contactPhone',
      title: 'Contact Phone',
      type: 'string',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Site Settings' }
    },
  },
})
