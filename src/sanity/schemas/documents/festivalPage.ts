import { defineType, defineField, defineArrayMember } from 'sanity'
import { StarIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'festivalPage',
  title: 'The Festival',
  type: 'document',
  icon: StarIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'hero', title: 'Hero' },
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
      group: 'content',
    }),
    defineField({
      name: 'mission_en',
      title: 'Mission (anglais)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'story_fr',
      title: 'Histoire (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'story_en',
      title: 'Story (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'storyImage',
      title: 'Image histoire',
      type: 'image',
      options: { hotspot: true },
      group: 'content',
    }),
    defineField({
      name: 'bottomImages',
      title: 'Gallery Images',
      type: 'array',
      of: [defineArrayMember({ type: 'galleryImage' })],
      group: 'content',
    }),
  ],
})
