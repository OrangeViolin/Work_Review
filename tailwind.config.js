/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}', './index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FDF9E8',
          100: '#FBF1C8',
          200: '#F8E39A',
          300: '#F1CC74',
          400: '#E8B84B',
          500: '#D49E2A',
          600: '#B68320',
          700: '#8F6418',
          800: '#6A4A13',
          900: '#4A330E',
        },
        paper: {
          bg: '#FBF7E9',
          card: '#FEFCF6',
          sidebar: '#FAF6EE',
          ink: '#4A3A28',
          'ink-light': '#8A7A68',
          border: '#C8B8A0',
          'border-light': '#E5D8BE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
