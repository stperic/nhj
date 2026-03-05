import { defineType, defineField, defineArrayMember } from 'sanity'
import { PinIcon } from '@sanity/icons'
import { heroFields } from '../shared/heroFields'

export default defineType({
  name: 'visitPage',
  title: 'Plan Your Visit',
  type: 'document',
  icon: PinIcon,
  fieldsets: [
    { name: 'hero', title: 'Hero' },
    { name: 'map', title: 'Map' },
    { name: 'gettingThere', title: 'Getting There / S\'y rendre' },
    { name: 'whereToStay', title: 'Where to Stay / Hébergement' },
    { name: 'whereToEat', title: 'Where to Eat / Restaurants' },
    { name: 'whereToShop', title: 'Where to Shop / Boutiques' },
    { name: 'thingsToDo', title: 'Things to Do / Activités' },
    { name: 'listings', title: 'Listing Toggles' },
  ],
  preview: {
    prepare() {
      return { title: 'Plan Your Visit / Planifier votre visite' }
    },
  },
  fields: [
    ...heroFields,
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
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'gettingThere',
    }),
    defineField({
      name: 'gettingThere_en',
      title: 'Getting There (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'gettingThere',
    }),
    defineField({
      name: 'whereToStay_fr',
      title: 'Hébergement (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'whereToStay',
    }),
    defineField({
      name: 'whereToStay_en',
      title: 'Where to Stay (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'whereToStay',
    }),
    defineField({
      name: 'whereToEat_fr',
      title: 'Restaurants (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'whereToEat',
    }),
    defineField({
      name: 'whereToEat_en',
      title: 'Where to Eat (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'whereToEat',
    }),
    defineField({
      name: 'whereToShop_fr',
      title: 'Boutiques (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'whereToShop',
    }),
    defineField({
      name: 'whereToShop_en',
      title: 'Where to Shop (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'whereToShop',
    }),
    defineField({
      name: 'thingsToDo_fr',
      title: 'Activités (français)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'thingsToDo',
    }),
    defineField({
      name: 'thingsToDo_en',
      title: 'Things to Do (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
      fieldset: 'thingsToDo',
    }),
    defineField({
      name: 'showLodging',
      title: 'Show Lodging Listings',
      type: 'boolean',
      fieldset: 'listings',
      initialValue: true,
    }),
    defineField({
      name: 'showDining',
      title: 'Show Dining Listings',
      type: 'boolean',
      fieldset: 'listings',
      initialValue: true,
    }),
    defineField({
      name: 'showShopping',
      title: 'Show Shopping Listings',
      type: 'boolean',
      fieldset: 'listings',
      initialValue: true,
    }),
    defineField({
      name: 'showActivities',
      title: 'Show Activity Listings',
      type: 'boolean',
      fieldset: 'listings',
      initialValue: true,
    }),
  ],
})
