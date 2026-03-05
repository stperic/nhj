import { defineType, defineField, defineArrayMember } from 'sanity'
import { UsersIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'teamPage',
  title: 'Our Team',
  type: 'document',
  icon: UsersIcon,
  fieldsets: [
    { name: 'hero', title: 'Hero' },
    { name: 'join', title: 'Join the Adventure' },
    { name: 'board', title: 'Board Members' },
    { name: 'founders', title: 'Founders' },
    { name: 'gallery', title: 'Gallery' },
  ],
  preview: {
    prepare() {
      return { title: 'Our Team / Notre équipe' }
    },
  },
  fields: [
    ...heroFields,
    defineField({
      name: 'joinAdventure_fr',
      title: 'Rejoindre l\'aventure (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'join',
    }),
    defineField({
      name: 'joinAdventure_en',
      title: 'Join the Adventure (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'join',
    }),
    defineField({
      name: 'boardMembers',
      title: 'Membres du CA',
      type: 'array',
      of: [defineArrayMember({ type: 'teamMember' })],
      fieldset: 'board',
      description: 'Ajoutez, réordonnez ou supprimez des membres.',
    }),
    defineField({
      name: 'founders_fr',
      title: 'Fondateurs (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'founders',
    }),
    defineField({
      name: 'founders_en',
      title: 'Founders (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'founders',
    }),
    defineField({
      name: 'bottomImages',
      title: 'Gallery Images',
      type: 'array',
      of: [defineArrayMember({ type: 'galleryImage' })],
      fieldset: 'gallery',
    }),
  ],
})
