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
          950: '#040714',
          900: '#0a1026',
          850: '#0f1738',
          800: '#18234d',
          700: '#25356e',
          600: '#3b4d8c',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#f1f5f9',
          50: '#f8fafc',
        },
        gold: {
          100: '#fffbeb',
          200: '#fef3c7',
          300: '#fde68a',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        parchment: {
          50: '#fbf8ee',
          100: '#f5edd4',
          200: '#ebdbab',
          300: '#dec37b',
          800: '#221908',
          900: '#140e04',
        },
        flame: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
        crimson: {
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        moonlit: {
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          950: '#081a3e',
        },
        ink: {
          950: '#040714',
          900: '#0a1026',
          850: '#0f1738',
          800: '#18234d',
          700: '#25356e',
          500: '#64748b',
          400: '#94a3b8',
          300: '#cbd5e1',
          200: '#e2e8f0',
          100: '#f8fafc',
        }
      },
      boxShadow: {
        'torch': '0 0 25px rgba(250, 204, 21, 0.25)',
        'torch-lg': '0 0 40px rgba(250, 204, 21, 0.35)',
        'moonlit': '0 0 25px rgba(59, 130, 246, 0.25)',
        'gothic': '0 12px 36px rgba(0, 0, 0, 0.75)',
        'emerald-glow': '0 0 25px rgba(16, 185, 129, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};
