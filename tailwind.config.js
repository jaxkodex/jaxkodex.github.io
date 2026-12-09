/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./_layouts/**/*.{html,js}",
    "./_includes/**/*.{html,js}",
    "./*.{html,md}",
    "./_posts/**/*.{html,md}"
  ],
  theme: {
    fontFamily: {
      'sans': '"Raleway", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
      'display': '"Space Grotesk", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      'inter': '"Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    extend: {
      colors: {
        slate: {
          750: '#293548',
        },
        // Home page palette — see the Doop canvas "Personal Site · Jorge Vilca"
        paper: '#FCFBF9',
        surface: '#F3F1EC',
        ink: {
          DEFAULT: '#17181A',
          soft: '#6B6E70',
        },
        line: '#E3E0D9',
        accent: {
          DEFAULT: '#1B3A6B',
          tint: '#E4E9F2',
        },
      },
      fontSize: {
        label: ['13px', { lineHeight: '1.4' }],
        small: ['14px', { lineHeight: '1.5' }],
        body: ['16px', { lineHeight: '1.65' }],
        h3: ['22px', { lineHeight: '1.25' }],
        h2: ['30px', { lineHeight: '1.28' }],
        h1: ['44px', { lineHeight: '1.18' }],
      },
      lineHeight: {
        body: '1.65',
      },
      maxWidth: {
        measure: '62ch',
      },
      animation: {
        'scroll': 'scroll 30s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
