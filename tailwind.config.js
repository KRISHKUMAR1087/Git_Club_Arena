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
        heading: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
      },
      colors: {
        navy: {
          950: '#060a17',
          900: '#0f182e',
          850: '#162242',
          800: '#1e293b',
          700: '#334155',
        },
        gold: {
          300: '#fef08a',
          400: '#fde047',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        parchment: {
          100: '#f7f1e1',
          200: '#e8d9b0',
          300: '#d9c595',
          800: '#231e15',
          900: '#18140d',
        },
        crimson: {
          500: '#ef4444',
          700: '#b91c1c',
          900: '#7f1d1d',
        },
        moonlit: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        },
        ink: {
          950: '#060a17',
          900: '#0f182e',
          850: '#162242',
          800: '#1e293b',
          700: '#334155',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#f8fafc',
        }
      },
      boxShadow: {
        'torch': '0 4px 20px rgba(245, 158, 11, 0.25)',
        'moonlit': '0 4px 20px rgba(59, 130, 246, 0.2)',
        'gothic': '0 10px 30px rgba(0, 0, 0, 0.7)',
      },
    },
  },
  plugins: [],
};
