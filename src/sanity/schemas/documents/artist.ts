import { defineArrayMember, defineField, defineType } from 'sanity'
import { MicrophoneIcon } from '@sanity/icons'

export default defineType({
  name: 'artist',
  title: 'Artist',
  icon: MicrophoneIcon,
  type: 'document',
  fields: [
    defineField({
      name: 'booked',
      title: 'Booked',
      description: 'Booked artists appear on the homepage in the "Artists confirmed" section, even before the full program is live.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      description: 'Featured artists appear first in the artist slider',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
      },
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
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
      name: 'bio_en',
      title: 'Bio (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'bio_fr',
      title: 'Bio (French)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'website',
      title: 'Website',
      type: 'url',
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram',
      type: 'url',
    }),
    defineField({
      name: 'spotify',
      title: 'Spotify',
      type: 'url',
    }),
    defineField({
      name: 'facebook',
      title: 'Facebook',
      type: 'url',
    }),
    defineField({
      name: 'bandcamp',
      title: 'Bandcamp',
      type: 'url',
    }),
    defineField({
      name: 'genre_en',
      title: 'Genre (English)',
      type: 'string',
    }),
    defineField({
      name: 'genre_fr',
      title: 'Genre (French)',
      type: 'string',
    }),
    defineField({
      name: 'isCoreMember',
      title: 'Is Core Member',
      type: 'boolean',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'photo',
    },
  },
})
