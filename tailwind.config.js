/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './context/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Cinzel', 'Cinzel Decorative', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#05070f',
          900: '#0b1226',
          850: '#0f172a',
          800: '#171f38',
          700: '#1e294b',
        },
        gold: {
          300: '#f3d27a',
          400: '#e5be54',
          500: '#d4a63a',
          600: '#b58726',
          700: '#8e6518',
        },
        parchment: {
          100: '#f7f1e1',
          200: '#e8d9b0',
          300: '#d9c595',
          800: '#231e15',
          900: '#18140d',
        },
        crimson: {
          500: '#dc2626',
          700: '#a81c1c',
          900: '#8b1a1a',
        },
        moonlit: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        },
        ink: {
          950: '#05070f',
          900: '#0b1226',
          850: '#0f172a',
          800: '#171f38',
          700: '#263359',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#f8fafc',
        }
      },
      boxShadow: {
        'torch': '0 0 25px rgba(212, 166, 58, 0.35)',
        'moonlit': '0 0 30px rgba(59, 130, 246, 0.25)',
        'gothic': '0 10px 30px rgba(0, 0, 0, 0.7), inset 0 1px 1px rgba(243, 210, 122, 0.15)',
      },
      animation: {
        'torch-flicker': 'torch-flicker 3s ease-in-out infinite',
        'float-mist': 'float-mist 12s ease-in-out infinite',
        'sparkle-float': 'sparkle-float 4s ease-in-out infinite',
      },
      keyframes: {
        'torch-flicker': {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '35%': { opacity: '0.88', filter: 'brightness(1.15)' },
          '70%': { opacity: '0.95', filter: 'brightness(0.95)' },
        },
        'float-mist': {
          '0%, 100%': { transform: 'translateX(0) scaleY(1)', opacity: '0.2' },
          '50%': { transform: 'translateX(-40px) scaleY(1.2)', opacity: '0.35' },
        },
        'sparkle-float': {
          '0%, 100%': { transform: 'translateY(0) scale(0.8)', opacity: '0.3' },
          '50%': { transform: 'translateY(-15px) scale(1.1)', opacity: '0.9' },
        },
      },
    },
  },
  plugins: [],
};
