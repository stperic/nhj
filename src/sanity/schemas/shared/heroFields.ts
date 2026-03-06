import { defineField } from 'sanity'

/**
 * Shared hero fields for singleton page schemas.
 * Spread into the `fields` array of any page type that has a hero section.
 * All fields use `fieldset: 'hero'` — the consuming schema must declare that fieldset.
 */
export const heroFields = [
  defineField({
    name: 'heroImage',
    title: 'Image hero',
    type: 'image',
    options: { hotspot: true },
    fieldset: 'hero',
  }),
  defineField({
    name: 'heroImageAlign',
    title: 'Image Alignment',
    type: 'string',
    description: 'Vertical position of the image when cropped',
    fieldset: 'hero',
    options: {
      list: [
        { title: 'Top', value: 'top' },
        { title: 'Center', value: 'center' },
        { title: 'Bottom', value: 'bottom' },
      ],
      layout: 'radio',
    },
    initialValue: 'center',
    hidden: ({ document }) => !document?.heroImage,
  }),
  defineField({
    name: 'heroTitle_en',
    title: 'Hero Title (English)',
    type: 'string',
    fieldset: 'hero',
  }),
  defineField({
    name: 'heroTitle_fr',
    title: 'Titre hero (français)',
    type: 'string',
    fieldset: 'hero',
  }),
  defineField({
    name: 'heroSubtitle_en',
    title: 'Hero Subtitle (English)',
    type: 'string',
    fieldset: 'hero',
  }),
  defineField({
    name: 'heroSubtitle_fr',
    title: 'Sous-titre hero (français)',
    type: 'string',
    fieldset: 'hero',
  }),
]
