/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B6B",
        secondary: "#FFD93D",
        accent: "#6BCB77",
        background: "#F7F9FF",
      },
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
        heading: ['Fredoka One', 'cursive'],
      }
    },
  },
  plugins: [],
}
