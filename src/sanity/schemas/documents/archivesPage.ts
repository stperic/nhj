import { defineType, defineField } from 'sanity'
import { ClockIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'archivesPage',
  title: 'Archives',
  type: 'document',
  icon: ClockIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'button', title: 'Button (Program Page)' },
  ],
  preview: {
    prepare() {
      return { title: 'Previous Editions / Éditions précédentes' }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'buttonLabel_en',
      title: 'Button Label (English)',
      type: 'string',
      description: 'Text shown on the "Previous Editions" button on the Program page.',
      group: 'button',
    }),
    defineField({
      name: 'buttonLabel_fr',
      title: 'Libellé du bouton (français)',
      type: 'string',
      description: 'Texte affiché sur le bouton « Éditions précédentes » sur la page Programmation.',
      group: 'button',
    }),
  ],
})
