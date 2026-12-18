import type { Config } from 'tailwindcss'

// Ranglar CSS o'zgaruvchilarida (assets/css/main.css) — tungi/kunduzgi tema shu yerdan almashadi
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

export default <Partial<Config>>{
  content: ['./components/**/*.vue', './layouts/**/*.vue', './pages/**/*.vue', './app.vue', './error.vue', './composables/**/*.ts'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: v('ink-950'),
          900: v('ink-900'),
          800: v('ink-800'),
          700: v('ink-700'),
          600: v('ink-600'),
          500: v('ink-500'),
          400: v('ink-400'),
        },
        gold: { 500: '#F2B705', 700: '#8A6400' },
        green: { 600: '#1E7A3C' },
        txt: {
          DEFAULT: v('txt'),
          100: v('txt-100'),
          200: v('txt-200'),
          300: v('txt-300'),
          400: v('txt-400'),
        },
        // Matn ko'rinishidagi urg'u: tungi temada gold-500, kunduzgida gold-700 (kontrast ≥4.5)
        accent: v('accent'),
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        h1: ['62px', { lineHeight: '1.08', letterSpacing: '-0.01em' }],
        h2: ['40px', { lineHeight: '1.15' }],
        kicker: ['13px', { lineHeight: '1.4', letterSpacing: '0.16em' }],
      },
      borderRadius: {
        btn: '7px',
        card: '14px',
        chip: '99px',
      },
      maxWidth: { container: '1200px' },
      boxShadow: {
        lift: '0 18px 40px -18px rgb(var(--shadow) / .55)',
      },
    },
  },
}
