import { defineType, defineField, defineArrayMember } from 'sanity'
import { ImagesIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'galleryPage',
  title: 'Gallery',
  type: 'document',
  icon: ImagesIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'hero', title: 'Hero' },
  ],
  preview: {
    prepare() {
      return { title: 'Gallery / Galerie' }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'images',
      title: 'Gallery Images',
      description: 'Upload photos. Each image can have a credit and optionally be linked to an edition or event.',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'galleryPhoto',
          fields: [
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'credit_fr',
              title: 'Crédit photo (français)',
              type: 'string',
            }),
            defineField({
              name: 'credit_en',
              title: 'Photo Credit (English)',
              type: 'string',
            }),
            defineField({
              name: 'year',
              title: 'Year',
              description: 'Year this photo was taken. Used for grouping.',
              type: 'number',
              validation: (Rule) => Rule.required().integer().min(2000).max(2100),
            }),
            defineField({
              name: 'edition',
              title: 'Edition',
              description: 'Optional: link to a festival edition.',
              type: 'reference',
              to: [{ type: 'edition' }],
            }),
            defineField({
              name: 'event',
              title: 'Event',
              description: 'Optional: link to a specific event.',
              type: 'reference',
              to: [{ type: 'event' }],
            }),
          ],
          preview: {
            select: {
              media: 'image',
              credit: 'credit_fr',
              year: 'year',
              edition: 'edition.year',
              event: 'event.title_fr',
            },
            prepare({ media, credit, year, edition, event }) {
              const parts: string[] = []
              if (year) parts.push(`${year}`)
              if (edition) parts.push(`Édition ${edition}`)
              if (event) parts.push(event)
              return {
                title: credit || 'Sans crédit',
                subtitle: parts.join(' — '),
                media,
              }
            },
          },
        }),
      ],
    }),
  ],
})
