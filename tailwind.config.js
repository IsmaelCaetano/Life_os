/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        slateBrand: {
          50: "#f7f8fa",
          100: "#eef1f6",
          200: "#d8dfeb",
          300: "#bac7dd",
          400: "#98abd0",
          500: "#768fbe",
          600: "#6073a0",
          700: "#4d5c80",
          800: "#3e4a66",
          900: "#323d53"
        }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(24, 39, 75, 0.08)"
      },
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "sans-serif"],
        display: ["Sora", "Manrope", "sans-serif"]
      }
    }
  },
  plugins: []
};
