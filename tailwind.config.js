/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          maroon: {
            DEFAULT: '#800000',
            light: '#a30000',
            dark: '#5a0000',
          },
          gold: {
            DEFAULT: '#D4AF37',
            light: '#f3e5ab',
            dark: '#aa7c11',
          },
          dark: '#0a0a0a',
          card: '#141414',
          border: '#262626',
        }
      }
    },
  },
  plugins: [],
}
