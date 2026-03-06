import { defineType, defineField, defineArrayMember } from 'sanity'
import { AccessDeniedIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'accessibilityPage',
  title: 'Accessibility Statement',
  type: 'document',
  icon: AccessDeniedIcon,
  fieldsets: [
    { name: 'hero', title: 'Hero' },
    { name: 'content', title: 'Content' },
  ],
  preview: {
    prepare() {
      return { title: "Accessibility / Déclaration d'accessibilité" }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'body_fr',
      title: 'Contenu (français)',
      type: 'array',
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
      fieldset: 'content',
    }),
    defineField({
      name: 'body_en',
      title: 'Content (English)',
      type: 'array',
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
      fieldset: 'content',
    }),
  ],
})
