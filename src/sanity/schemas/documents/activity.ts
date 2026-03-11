import { defineField, defineType } from 'sanity'
import { RocketIcon } from '@sanity/icons'

export default defineType({
  name: 'activity',
  title: 'Activity',
  icon: RocketIcon,
  type: 'document',
  fields: [
    defineField({
      name: 'hidden',
      title: 'Hidden',
      type: 'boolean',
      description: 'Hide this listing from the website. It will remain in the Studio for editing.',
      initialValue: false,
    }),
    defineField({
      name: 'name_en',
      title: 'Name (English)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'name_fr',
      title: 'Name (French)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {
        list: [
          { title: 'Outdoor', value: 'outdoor' },
          { title: 'Culture', value: 'culture' },
          { title: 'Wellness', value: 'wellness' },
          { title: 'Sports', value: 'sports' },
          { title: 'Other', value: 'other' },
        ],
      },
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
    }),
    defineField({
      name: 'description_en',
      title: 'Description (English)',
      type: 'text',
    }),
    defineField({
      name: 'description_fr',
      title: 'Description (French)',
      type: 'text',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
    }),
    defineField({
      name: 'promo',
      title: 'Promo',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'officialPartner',
      title: 'Official Partner',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Manual sort order (lower numbers first). Default sorting: Official Partners → Promo → Rest, then by this number, then alphabetical.',
    }),
  ],
  preview: {
    select: {
      title: 'name_fr',
      subtitle: 'name_en',
      media: 'photo',
      hidden: 'hidden',
    },
    prepare({ title, subtitle, media, hidden }) {
      return {
        title: hidden ? `🚫 ${title}` : title,
        subtitle: hidden ? `[Hidden] ${subtitle}` : subtitle,
        media,
      }
    },
  },
})
