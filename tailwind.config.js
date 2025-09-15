import {heroui} from "@heroui/theme"

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      colors: {
        'primary': '#8A2BE2', // Roxo (Blue Violet)
        'secondary': '#00b3b3', // Ciano
        'success': '#FF69B4', // Rosa (Hot Pink)
      },
    },
    darkMode: "class",
    plugins: [heroui()],
  }
}
module.exports = config;