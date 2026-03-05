import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'heroSlide',
  title: 'Hero Slide',
  type: 'object',
  fields: [
    defineField({
      name: 'mediaType',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Image', value: 'image' },
          { title: 'Video', value: 'video' },
        ],
      },
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      type: 'url',
    }),
    defineField({
      name: 'heading_en',
      title: 'Heading (English)',
      type: 'string',
    }),
    defineField({
      name: 'heading_fr',
      title: 'Heading (French)',
      type: 'string',
    }),
    defineField({
      name: 'subheading_en',
      title: 'Subheading (English)',
      type: 'string',
    }),
    defineField({
      name: 'subheading_fr',
      title: 'Subheading (French)',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'heading_en',
      subtitle: 'mediaType',
      media: 'image',
    },
  },
})
