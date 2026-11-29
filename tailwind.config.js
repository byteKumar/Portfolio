/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");

// Theme tokens live in src/app/globals.css as RGB triplets, so every colour
// below supports Tailwind's opacity modifier (bg-ink/10, border-line, ...).
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      black: colors.black,
      white: colors.white,
      // The older Amazon and Hydrow story components use gray-*; a warm scale
      // keeps them in the same family as the rest of the site.
      gray: colors.stone,
      blue: colors.amber,
      green: colors.emerald,
      red: colors.red,
      amber: colors.amber,
      emerald: colors.emerald,
      bg: token("bg"),
      surface: token("surface"),
      card: token("card"),
      ink: token("ink"),
      muted: token("muted"),
      line: token("line"),
      accent: token("accent"),
      "accent-ink": token("accent-ink"),
      screen: token("screen"),
    },
    extend: {
      // Tailwind 3.3 has no 15/35/45/55/65 steps; the site uses them for hairlines.
      opacity: { 15: "0.15", 35: "0.35", 45: "0.45", 55: "0.55", 65: "0.65" },
      fontFamily: {
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      maxWidth: {
        wrap: "1200px",
      },
      borderRadius: {
        card: "18px",
      },
      height: {
        "revert-layer": "revert-layer",
        inherit: "inherit",
      },
    },
  },
  plugins: [],
};
