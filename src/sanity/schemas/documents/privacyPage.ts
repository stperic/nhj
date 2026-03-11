import { defineType, defineField, defineArrayMember } from 'sanity'
import { LockIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'privacyPage',
  title: 'Privacy Policy',
  type: 'document',
  icon: LockIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'hero', title: 'Hero' },
  ],
  preview: {
    prepare() {
      return { title: 'Privacy Policy / Politique de confidentialité' }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'body_fr',
      title: 'Contenu (français)',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
          ],
        }),
      ],
    }),
    defineField({
      name: 'body_en',
      title: 'Content (English)',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
          ],
        }),
      ],
    }),
  ],
})
