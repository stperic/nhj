import { defineField, defineType } from 'sanity'
import { MarkerIcon } from '@sanity/icons'

export default defineType({
  name: 'venue',
  title: 'Venue',
  icon: MarkerIcon,
  type: 'document',
  fields: [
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
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name_fr',
      },
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'string',
    }),
    defineField({
      name: 'coordinates',
      title: 'Coordinates',
      type: 'geopoint',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'photoAlign',
      title: 'Photo Alignment',
      type: 'string',
      description: 'Vertical position of the photo when cropped',
      options: {
        list: [
          { title: 'Top', value: 'top' },
          { title: 'Center', value: 'center' },
          { title: 'Bottom', value: 'bottom' },
        ],
        layout: 'radio',
      },
      initialValue: 'center',
      hidden: ({ document }) => !document?.photo,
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
  ],
  preview: {
    select: {
      title: 'name_en',
      subtitle: 'address',
      media: 'photo',
    },
  },
})
