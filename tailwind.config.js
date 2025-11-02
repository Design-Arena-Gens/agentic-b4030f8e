/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': '#0a0a0a',
        'darker': '#000000',
      },
    },
  },
  plugins: [],
}
