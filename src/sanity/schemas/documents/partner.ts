import { defineField, defineType } from 'sanity'
import { TiersIcon } from '@sanity/icons'

export default defineType({
  name: 'partner',
  title: 'Partner',
  icon: TiersIcon,
  type: 'document',
  fields: [
    defineField({
      name: 'name_fr',
      title: 'Nom (français)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'name_en',
      title: 'Name (English)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      hidden: ({ document }) => document?.tier === 'individual',
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const tier = (context.document as { tier?: string })?.tier
          if (tier !== 'individual' && !value) return 'Logo is required'
          return true
        }),
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
    }),
    defineField({
      name: 'tier',
      title: 'Tier',
      type: 'string',
      options: {
        list: [
          { title: 'Business', value: 'business' },
          { title: 'Public', value: 'public' },
          { title: 'Community', value: 'community' },
          { title: 'Individual', value: 'individual' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'level',
      title: 'Level',
      type: 'string',
      description: 'Partnership level (business partners only)',
      hidden: ({ document }) => document?.tier !== 'business',
      options: {
        list: [
          { title: 'Platinum', value: 'platinum' },
          { title: 'Gold', value: 'gold' },
          { title: 'Silver', value: 'silver' },
          { title: 'Bronze', value: 'bronze' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
    }),
  ],
  preview: {
    select: {
      title: 'name_fr',
      en: 'name_en',
      tier: 'tier',
      level: 'level',
      media: 'logo',
    },
    prepare({ title, en, tier, level, media }) {
      const subtitle = tier === 'business' && level ? `${tier} — ${level}` : tier
      return {
        title: title || en || 'Untitled',
        subtitle,
        media,
      }
    },
  },
})
