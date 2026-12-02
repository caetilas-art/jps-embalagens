import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        navy: {
          950: '#0F172A',
          900: '#172554',
          800: '#1E3A8A',
          700: '#1D4ED8',
        },
        ice: '#F8FAFC',
        accent: {
          DEFAULT: '#EA580C',
          dark: '#C2410C',
          soft: '#FFF7ED',
        },
        wa: {
          DEFAULT: '#16A34A',
          dark: '#15803D',
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,0.04), 0 8px 24px -12px rgba(15,23,42,0.18)',
      },
      keyframes: {
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'toast-in': 'toast-in 220ms ease-out',
        pop: 'pop 300ms ease-out',
      },
    },
  },
  plugins: [],
};

export default config;
