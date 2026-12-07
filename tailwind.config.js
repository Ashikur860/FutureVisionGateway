/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#102A43',
          'navy-dark': '#0B1D2F',
          'navy-light': '#1E3D59',
          royal: '#1769AA',
          'royal-hover': '#125488',
          teal: '#16A085',
          'teal-dark': '#117A65',
          'teal-light': '#E8F8F5',
          gold: '#D6A84F',
          'gold-hover': '#C1953D',
          'gold-light': '#FDF6E2',
          soft: '#F4F7FB',
          border: '#E2E8F0',
          slate: '#486581',
          'slate-dark': '#334E68',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(16, 42, 67, 0.08)',
        'card-hover': '0 12px 30px -4px rgba(16, 42, 67, 0.16)',
        'glow-gold': '0 0 25px rgba(214, 168, 79, 0.35)',
        'glow-royal': '0 0 25px rgba(23, 105, 170, 0.35)',
      }
    },
  },
  plugins: [],
}

