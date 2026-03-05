import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'festivalPage',
  title: 'The Festival',
  type: 'document',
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
    defineField({
      name: 'heroImage',
      title: 'Image hero',
      type: 'image',
      options: { hotspot: true },
      fieldset: 'hero',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mission_fr',
      title: 'Mission (français)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'mission',
    }),
    defineField({
      name: 'mission_en',
      title: 'Mission (anglais)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'mission',
    }),
    defineField({
      name: 'story_fr',
      title: 'Histoire (français)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'story',
    }),
    defineField({
      name: 'story_en',
      title: 'Story (English)',
      type: 'array',
      of: [{ type: 'block' }],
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
      of: [{ type: 'galleryImage' }],
      fieldset: 'gallery',
    }),
  ],
})
