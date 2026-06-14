/** @type {import('tailwindcss').Config} */
const primeui = require('tailwindcss-primeui');

module.exports = {
  darkMode: ['selector', '[class~="app-dark"]'],
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        // Finance semantics (universal up/down)
        bull: '#16a34a',
        bear: '#dc2626',
        // Brand palette (cream + magenta/plum)
        cream: '#fbf7ef',
        'cream-2': '#f4ecdf',
        ink: '#1f1a17',
        muted: '#6b625b',
        line: '#ecdfd3',
        magenta: '#b21e72',
        plum: {
          from: '#a01a6d',
          mid: '#6d1147',
          to: '#2e0a22',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        card: '1.5rem',
        control: '0.85rem',
      },
    },
  },
  plugins: [primeui],
};
