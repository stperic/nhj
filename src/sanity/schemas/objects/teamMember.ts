import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'teamMember',
  title: 'Team Member',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Nom',
      type: 'string',
      description: 'Full name / Nom complet',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role_fr',
      title: 'Rôle (français)',
      type: 'string',
    }),
    defineField({
      name: 'role_en',
      title: 'Rôle (anglais)',
      type: 'string',
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role_fr',
      media: 'photo',
    },
  },
})
