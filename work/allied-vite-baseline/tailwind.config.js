/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        allied: {
          black: '#050505',
          charcoal: '#0e0e0f',
          ink: '#171717',
          gold: '#d9aa3f',
          lightGold: '#f7d77f',
          ivory: '#f8f4e8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        gold: '0 24px 80px rgba(217, 170, 63, 0.18)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        reveal: 'reveal 0.8s ease both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
