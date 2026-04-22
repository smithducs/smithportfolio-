/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pearl: '#F8F8F6',
        charcoal: '#1a1a1a',
        warmgray: '#e0e0db',
        accent: '#c9a962',
        // Dark mode palette
        'dm-bg':      '#0f0f0f',
        'dm-surface': '#1a1a1a',
        'dm-card':    '#1e1e1e',
        'dm-border':  '#2a2a2a',
        'dm-text':    '#e8e8e6',
        'dm-muted':   '#888886',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
