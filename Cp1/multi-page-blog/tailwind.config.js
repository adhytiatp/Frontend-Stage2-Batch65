/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // 1. Extend Warna
      colors: {
        brand: {
          light: "#fefcbf", // kuning muda
          DEFAULT: "#ecc94b", // kuning
          dark: "#b7791f", // kuning tua
        },
      },
      // 2. Extend Font Family
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Merriweather", "serif"],
      },
      // 3. Extend Spacing
      spacing: {
        128: "32rem",
        144: "36rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
