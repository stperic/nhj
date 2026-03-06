import type { StringRule } from 'sanity'

export const hexColorValidation = (rule: StringRule) =>
  rule
    .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, {
      name: 'hex color',
      invert: false,
    })
    .warning('Must be a valid hex color (e.g. #c9942e)')
