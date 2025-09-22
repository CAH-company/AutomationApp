/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  theme: {
    extend: {
      colors: {
        brand: "#4c8bf5",   // główny kolor (zamiast czarnego)
        accent: "#00d0f5",  // drugi z logo
      }
    },
  },
  plugins: [],
}
