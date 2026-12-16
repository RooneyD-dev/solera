/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F5F1E8',
        'soft-sand': '#D9CBB5',
        forest: '#203C35',
        'ocean-slate': '#526E70',
        'muted-champagne': '#B69B70',
        charcoal: '#252724',
        white: '#FFFFFF',
      },
    },
  },
  plugins: [],
}