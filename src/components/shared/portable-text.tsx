import {
  PortableText as PortableTextReact,
  type PortableTextComponents,
} from '@portabletext/react'
import type { PortableTextBlock } from '@portabletext/types'

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="font-heading mt-8 mb-4 text-2xl font-bold text-primary-800">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-heading mt-6 mb-3 text-xl font-bold text-primary-800">
        {children}
      </h3>
    ),
    normal: ({ children }) => (
      <p className="mb-4 leading-relaxed text-primary-700">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-accent-500 pl-4 italic text-primary-600">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent-600 underline hover:text-accent-700"
      >
        {children}
      </a>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-4 ml-6 list-disc space-y-1">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mb-4 ml-6 list-decimal space-y-1">{children}</ol>
    ),
  },
}

export function PortableText({ value }: { value: PortableTextBlock[] }) {
  if (!value) return null
  return <PortableTextReact value={value} components={components} />
}
