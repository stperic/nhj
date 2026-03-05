import { defineType, defineField, defineArrayMember } from 'sanity'
import { StarIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'festivalPage',
  title: 'The Festival',
  type: 'document',
  icon: StarIcon,
  fieldsets: [
    { name: 'hero', title: 'Hero' },
    { name: 'mission', title: 'Mission' },
    { name: 'story', title: 'Story / Histoire' },
    { name: 'gallery', title: 'Gallery' },
  ],
  preview: {
    prepare() {
      return { title: 'The Festival / Le Festival' }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'mission_fr',
      title: 'Mission (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'mission',
    }),
    defineField({
      name: 'mission_en',
      title: 'Mission (anglais)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'mission',
    }),
    defineField({
      name: 'story_fr',
      title: 'Histoire (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'story',
    }),
    defineField({
      name: 'story_en',
      title: 'Story (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'story',
    }),
    defineField({
      name: 'storyImage',
      title: 'Image histoire',
      type: 'image',
      options: { hotspot: true },
      fieldset: 'story',
    }),
    defineField({
      name: 'bottomImages',
      title: 'Gallery Images',
      type: 'array',
      of: [defineArrayMember({ type: 'galleryImage' })],
      fieldset: 'gallery',
    }),
  ],
})
