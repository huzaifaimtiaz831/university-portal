/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkblue: {
          900: '#0a1128', // Very dark blue for sleek backgrounds
          800: '#16425b',
          400: '#3a86ff', // Neon blue accents
        }
      }
    },
  },
  plugins: [],
}