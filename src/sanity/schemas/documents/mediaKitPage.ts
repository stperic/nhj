import { defineType, defineField, defineArrayMember } from 'sanity'
import { DocumentsIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'mediaKitPage',
  title: 'Media Kit',
  type: 'document',
  icon: DocumentsIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'hero', title: 'Hero' },
  ],
  preview: {
    prepare() {
      return { title: 'Media Kit / Kit média' }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'press_fr',
      title: 'Presse (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'press_en',
      title: 'Press (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'mediaKitDescription_fr',
      title: 'Description kit média (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'mediaKitDescription_en',
      title: 'Media Kit Description (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'mediaKitUrl',
      title: 'Media Kit Download URL',
      type: 'url',
      group: 'content',
      description: 'Lien vers le kit média téléchargeable (PDF, ZIP, etc.)',
    }),
  ],
})
