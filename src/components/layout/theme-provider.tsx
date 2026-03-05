import { getThemeBySlug, DEFAULT_THEME_SLUG } from '@/lib/themes'

interface ThemeProviderProps {
  slug?: string | null
}

export function ThemeProvider({ slug }: ThemeProviderProps) {
  const themeSlug = slug || DEFAULT_THEME_SLUG

  // Default theme is already defined in globals.css — no overrides needed
  if (themeSlug === DEFAULT_THEME_SLUG) return null

  const theme = getThemeBySlug(themeSlug)

  // Override the same --color-* vars that @theme defines in globals.css
  const vars: Record<string, string> = {
    '--color-surface': theme.colors.surface,
    '--color-surface-dark': theme.colors.surfaceDark,
    '--glass-bg': theme.glass,
    '--font-heading': `'${theme.fonts.heading}', system-ui, sans-serif`,
    '--font-body': `'${theme.fonts.body}', system-ui, sans-serif`,
  }

  for (const [shade, value] of Object.entries(theme.colors.primary)) {
    vars[`--color-primary-${shade}`] = value
  }
  for (const [shade, value] of Object.entries(theme.colors.accent)) {
    vars[`--color-accent-${shade}`] = value
  }

  const cssText = Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(';')

  return (
    <>
      <link
        rel="preconnect"
        href="https://fonts.googleapis.com"
      />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href={`https://fonts.googleapis.com/css2?family=${theme.fonts.google}&display=swap`}
      />
      <style
        dangerouslySetInnerHTML={{ __html: `:root{${cssText}}` }}
      />
    </>
  )
}
