/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Astryx Core 0.7.19 Tokenized Semantic Color Palette
        theme: {
          page: 'var(--bg-page)',
          surface: 'var(--bg-surface)',
          card: 'var(--bg-card)',
          'card-hover': 'var(--bg-card-hover)',
          'card-read': 'var(--bg-card-read)',
          subtle: 'var(--bg-subtle)',
          'subtle-hover': 'var(--bg-subtle-hover)',
          input: 'var(--bg-input)',
          modal: 'var(--bg-modal)',
          overlay: 'var(--bg-overlay)',

          'border-subtle': 'var(--border-subtle)',
          'border-muted': 'var(--border-muted)',
          'border-emphasized': 'var(--border-emphasized)',

          'text-primary': 'var(--text-primary)',
          'text-secondary': 'var(--text-secondary)',
          'text-muted': 'var(--text-muted)',
          'text-disabled': 'var(--text-disabled)',

          accent: {
            DEFAULT: 'var(--accent-primary)',
            hover: 'var(--accent-hover)',
            subtle: 'var(--accent-subtle)',
            border: 'var(--accent-border)',
            contrast: 'var(--accent-contrast)',
          },

          success: 'var(--status-success)',
          warning: 'var(--status-warning)',
          error: 'var(--status-error)',
          info: 'var(--status-info)',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"SF Mono"', 'Monaco', 'Consolas', 'monospace'],
      },
      fontSize: {
        '4xs': ['var(--font-size-4xs)', { lineHeight: '1.5' }],
        '3xs': ['var(--font-size-3xs)', { lineHeight: '1.5' }],
        '2xs': ['var(--font-size-2xs)', { lineHeight: '1.5' }],
        xs: ['var(--font-size-xs)', { lineHeight: '1.6' }],
        sm: ['var(--font-size-sm)', { lineHeight: '1.6667' }],
        base: ['var(--font-size-base)', { lineHeight: '1.4286' }],
        lg: ['var(--font-size-lg)', { lineHeight: '1.4118' }],
        xl: ['var(--font-size-xl)', { lineHeight: '1.4' }],
        '2xl': ['var(--font-size-2xl)', { lineHeight: '1.3333' }],
        '3xl': ['var(--font-size-3xl)', { lineHeight: '1.2414' }],
        '4xl': ['var(--font-size-4xl)', { lineHeight: '1.2571' }],
        '5xl': ['var(--font-size-5xl)', { lineHeight: '1.2381' }],
      },
      borderRadius: {
        none: 'var(--radius-none)',
        inner: 'var(--radius-inner)',
        element: 'var(--radius-element)',
        container: 'var(--radius-container)',
        page: 'var(--radius-page)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        low: 'var(--shadow-low)',
        med: 'var(--shadow-med)',
        high: 'var(--shadow-high)',
        'inset-hover': 'var(--shadow-inset-hover)',
        'inset-selected': 'var(--shadow-inset-selected)',
        'inset-success': 'var(--shadow-inset-success)',
        'inset-warning': 'var(--shadow-inset-warning)',
        'inset-error': 'var(--shadow-inset-error)',
      },
      zIndex: {
        base: '0',
        sticky: '10',
        dropdown: '20',
        modal: '30',
        toast: '40',
      },
      transitionTimingFunction: {
        astryx: 'cubic-bezier(0.24, 1, 0.4, 1)',
      },
      transitionDuration: {
        fast: '175ms',
        medium: '410ms',
      },
    },
  },
  plugins: [],
}
