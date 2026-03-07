import { defineArrayMember, defineField, defineType } from 'sanity'
import { CalendarIcon } from '@sanity/icons'

export default defineType({
  name: 'event',
  title: 'Event',
  icon: CalendarIcon,
  type: 'document',
  orderings: [
    {
      title: 'Event Date/Time',
      name: 'startTimeAsc',
      by: [{ field: 'startTime', direction: 'asc' }],
    },
    {
      title: 'Event Date/Time (newest first)',
      name: 'startTimeDesc',
      by: [{ field: 'startTime', direction: 'desc' }],
    },
  ],
  fields: [
    defineField({
      name: 'edition',
      title: 'Edition',
      type: 'reference',
      to: [{ type: 'edition' }],
    }),
    defineField({
      name: 'confirmed',
      title: 'Confirmed',
      description: 'Only confirmed events appear in the public schedule and artist list',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'title_en',
      title: 'Title (English)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title_fr',
      title: 'Title (French)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title_fr',
      },
    }),
    defineField({
      name: 'startTime',
      title: 'Start Time',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'endTime',
      title: 'End Time',
      type: 'datetime',
    }),
    defineField({
      name: 'isFree',
      title: 'Is Free',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'reference',
      to: [{ type: 'venue' }],
    }),
    defineField({
      name: 'artists',
      title: 'Artists',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'artist' }] })],
    }),
    defineField({
      name: 'useArtistPhoto',
      title: 'Use first artist photo as cover',
      description: 'When enabled, the event hero uses the first artist\'s photo instead of a custom image',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
      hidden: ({ document }) => document?.useArtistPhoto === true,
    }),
    defineField({
      name: 'coverImageAlign',
      title: 'Cover Image Alignment',
      type: 'string',
      description: 'Vertical position of the cover image when cropped',
      options: {
        list: [
          { title: 'Top', value: 'top' },
          { title: 'Center', value: 'center' },
          { title: 'Bottom', value: 'bottom' },
        ],
        layout: 'radio',
      },
      initialValue: 'center',
      hidden: ({ document }) => document?.useArtistPhoto === true,
    }),
    defineField({
      name: 'description_en',
      title: 'Description (English)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'description_fr',
      title: 'Description (French)',
      type: 'array',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'ticketLabel_en',
      title: 'Ticket Button Label (English)',
      type: 'string',
    }),
    defineField({
      name: 'ticketLabel_fr',
      title: 'Ticket Button Label (French)',
      type: 'string',
    }),
    defineField({
      name: 'ticketUrl_en',
      title: 'Ticket URL (English)',
      type: 'url',
    }),
    defineField({
      name: 'ticketUrl_fr',
      title: 'Ticket URL (French)',
      type: 'url',
    }),
    defineField({
      name: 'cancelled',
      title: 'Cancelled',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'ticketStatus',
      title: 'Ticket Status',
      type: 'string',
      options: {
        list: [
          { title: 'Available', value: 'available' },
          { title: 'Sold Out Soon', value: 'soldOutSoon' },
          { title: 'Sold Out', value: 'soldOut' },
        ],
      },
    }),
  ],
  preview: {
    select: {
      title: 'title_en',
      startTime: 'startTime',
      confirmed: 'confirmed',
    },
    prepare({ title, startTime, confirmed }) {
      const date = startTime
        ? new Date(startTime).toLocaleString('en-CA', {
            dateStyle: 'medium',
            timeStyle: 'short',
          })
        : 'No date set'
      return {
        title: `${confirmed ? '' : '[Draft] '}${title}`,
        subtitle: date,
      }
    },
  },
})
