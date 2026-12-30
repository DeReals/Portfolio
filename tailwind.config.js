/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#060A14",
        surface: "#0D1526",
        surface2: "#111B31",
        border: "#1C2740",
        text: "#E6EDF7",
        muted: "#8B98B5",
        accent: "#64FFDA",
        indigo: "#818CF8",
        success: "#4ADE80",
      },
      fontFamily: {
        display: ["var(--font-space)"],
        body: ["var(--font-inter)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
