import { defineArrayMember, defineField, defineType } from 'sanity'
import { BookIcon } from '@sanity/icons'

export default defineType({
  name: 'edition',
  title: 'Edition',
  icon: BookIcon,
  type: 'document',
  fields: [
    defineField({
      name: 'year',
      title: 'Year',
      type: 'number',
      validation: (Rule) => Rule.required().min(2000).max(2100),
    }),
    defineField({
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'live',
      title: 'Live',
      description: 'When enabled, the program and artists are visible on the site. Before going live, you can preview by adding ?preview=YEAR to the program URL (e.g. /program?preview=2026).',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'archive',
      title: 'Archive',
      description: 'Show in archives',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'about_en',
      title: 'About (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'about_fr',
      title: 'About (French)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'galleryImages',
      title: 'Gallery Images',
      type: 'array',
      of: [defineArrayMember({ type: 'image' })],
    }),
  ],
  preview: {
    select: {
      year: 'year',
      live: 'live',
      archive: 'archive',
    },
    prepare({ year, live, archive }) {
      const tags: string[] = []
      if (live) tags.push('Live')
      if (archive) tags.push('Archive')
      const suffix = tags.length > 0 ? ` (${tags.join(', ')})` : ''
      return {
        title: `Edition ${year}${suffix}`,
      }
    },
  },
})
