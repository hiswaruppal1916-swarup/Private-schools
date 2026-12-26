/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123D32',
          deep: '#0C2B23',
          light: '#1B5345',
          muted: '#244F44',
        },
        navy: {
          DEFAULT: '#15253A',
          deep: '#0E1A2A',
          soft: '#1F3450',
        },
        gold: {
          DEFAULT: '#C7A66A',
          light: '#DBC292',
          dark: '#A8874B',
          muted: 'rgba(199, 166, 106, 0.22)',
        },
        ivory: {
          DEFAULT: '#F8F7F2',
          warm: '#F1EFE7',
          deep: '#E7E3D7',
        },
        charcoal: {
          DEFAULT: '#252B29',
          soft: '#4B5551',
          muted: '#6D7773',
        },
        sage: {
          DEFAULT: '#E8EEE8',
          soft: '#F2F5F2',
          border: '#D5DDD5',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        bengali: ['"Noto Serif Bengali"', '"Cormorant Garamond"', 'serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        eyebrow: '0.24em',
      },
      boxShadow: {
        glass: '0 18px 48px rgba(12, 26, 22, 0.22)',
        soft: '0 12px 36px rgba(18, 61, 50, 0.08)',
        elevated: '0 24px 64px rgba(18, 61, 50, 0.14)',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
