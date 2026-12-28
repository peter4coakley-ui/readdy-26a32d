/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0C151D",
        navy: "#16222E",
        steel: "#2A3B49",
        brand: "#1E7FBF",
        "brand-dark": "#166A9F",
        "brand-light": "#5AA9D6",
        accent: "#3FA9D8",
        silver: "#C9D4DE",
        mist: "#F1F5F8",
        line: "#DDE6ED",
        body: "#33414D",
        muted: "#6B7C8C",
      },
      fontFamily: {
        sans: ["Barlow", "system-ui", "sans-serif"],
        display: ["Archivo", "Barlow", "sans-serif"],
      },
    },
  },
  plugins: [],
};