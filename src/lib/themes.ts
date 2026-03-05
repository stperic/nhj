export interface ThemeDefinition {
  name: string
  slug: string
  colors: {
    primary: Record<string, string>
    accent: Record<string, string>
    surface: string
    surfaceDark: string
  }
  fonts: {
    heading: string
    body: string
    google: string // Google Fonts family parameter
  }
  glass: string // rgba for glassmorphism header
}

export const THEMES: ThemeDefinition[] = [
  // ── 1. DEFAULT ─────────────────────────────────────────
  // Current brand: navy + gold + cream + Montserrat
  {
    name: 'Classic Jazz',
    slug: 'classic-jazz',
    colors: {
      primary: {
        '50': '#eef1f6', '100': '#d5dbe6', '200': '#aab7cd', '300': '#8093b4',
        '400': '#556f9b', '500': '#3a5580', '600': '#2b3f60', '700': '#1f2e47',
        '800': '#1a2744', '900': '#111b30', '950': '#0a101d',
      },
      accent: {
        '50': '#fef6ec', '100': '#fbe8cc', '200': '#f6cf99', '300': '#f0b05c',
        '400': '#e69535', '500': '#d4812a', '600': '#ba6820', '700': '#9b501d',
        '800': '#7e401e', '900': '#68351c', '950': '#3b1a0d',
      },
      surface: '#faf8f0',
      surfaceDark: '#f0ede2',
    },
    fonts: { heading: 'Montserrat', body: 'Montserrat', google: 'Montserrat:wght@400;500;600;700' },
    glass: 'rgba(26, 39, 68, 0.85)',
  },

  // ── 2. SAPPHIRE LOUNGE ─────────────────────────────────
  // Deep navy from logo (#1A2E4A) + warm brass accent
  // Mood: upscale jazz club, evening ambiance
  {
    name: 'Sapphire Lounge',
    slug: 'sapphire-lounge',
    colors: {
      primary: {
        '50': '#f0f3f7', '100': '#dce3ed', '200': '#b9c7db', '300': '#8da3c2',
        '400': '#6580a6', '500': '#4a6589', '600': '#374d6b', '700': '#2a3b52',
        '800': '#1a2e4a', '900': '#12203a', '950': '#0a1425',
      },
      accent: {
        '50': '#fdf8ee', '100': '#f9edcf', '200': '#f2d99e', '300': '#e9bf64',
        '400': '#e2a93c', '500': '#d4932a', '600': '#b87522', '700': '#99581f',
        '800': '#7d4620', '900': '#673a1d', '950': '#3a1d0e',
      },
      surface: '#f7f5f0',
      surfaceDark: '#ede9e0',
    },
    fonts: { heading: 'Playfair Display', body: 'Lato', google: 'Playfair+Display:wght@400;600;700&family=Lato:wght@400;700' },
    glass: 'rgba(26, 46, 74, 0.88)',
  },

  // ── 3. LAKESIDE TEAL ───────────────────────────────────
  // Logo sky blue (#5BA3C9) deepened for primary + warm amber
  // Mood: lake Massawippi, open air, daytime festival
  {
    name: 'Lakeside Teal',
    slug: 'lakeside-teal',
    colors: {
      primary: {
        '50': '#f0f7fb', '100': '#dcedf6', '200': '#b8dbed', '300': '#86c2de',
        '400': '#5ba3c9', '500': '#3d88b0', '600': '#2e6d93', '700': '#275878',
        '800': '#244a64', '900': '#223f55', '950': '#162939',
      },
      accent: {
        '50': '#fef8ee', '100': '#fceed5', '200': '#f8d9aa', '300': '#f3be74',
        '400': '#ed9d3c', '500': '#e8841a', '600': '#d06a12', '700': '#ad5012',
        '800': '#8a3f16', '900': '#703515', '950': '#3c190a',
      },
      surface: '#f5f9fb',
      surfaceDark: '#e7eff4',
    },
    fonts: { heading: 'Lora', body: 'Inter', google: 'Lora:wght@400;600;700&family=Inter:wght@400;500;600' },
    glass: 'rgba(22, 41, 57, 0.88)',
  },

  // ── 4. EMERALD VELVET ──────────────────────────────────
  // Logo forest green (#4A7C59) + old gold accent
  // Mood: lush Eastern Townships, nature meets elegance
  {
    name: 'Emerald Velvet',
    slug: 'emerald-velvet',
    colors: {
      primary: {
        '50': '#f0f6f2', '100': '#d9eadf', '200': '#b5d5c1', '300': '#86b89b',
        '400': '#5a9a75', '500': '#4a7c59', '600': '#3a6348', '700': '#2f503b',
        '800': '#274131', '900': '#21362a', '950': '#121e18',
      },
      accent: {
        '50': '#fdf9ee', '100': '#f9efd0', '200': '#f2dc9e', '300': '#eac56a',
        '400': '#e3af42', '500': '#d49a2b', '600': '#bc7a21', '700': '#9c5b1e',
        '800': '#80481f', '900': '#6a3c1d', '950': '#3c1e0e',
      },
      surface: '#f6f8f5',
      surfaceDark: '#e9ede6',
    },
    fonts: { heading: 'DM Serif Display', body: 'DM Sans', google: 'DM+Serif+Display:wght@400&family=DM+Sans:wght@400;500;600;700' },
    glass: 'rgba(18, 30, 24, 0.88)',
  },

  // ── 5. COPPER CASHMERE ─────────────────────────────────
  // Warm earthy brown + terracotta orange accent
  // Mood: artisan, handcrafted, warm hospitality
  {
    name: 'Copper Cashmere',
    slug: 'copper-cashmere',
    colors: {
      primary: {
        '50': '#f7f4f0', '100': '#ede6dc', '200': '#dacbb7', '300': '#c2a98d',
        '400': '#ad8c6b', '500': '#9d7858', '600': '#86634a', '700': '#6e4f3e',
        '800': '#5c4237', '900': '#4e3930', '950': '#2b1e1a',
      },
      accent: {
        '50': '#fef4f0', '100': '#fee5db', '200': '#fdc8b6', '300': '#fba388',
        '400': '#f87553', '500': '#f05228', '600': '#e13818', '700': '#bb2a12',
        '800': '#962616', '900': '#7c2418', '950': '#430f09',
      },
      surface: '#faf7f3',
      surfaceDark: '#f0ebe3',
    },
    fonts: { heading: 'Cormorant Garamond', body: 'Nunito Sans', google: 'Cormorant+Garamond:wght@400;600;700&family=Nunito+Sans:wght@400;500;600' },
    glass: 'rgba(43, 30, 26, 0.88)',
  },

  // ── 6. GARNET NOIR ─────────────────────────────────────
  // Deep wine/burgundy + warm gold accent
  // Mood: late night jazz, red velvet curtains, sophistication
  {
    name: 'Garnet Noir',
    slug: 'garnet-noir',
    colors: {
      primary: {
        '50': '#faf2f3', '100': '#f5e1e4', '200': '#edc6cc', '300': '#dfa0aa',
        '400': '#cc717f', '500': '#ba4d60', '600': '#a7374d', '700': '#8c2b40',
        '800': '#76273a', '900': '#652436', '950': '#380f1b',
      },
      accent: {
        '50': '#fdf9ee', '100': '#f8eed1', '200': '#f1da9f', '300': '#e9c06b',
        '400': '#e2a944', '500': '#d9912e', '600': '#c17225', '700': '#a15422',
        '800': '#834322', '900': '#6c381f', '950': '#3d1c0f',
      },
      surface: '#faf7f4',
      surfaceDark: '#f2ece6',
    },
    fonts: { heading: 'Playfair Display', body: 'Inter', google: 'Playfair+Display:wght@400;600;700&family=Inter:wght@400;500;600' },
    glass: 'rgba(56, 15, 27, 0.88)',
  },

  // ── 7. OCEAN SUITE ─────────────────────────────────────
  // Deep teal-navy + warm brass, inspired by lake + sunset
  // Mood: waterfront venue, sophisticated coastal
  {
    name: 'Ocean Suite',
    slug: 'ocean-suite',
    colors: {
      primary: {
        '50': '#f0f6f7', '100': '#d9eaed', '200': '#b3d5db', '300': '#82b7c3',
        '400': '#5494a5', '500': '#3a798a', '600': '#2f6274', '700': '#2b5060',
        '800': '#294451', '900': '#253a45', '950': '#14242e',
      },
      accent: {
        '50': '#fdf8ee', '100': '#f9edcf', '200': '#f2d89d', '300': '#eabd63',
        '400': '#e3a63e', '500': '#da8e28', '600': '#c17020', '700': '#a1531e',
        '800': '#83421f', '900': '#6c371d', '950': '#3d1b0e',
      },
      surface: '#f5f8f8',
      surfaceDark: '#e7eef0',
    },
    fonts: { heading: 'Lora', body: 'Plus Jakarta Sans', google: 'Lora:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600' },
    glass: 'rgba(20, 36, 46, 0.88)',
  },

  // ── 8. CHARCOAL MODERN ─────────────────────────────────
  // Near-neutral charcoal + clean blue accent
  // Mood: contemporary, editorial, tech-forward
  {
    name: 'Charcoal Modern',
    slug: 'charcoal-modern',
    colors: {
      primary: {
        '50': '#f4f5f5', '100': '#e4e5e6', '200': '#cbcdcf', '300': '#a6a9ad',
        '400': '#7a7e83', '500': '#5f6368', '600': '#515457', '700': '#454749',
        '800': '#3c3d3f', '900': '#353637', '950': '#1c1d1e',
      },
      accent: {
        '50': '#eff5ff', '100': '#dbe8fe', '200': '#bfd5fe', '300': '#93bafd',
        '400': '#5f96fa', '500': '#3a73f5', '600': '#2455ea', '700': '#1c42d7',
        '800': '#1d37ae', '900': '#1e3389', '950': '#172053',
      },
      surface: '#fafafa',
      surfaceDark: '#f0f0f0',
    },
    fonts: { heading: 'Space Grotesk', body: 'Inter', google: 'Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600' },
    glass: 'rgba(28, 29, 30, 0.88)',
  },

  // ── 9. SLATE PEWTER ────────────────────────────────────
  // Cool blue-gray slate + teal-green accent
  // Mood: Nordic calm, minimalist elegance
  {
    name: 'Slate Pewter',
    slug: 'slate-pewter',
    colors: {
      primary: {
        '50': '#f1f4f6', '100': '#e0e5ea', '200': '#c4cdd6', '300': '#9daab8',
        '400': '#6f8294', '500': '#546879', '600': '#485768', '700': '#3e4a57',
        '800': '#37404b', '900': '#313841', '950': '#1d2229',
      },
      accent: {
        '50': '#effefa', '100': '#c9fbef', '200': '#93f7e1', '300': '#55eace',
        '400': '#24d4b7', '500': '#0bba9f', '600': '#059682', '700': '#09786a',
        '800': '#0d5f56', '900': '#104e47', '950': '#032f2c',
      },
      surface: '#f7f8f9',
      surfaceDark: '#ebeef0',
    },
    fonts: { heading: 'Figtree', body: 'Figtree', google: 'Figtree:wght@400;500;600;700' },
    glass: 'rgba(29, 34, 41, 0.88)',
  },

  // ── 10. MIDNIGHT SERENADE ──────────────────────────────
  // Deep indigo-navy + vivid sky blue from logo
  // Mood: night sky over the lake, starlit performance
  {
    name: 'Midnight Serenade',
    slug: 'midnight-serenade',
    colors: {
      primary: {
        '50': '#eef1f8', '100': '#d9dff0', '200': '#b8c3e3', '300': '#8d9fd0',
        '400': '#6479b8', '500': '#4a5da0', '600': '#3a4a85', '700': '#313d6c',
        '800': '#2c355b', '900': '#282f4d', '950': '#1a1e33',
      },
      accent: {
        '50': '#f0f7fd', '100': '#deedfa', '200': '#c4dff6', '300': '#9ccaef',
        '400': '#6dade5', '500': '#4a90db', '600': '#3575ce', '700': '#2d60bc',
        '800': '#2a4f99', '900': '#27447a', '950': '#1c2b4b',
      },
      surface: '#f5f6fa',
      surfaceDark: '#e8eaf0',
    },
    fonts: { heading: 'Bebas Neue', body: 'Lato', google: 'Bebas+Neue&family=Lato:wght@400;700' },
    glass: 'rgba(26, 30, 51, 0.88)',
  },

  // ── 11. CHAMPAGNE DUSK ─────────────────────────────────
  // Warm champagne/neutral + logo orange as accent
  // Mood: golden hour, sunset cocktails, relaxed luxury
  {
    name: 'Champagne Dusk',
    slug: 'champagne-dusk',
    colors: {
      primary: {
        '50': '#f8f6f3', '100': '#eeebe4', '200': '#ddd6c9', '300': '#c7bba8',
        '400': '#b09d85', '500': '#9f876c', '600': '#937960', '700': '#7a6351',
        '800': '#655246', '900': '#53453c', '950': '#2c2320',
      },
      accent: {
        '50': '#fef5ee', '100': '#fde8d6', '200': '#fbcdac', '300': '#f8ab78',
        '400': '#f48042', '500': '#f1631e', '600': '#e24914', '700': '#bb3613',
        '800': '#952d17', '900': '#782916', '950': '#41120a',
      },
      surface: '#f9f7f3',
      surfaceDark: '#f0ece4',
    },
    fonts: { heading: 'Cormorant Garamond', body: 'DM Sans', google: 'Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@400;500;600' },
    glass: 'rgba(44, 35, 32, 0.88)',
  },
]

export const DEFAULT_THEME_SLUG = 'classic-jazz'

export function getThemeBySlug(slug: string): ThemeDefinition {
  return THEMES.find((t) => t.slug === slug) ?? THEMES[0]
}
