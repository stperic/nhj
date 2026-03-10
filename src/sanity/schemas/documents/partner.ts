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
    }),
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
    }),
    defineField({
      name: 'level',
      title: 'Level',
      type: 'string',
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
      validation: (Rule) => Rule.required(),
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
      level: 'level',
      media: 'logo',
    },
    prepare({ title, en, level, media }) {
      return {
        title: title || en || 'Untitled',
        subtitle: level,
        media,
      }
    },
  },
})
