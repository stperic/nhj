import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'mediaKitPage',
  title: 'Media Kit',
  type: 'document',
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
    defineField({
      name: 'heroImage',
      title: 'Image hero',
      type: 'image',
      options: { hotspot: true },
      fieldset: 'hero',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'press_fr',
      title: 'Presse (français)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'press',
    }),
    defineField({
      name: 'press_en',
      title: 'Press (English)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'press',
    }),
    defineField({
      name: 'mediaKitDescription_fr',
      title: 'Description kit média (français)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'mediaKit',
    }),
    defineField({
      name: 'mediaKitDescription_en',
      title: 'Media Kit Description (English)',
      type: 'array',
      of: [{ type: 'block' }],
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
