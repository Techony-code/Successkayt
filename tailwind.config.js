/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#14532d",   // deep green
        secondary: "#0f172a", // navy blue
        accent: "#f59e0b",    // gold
      },
    },
  },
  plugins: [],
}