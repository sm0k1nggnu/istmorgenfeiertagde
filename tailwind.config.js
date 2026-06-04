/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-rubik)", "sans-serif"],
        lobster: ["var(--font-lobster)", "cursive"],
      },
      colors: {
        brand: {
          yellow: "#ffc600",
          red: "#e55643",
          green: "#2b9f5e",
          yellow2: "#f1c83c",
          shadow: "#533d4a",
        },
      },
      boxShadow: {
        holiday: "6px 6px 0 0 #533d4a",
        soft: "0 1px 3px 0 rgb(83 61 74 / 0.08), 0 1px 2px -1px rgb(83 61 74 / 0.08)",
      },
    },
  },
  plugins: [],
};
