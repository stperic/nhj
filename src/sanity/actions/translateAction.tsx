import { useState, useCallback, useEffect } from 'react'
import {
  type DocumentActionComponent,
  type DocumentActionProps,
  useDocumentOperation,
} from 'sanity'
import { TranslateIcon } from '@sanity/icons'

type Direction = 'fr-to-en' | 'en-to-fr'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PortableTextBlock = Record<string, any>

interface TranslatablePair {
  baseName: string
  sourceField: string
  targetField: string
  /** Plain text preview for the dialog */
  preview: string
  /** 'string' for simple text, 'blocks' for Portable Text */
  kind: 'string' | 'blocks'
  /** Raw value (string or PortableTextBlock[]) */
  rawValue: string | PortableTextBlock[]
}

/** Returns true if the value looks like a URL rather than translatable text */
function isUrl(value: string): boolean {
  const trimmed = value.trim()
  return /^https?:\/\//i.test(trimmed) || /^www\./i.test(trimmed)
}

/** Field base names that should never be translated */
const SKIP_FIELD_PATTERNS = [
  /url$/i,      // ctaUrl, ticketUrl, subscribeUrl, announcementLink...
  /link$/i,     // announcementLink
  /^slug$/i,    // slug fields
]

function shouldSkipField(baseName: string): boolean {
  return SKIP_FIELD_PATTERNS.some((re) => re.test(baseName))
}

/** Extract plain text from Portable Text blocks */
function blocksToPlainText(blocks: PortableTextBlock[]): string {
  return blocks
    .filter((b) => b._type === 'block' && Array.isArray(b.children))
    .map((b) =>
      b.children
        .filter((c: PortableTextBlock) => c._type === 'span')
        .map((c: PortableTextBlock) => c.text || '')
        .join('')
    )
    .join('\n\n')
}

/**
 * Clone the block structure from source, replacing span text with translated text.
 * Preserves _key, _type, marks, styles, list types, etc.
 */
function applyTranslatedTextToBlocks(
  sourceBlocks: PortableTextBlock[],
  translatedText: string
): PortableTextBlock[] {
  // Split the translated text back into paragraphs
  const paragraphs = translatedText.split(/\n\n+/)

  // Map only 'block' type items for paragraph matching
  let paraIndex = 0
  return sourceBlocks.map((block) => {
    if (block._type !== 'block' || !Array.isArray(block.children)) {
      // Non-text blocks (images, etc.) — keep as-is
      return { ...block }
    }

    const translatedParagraph = paragraphs[paraIndex] || ''
    paraIndex++

    // If the source block has a single span, just replace its text
    const spans = block.children.filter(
      (c: PortableTextBlock) => c._type === 'span'
    )
    if (spans.length <= 1) {
      return {
        ...block,
        children: block.children.map((child: PortableTextBlock) => {
          if (child._type === 'span') {
            return { ...child, text: translatedParagraph }
          }
          return { ...child }
        }),
      }
    }

    // Multiple spans with formatting — distribute the translated text
    // proportionally based on original character lengths
    const totalOrigLen = spans.reduce(
      (sum: number, s: PortableTextBlock) => sum + (s.text?.length || 0),
      0
    )
    let remaining = translatedParagraph
    return {
      ...block,
      children: block.children.map(
        (child: PortableTextBlock, i: number) => {
          if (child._type !== 'span') return { ...child }

          // Last span gets everything remaining
          const isLastSpan =
            block.children
              .slice(i + 1)
              .findIndex((c: PortableTextBlock) => c._type === 'span') === -1
          if (isLastSpan) {
            return { ...child, text: remaining }
          }

          // Proportional split
          const ratio =
            totalOrigLen > 0 ? (child.text?.length || 0) / totalOrigLen : 0
          const charCount = Math.round(translatedParagraph.length * ratio)
          // Try to break at a space boundary
          let splitAt = charCount
          const spaceAfter = remaining.indexOf(' ', charCount)
          const spaceBefore = remaining.lastIndexOf(' ', charCount)
          if (
            spaceAfter !== -1 &&
            spaceAfter - charCount < 10
          ) {
            splitAt = spaceAfter + 1
          } else if (
            spaceBefore !== -1 &&
            charCount - spaceBefore < 10
          ) {
            splitAt = spaceBefore + 1
          }

          const part = remaining.slice(0, splitAt)
          remaining = remaining.slice(splitAt)
          return { ...child, text: part }
        }
      ),
    }
  })
}

function getTranslatablePairs(
  doc: Record<string, unknown>,
  direction: Direction
): TranslatablePair[] {
  const pairs: TranslatablePair[] = []
  const sourceSuffix = direction === 'fr-to-en' ? '_fr' : '_en'
  const targetSuffix = direction === 'fr-to-en' ? '_en' : '_fr'

  for (const key of Object.keys(doc)) {
    if (!key.endsWith(sourceSuffix)) continue
    const baseName = key.slice(0, -3)
    const targetField = baseName + targetSuffix
    if (!(targetField in doc)) continue

    // Skip URL, link, and slug fields by name
    if (shouldSkipField(baseName)) continue

    const value = doc[key]

    // Skip slug objects ({ current: "..." })
    if (typeof value === 'object' && value !== null && !Array.isArray(value) && 'current' in value) continue

    // Handle string fields
    if (typeof value === 'string' && value.trim()) {
      if (isUrl(value)) continue
      pairs.push({
        baseName,
        sourceField: key,
        targetField,
        preview: value,
        kind: 'string',
        rawValue: value,
      })
      continue
    }

    // Handle Portable Text (array of blocks)
    if (Array.isArray(value) && value.length > 0 && value[0]?._type === 'block') {
      const plainText = blocksToPlainText(value as PortableTextBlock[])
      if (!plainText.trim()) continue
      pairs.push({
        baseName,
        sourceField: key,
        targetField,
        preview: plainText,
        kind: 'blocks',
        rawValue: value as PortableTextBlock[],
      })
      continue
    }
  }

  return pairs
}

export const translateAction: DocumentActionComponent = (
  props: DocumentActionProps
) => {
  const { draft, published } = props
  const doc = (draft || published) as Record<string, unknown> | null
  const { patch } = useDocumentOperation(props.id, props.type)

  const [dialogOpen, setDialogOpen] = useState(false)
  const [direction, setDirection] = useState<Direction>('fr-to-en')
  const [translating, setTranslating] = useState(false)
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const pairs = doc ? getTranslatablePairs(doc, direction) : []

  // When direction changes or dialog opens, select all fields by default
  useEffect(() => {
    setSelected(new Set(pairs.map((p) => p.baseName)))
  }, [direction, dialogOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  const selectedPairs = pairs.filter((p) => selected.has(p.baseName))

  const toggleField = useCallback((baseName: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(baseName)) {
        next.delete(baseName)
      } else {
        next.add(baseName)
      }
      return next
    })
  }, [])

  const toggleAll = useCallback(() => {
    if (selected.size === pairs.length) {
      setSelected(new Set())
    } else {
      setSelected(new Set(pairs.map((p) => p.baseName)))
    }
  }, [selected.size, pairs])

  const handleTranslate = useCallback(async () => {
    if (!selectedPairs.length) return

    setTranslating(true)
    try {
      // Collect all texts to translate
      const textsToTranslate = selectedPairs.map((p) =>
        p.kind === 'blocks'
          ? blocksToPlainText(p.rawValue as PortableTextBlock[])
          : (p.rawValue as string)
      )

      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          texts: textsToTranslate,
          sourceLang: direction === 'fr-to-en' ? 'FR' : 'EN',
          targetLang: direction === 'fr-to-en' ? 'EN' : 'FR',
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || `Translation failed (${res.status})`)
      }

      const { translations } = (await res.json()) as {
        translations: string[]
      }

      // Build the patch — handle both string and block fields
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const patchSet: Record<string, any> = {}
      selectedPairs.forEach((p, i) => {
        if (p.kind === 'blocks') {
          patchSet[p.targetField] = applyTranslatedTextToBlocks(
            p.rawValue as PortableTextBlock[],
            translations[i]
          )
        } else {
          patchSet[p.targetField] = translations[i]
        }
      })
      patch.execute([{ set: patchSet }])

      setDialogOpen(false)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Translation failed'
      alert(message)
    } finally {
      setTranslating(false)
    }
  }, [selectedPairs, direction, patch])

  // Check both directions for translatable fields
  if (!doc) return null
  const frToEn = getTranslatablePairs(doc, 'fr-to-en')
  const enToFr = getTranslatablePairs(doc, 'en-to-fr')
  if (!frToEn.length && !enToFr.length) return null

  return {
    label: 'Traduire / Translate',
    icon: TranslateIcon,
    onHandle: () => setDialogOpen(true),
    dialog: dialogOpen
      ? {
          type: 'dialog' as const,
          header: 'Traduire / Translate',
          onClose: () => setDialogOpen(false),
          content: (
            <div style={{ padding: '1rem', minWidth: 360 }}>
              <div style={{ marginBottom: '1rem' }}>
                <label
                  style={{
                    display: 'block',
                    fontWeight: 600,
                    marginBottom: '0.5rem',
                  }}
                >
                  Direction
                </label>
                <select
                  value={direction}
                  onChange={(e) =>
                    setDirection(e.target.value as Direction)
                  }
                  style={{
                    width: '100%',
                    padding: '0.5rem',
                    fontSize: '0.875rem',
                    borderRadius: 4,
                    border: '1px solid #ccc',
                  }}
                >
                  <option value="fr-to-en">
                    {'Français → English'}
                  </option>
                  <option value="en-to-fr">
                    {'English → Français'}
                  </option>
                </select>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.5rem',
                  }}
                >
                  <label style={{ fontWeight: 600 }}>
                    {'Champs à traduire / Fields to translate'}
                  </label>
                  {pairs.length > 1 && (
                    <button
                      type="button"
                      onClick={toggleAll}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#2276fc',
                        cursor: 'pointer',
                        fontSize: '0.75rem',
                        padding: 0,
                      }}
                    >
                      {selected.size === pairs.length
                        ? 'Désélectionner tout / Deselect all'
                        : 'Tout sélectionner / Select all'}
                    </button>
                  )}
                </div>
                {pairs.length === 0 ? (
                  <p style={{ color: '#888', fontSize: '0.875rem' }}>
                    Aucun champ source rempli / No filled source fields
                  </p>
                ) : (
                  <div
                    style={{
                      fontSize: '0.875rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.375rem',
                    }}
                  >
                    {pairs.map((p) => (
                      <label
                        key={p.baseName}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          cursor: 'pointer',
                          padding: '0.375rem 0.5rem',
                          borderRadius: 4,
                          background: selected.has(p.baseName)
                            ? '#f0f4ff'
                            : 'transparent',
                          transition: 'background 0.15s',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selected.has(p.baseName)}
                          onChange={() => toggleField(p.baseName)}
                          style={{ marginTop: '0.15rem', flexShrink: 0 }}
                        />
                        <span>
                          <strong>{p.baseName}</strong>
                          {p.kind === 'blocks' && (
                            <span
                              style={{
                                fontSize: '0.7rem',
                                color: '#888',
                                marginLeft: '0.35rem',
                              }}
                            >
                              (rich text)
                            </span>
                          )}
                          :{' '}
                          <span style={{ color: '#666' }}>
                            {p.preview.length > 50
                              ? p.preview.slice(0, 50) + '...'
                              : p.preview}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              <div
                style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}
              >
                <button
                  onClick={() => setDialogOpen(false)}
                  disabled={translating}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: 4,
                    border: '1px solid #ccc',
                    background: 'white',
                    cursor: 'pointer',
                  }}
                >
                  Annuler / Cancel
                </button>
                <button
                  onClick={handleTranslate}
                  disabled={translating || selectedPairs.length === 0}
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: 4,
                    border: 'none',
                    background: translating ? '#999' : '#2276fc',
                    color: 'white',
                    cursor:
                      translating || selectedPairs.length === 0
                        ? 'not-allowed'
                        : 'pointer',
                  }}
                >
                  {translating
                    ? 'Traduction en cours... / Translating...'
                    : `Traduire / Translate (${selectedPairs.length})`}
                </button>
              </div>
            </div>
          ),
        }
      : null,
  }
}
