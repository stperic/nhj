export const DARK_MODE_COOKIE = 'nhj-dark-mode'
export const DARK_STYLE_ID = 'nhj-dark-mode-css'

export const DARK_CSS = `
html.dark {
  color-scheme: dark;
  --color-surface: #0a101d;
  --color-surface-dark: #0f1729;
  --color-primary-100: rgba(170, 183, 205, 0.08);
}

/* Body text */
html.dark body { color: #aab7cd; }

/* White cards → dark elevated surface */
html.dark .bg-white { background-color: #131b2b !important; }
html.dark .bg-white\\/60 { background-color: rgba(19, 27, 43, 0.6) !important; }

/* Text overrides */
html.dark .text-primary-900 { color: #e69535 !important; }
html.dark .text-primary-800 { color: #e0e5ed !important; }
html.dark .text-primary-700 { color: #d5dbe6 !important; }
html.dark .text-primary-600 { color: #aab7cd !important; }
html.dark .text-primary-500 { color: #8093b4 !important; }
html.dark .text-primary-400 { color: #6580a6 !important; }

/* Borders */
html.dark .border-primary-100 { border-color: rgba(170, 183, 205, 0.08) !important; }
html.dark .border-primary-200 { border-color: rgba(170, 183, 205, 0.1) !important; }
html.dark .border-primary-300 { border-color: rgba(170, 183, 205, 0.15) !important; }

/* Dividers */
html.dark .divide-primary-200 > :not(:first-child) { border-color: rgba(170, 183, 205, 0.1) !important; }
html.dark .divide-primary-100 > :not(:first-child) { border-color: rgba(170, 183, 205, 0.06) !important; }

/* Background overrides */
html.dark .bg-primary-50 { background-color: rgba(255, 255, 255, 0.04) !important; }
html.dark .bg-primary-100 { background-color: rgba(255, 255, 255, 0.06) !important; }
html.dark .hover\\:bg-primary-100:hover { background-color: rgba(255, 255, 255, 0.08) !important; }
html.dark .hover\\:bg-primary-50:hover { background-color: rgba(255, 255, 255, 0.05) !important; }

/* Shadows */
html.dark .shadow-sm { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4) !important; }
html.dark .shadow-md { box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5) !important; }
html.dark .shadow-xl { box-shadow: 0 20px 25px rgba(0, 0, 0, 0.6) !important; }
html.dark .hover\\:shadow-md:hover { box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5) !important; }
html.dark .hover\\:shadow-xl:hover { box-shadow: 0 20px 25px rgba(0, 0, 0, 0.6) !important; }
html.dark .hover\\:shadow-lg:hover { box-shadow: 0 10px 15px rgba(0, 0, 0, 0.5) !important; }

/* Partner logos: bluish tint by default, full color on hover */
html.dark .grayscale { filter: grayscale(1) sepia(1) hue-rotate(190deg) saturate(1.2) brightness(0.7) !important; }
html.dark .group:hover .grayscale { filter: grayscale(0) !important; }

/* Accent color text → brighter in dark */
html.dark .text-accent-600 { color: #e69535 !important; }
html.dark .text-accent-300 { color: #e69535 !important; }

/* Partner logo cards: keep white background in dark mode */
html.dark .nhj-keep-white { background-color: #ffffff !important; }

/* Footer logo swap: hide color, show white */
html.dark .nhj-logo-color { display: none !important; }
html.dark .nhj-logo-white { display: inline !important; }
`
