/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["IBM Plex Sans", "Segoe UI", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      colors: {
        lunar: {
          950: "#07080c",
          900: "#10131a",
          800: "#1a2030",
          700: "#2a3348",
        },
      },
    },
  },
  plugins: [],
};
