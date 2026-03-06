import { defineArrayMember, defineField, defineType } from 'sanity'

export default defineType({
  name: 'heroSlide',
  title: 'Hero Slide',
  type: 'object',
  fields: [
    defineField({
      name: 'mediaType',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Image', value: 'image' },
          { title: 'Video', value: 'video' },
        ],
        layout: 'radio',
      },
      initialValue: 'image',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'video',
      title: 'Video File',
      type: 'file',
      description: 'Upload a video file directly.',
      options: {
        accept: 'video/*',
      },
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      type: 'url',
      description: 'External video URL (fallback if no file uploaded).',
    }),
    defineField({
      name: 'imageAlign',
      title: 'Image Alignment',
      type: 'string',
      description: 'Vertical position of the image when cropped',
      options: {
        list: [
          { title: 'Top', value: 'top' },
          { title: 'Center', value: 'center' },
          { title: 'Bottom', value: 'bottom' },
        ],
        layout: 'radio',
      },
      initialValue: 'center',
      hidden: ({ parent }) => parent?.mediaType === 'video',
    }),
    defineField({
      name: 'heading_en',
      title: 'Heading (English)',
      type: 'string',
      description: 'Overrides the default heading for this slide. Leave blank to use the default.',
    }),
    defineField({
      name: 'heading_fr',
      title: 'Heading (French)',
      type: 'string',
      description: 'Overrides the default heading for this slide. Leave blank to use the default.',
    }),
    defineField({
      name: 'subheading_en',
      title: 'Subheading (English)',
      type: 'string',
      description: 'Overrides the default subheading for this slide. Leave blank to use the default.',
    }),
    defineField({
      name: 'subheading_fr',
      title: 'Subheading (French)',
      type: 'string',
      description: 'Overrides the default subheading for this slide. Leave blank to use the default.',
    }),
    defineField({
      name: 'caption_en',
      title: 'Caption (English)',
      type: 'array',
      description: 'Small text in the bottom-right corner (e.g. photo credit, location)',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [],
          lists: [],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [defineField({ name: 'href', type: 'url', title: 'URL' })],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'caption_fr',
      title: 'Caption (French)',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [],
          lists: [],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [defineField({ name: 'href', type: 'url', title: 'URL' })],
              },
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'captionColor',
      title: 'Caption Color',
      type: 'string',
      description: 'Hex color for caption text (e.g. #ffffff). Defaults to semi-transparent white.',
    }),
    defineField({
      name: 'duration',
      title: 'Duration (seconds)',
      type: 'number',
      description: 'How long this slide stays visible. 0 = play full video before advancing. Leave blank to use the global setting.',
      validation: (Rule) => Rule.min(0).max(60),
    }),
  ],
  preview: {
    select: {
      title: 'heading_en',
      hasVideo: 'video',
      media: 'image',
    },
    prepare({ title, hasVideo, media }) {
      return {
        title: title || (hasVideo ? 'Video slide' : 'Image slide'),
        subtitle: hasVideo ? 'Video' : 'Image',
        media,
      }
    },
  },
})
