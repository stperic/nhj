import { defineType, defineField, defineArrayMember } from 'sanity'
import { EnvelopeIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'contactPage',
  title: 'Contact',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'hero', title: 'Hero' },
  ],
  preview: {
    prepare() {
      return { title: 'Contact / Nous joindre' }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'intro_fr',
      title: 'Introduction (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'intro_en',
      title: 'Introduction (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
  ],
})
