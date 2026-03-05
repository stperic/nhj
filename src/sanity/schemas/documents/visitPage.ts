import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'visitPage',
  title: 'Plan Your Visit',
  type: 'document',
  fieldsets: [
    { name: 'hero', title: 'Hero' },
    { name: 'map', title: 'Map' },
    { name: 'gettingThere', title: 'Getting There / S\'y rendre' },
    { name: 'whereToStay', title: 'Where to Stay / Hébergement' },
    { name: 'weekend', title: 'Make a Weekend / Profitez du weekend' },
  ],
  preview: {
    prepare() {
      return { title: 'Plan Your Visit / Planifier votre visite' }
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
      name: 'mapEmbedUrl',
      title: 'Google Maps Embed URL',
      type: 'url',
      fieldset: 'map',
      initialValue: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11240.5!2d-71.9444!3d45.2833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cb63b8c11b1b1b1%3A0x1b1b1b1b1b1b1b1b!2sNorth%20Hatley%2C%20QC!5e0!3m2!1sfr!2sca!4v1',
      description: 'URL d\'intégration Google Maps pour North Hatley',
    }),
    defineField({
      name: 'gettingThere_fr',
      title: 'S\'y rendre (français)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'gettingThere',
    }),
    defineField({
      name: 'gettingThere_en',
      title: 'Getting There (English)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'gettingThere',
    }),
    defineField({
      name: 'whereToStay_fr',
      title: 'Hébergement (français)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'whereToStay',
    }),
    defineField({
      name: 'whereToStay_en',
      title: 'Where to Stay (English)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'whereToStay',
    }),
    defineField({
      name: 'makeAWeekend_fr',
      title: 'Profitez du weekend (français)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'weekend',
    }),
    defineField({
      name: 'makeAWeekend_en',
      title: 'Make a Weekend (English)',
      type: 'array',
      of: [{ type: 'block' }],
      fieldset: 'weekend',
    }),
  ],
})
