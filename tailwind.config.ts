import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        surface: '#111111',
        gold: '#F4C542',
        accentGold: '#FFD95A',
        white: '#FFFFFF',
        gray: '#CFCFCF',
        border: 'rgba(255, 255, 255, 0.12)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      boxShadow: {
        gold: '0 24px 90px rgba(244, 197, 66, 0.2)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 80px rgba(0,0,0,0.45)',
      },
      backgroundImage: {
        'future-grid':
          'linear-gradient(rgba(244,197,66,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(244,197,66,0.08) 1px, transparent 1px)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.9', transform: 'scale(1.08)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseGlow: 'pulseGlow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
