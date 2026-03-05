import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'teamPage',
  title: 'Our Team',
  type: 'document',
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
    defineField({
      name: 'heroImage',
      title: 'Image hero',
      type: 'image',
      options: { hotspot: true },
      fieldset: 'hero',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'joinAdventure_fr',
      title: 'Rejoindre l\'aventure (français)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'join',
    }),
    defineField({
      name: 'joinAdventure_en',
      title: 'Join the Adventure (English)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'join',
    }),
    defineField({
      name: 'boardMembers',
      title: 'Membres du CA',
      type: 'array',
      of: [{ type: 'teamMember' }],
      fieldset: 'board',
      description: 'Ajoutez, réordonnez ou supprimez des membres.',
    }),
    defineField({
      name: 'founders_fr',
      title: 'Fondateurs (français)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'founders',
    }),
    defineField({
      name: 'founders_en',
      title: 'Founders (English)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'founders',
    }),
    defineField({
      name: 'bottomImages',
      title: 'Gallery Images',
      type: 'array',
      of: [{ type: 'galleryImage' }],
      fieldset: 'gallery',
    }),
  ],
})
