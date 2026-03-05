import { defineType, defineField, defineArrayMember } from 'sanity'
import { DocumentsIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'mediaKitPage',
  title: 'Media Kit',
  type: 'document',
  icon: DocumentsIcon,
  fieldsets: [
    { name: 'hero', title: 'Hero' },
    { name: 'press', title: 'Press / Presse' },
    { name: 'mediaKit', title: 'Media Kit' },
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
      fieldset: 'press',
    }),
    defineField({
      name: 'press_en',
      title: 'Press (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'press',
    }),
    defineField({
      name: 'mediaKitDescription_fr',
      title: 'Description kit média (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'mediaKit',
    }),
    defineField({
      name: 'mediaKitDescription_en',
      title: 'Media Kit Description (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'mediaKit',
    }),
    defineField({
      name: 'mediaKitUrl',
      title: 'Media Kit Download URL',
      type: 'url',
      fieldset: 'mediaKit',
      description: 'Lien vers le kit média téléchargeable (PDF, ZIP, etc.)',
    }),
  ],
})
