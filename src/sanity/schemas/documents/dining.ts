import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'dining',
  title: 'Dining',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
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
      name: 'cuisineType',
      title: 'Cuisine Type',
      type: 'string',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'cuisineType',
      media: 'photo',
    },
  },
})
