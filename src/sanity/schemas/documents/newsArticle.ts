import { defineArrayMember, defineField, defineType } from 'sanity'
import { ComposeIcon } from '@sanity/icons'

export default defineType({
  name: 'newsArticle',
  title: 'News Article',
  icon: ComposeIcon,
  type: 'document',
  orderings: [
    {
      title: 'Published Date, Newest First',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'promotion', title: 'Promotion' },
  ],
  fields: [
    defineField({
      name: 'title_en',
      title: 'Title (English)',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title_fr',
      title: 'Title (French)',
      type: 'string',
      group: 'content',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      options: {
        source: 'title_fr',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      group: 'content',
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      group: 'content',
    }),
    defineField({
      name: 'coverImageAlign',
      title: 'Cover Image Alignment',
      type: 'string',
      group: 'content',
      description: 'Vertical alignment of the image in the hero banner.',
      options: {
        list: [
          { title: 'Top', value: 'top' },
          { title: 'Middle', value: 'center' },
          { title: 'Bottom', value: 'bottom' },
        ],
        layout: 'radio',
      },
      initialValue: 'center',
      hidden: ({ parent }) => !parent?.coverImage,
    }),
    defineField({
      name: 'excerpt_en',
      title: 'Excerpt (English)',
      type: 'text',
      group: 'content',
    }),
    defineField({
      name: 'excerpt_fr',
      title: 'Excerpt (French)',
      type: 'text',
      group: 'content',
    }),
    defineField({
      name: 'body_en',
      title: 'Body (English)',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({ type: 'block' })],
    }),
    defineField({
      name: 'body_fr',
      title: 'Body (French)',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({ type: 'block' })],
    }),
    // — CTA Button —
    defineField({
      name: 'ctaLabel_fr',
      title: 'CTA Button Label (French)',
      type: 'string',
      group: 'content',
      description: 'e.g. "Acheter des billets"',
    }),
    defineField({
      name: 'ctaLabel_en',
      title: 'CTA Button Label (English)',
      type: 'string',
      group: 'content',
      description: 'e.g. "Buy Tickets"',
    }),
    defineField({
      name: 'ctaUrl_fr',
      title: 'CTA Link (French)',
      type: 'url',
      group: 'content',
      description: 'Link for French audience',
    }),
    defineField({
      name: 'ctaUrl_en',
      title: 'CTA Link (English)',
      type: 'url',
      group: 'content',
      description: 'Link for English audience',
    }),
    defineField({
      name: 'archived',
      title: 'Archived',
      type: 'boolean',
      group: 'content',
      description: 'Hide this article from the news page and homepage. The direct URL will still work.',
      initialValue: false,
    }),
    // — Promotion —
    defineField({
      name: 'promoteToBanner',
      title: 'Promote to Announcement Banner',
      type: 'boolean',
      group: 'promotion',
      description: 'Overrides the site-wide announcement banner with this article. Only one article should have this enabled at a time.',
      initialValue: false,
    }),
    defineField({
      name: 'bannerText_fr',
      title: 'Banner Text (French)',
      type: 'string',
      group: 'promotion',
      description: 'Custom banner text. Falls back to article title if empty.',
      hidden: ({ parent }) => !parent?.promoteToBanner,
    }),
    defineField({
      name: 'bannerText_en',
      title: 'Banner Text (English)',
      type: 'string',
      group: 'promotion',
      description: 'Custom banner text. Falls back to article title if empty.',
      hidden: ({ parent }) => !parent?.promoteToBanner,
    }),
    defineField({
      name: 'bannerColor',
      title: 'Banner Background Color',
      description: 'Optional hex color (e.g. #c9942e). Uses default gold when empty.',
      type: 'string',
      group: 'promotion',
      hidden: ({ parent }) => !parent?.promoteToBanner,
      validation: (Rule) =>
        Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
          name: 'hex color',
          invert: false,
        }).warning('Must be a valid hex color (e.g. #c9942e)'),
    }),
    defineField({
      name: 'bannerTextColor',
      title: 'Banner Text Color',
      description: 'Optional hex color (e.g. #ffffff). Uses white when empty.',
      type: 'string',
      group: 'promotion',
      hidden: ({ parent }) => !parent?.promoteToBanner,
      validation: (Rule) =>
        Rule.regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
          name: 'hex color',
          invert: false,
        }).warning('Must be a valid hex color (e.g. #ffffff)'),
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      group: 'promotion',
      description: 'Display this article with a larger hero card layout on the news page and homepage.',
      initialValue: false,
    }),
    defineField({
      name: 'showcaseOnHomepage',
      title: 'Showcase on Homepage',
      type: 'boolean',
      group: 'promotion',
      description: 'Display this article as a highlight below the hero on the homepage.',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title_en',
      subtitle: 'publishedAt',
      media: 'coverImage',
      archived: 'archived',
    },
    prepare({ title, subtitle, media, archived }) {
      return {
        title: archived ? `[Archived] ${title}` : title,
        subtitle: subtitle ? new Date(subtitle).toLocaleDateString() : 'No date',
        media,
      }
    },
  },
})
