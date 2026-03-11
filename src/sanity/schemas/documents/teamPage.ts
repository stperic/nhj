import { defineType, defineField, defineArrayMember } from 'sanity'
import { UsersIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'teamPage',
  title: 'Our Team',
  type: 'document',
  icon: UsersIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'hero', title: 'Hero' },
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
      group: 'content',
    }),
    defineField({
      name: 'joinAdventure_en',
      title: 'Join the Adventure (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'boardMembers',
      title: 'Membres du CA',
      type: 'array',
      of: [defineArrayMember({ type: 'teamMember' })],
      group: 'content',
      description: 'Ajoutez, réordonnez ou supprimez des membres.',
    }),
    defineField({
      name: 'founders_fr',
      title: 'Fondateurs (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'founders_en',
      title: 'Founders (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      group: 'content',
    }),
    defineField({
      name: 'bottomImages',
      title: 'Gallery Images',
      type: 'array',
      of: [defineArrayMember({ type: 'galleryImage' })],
      group: 'content',
    }),
  ],
})
