/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary-golden": "#d4ad68",
      },
      fontFamily: {
        body: ["Manrope", "sans-serif"],
        subheading: ["Jost", "sans-serif"], //subheading
        heading: ["Noto Sans Display", "sans-serif"], //heading
        italicheading: ["Pinyon Script", "cursive"], //italic heading
        footer: ["Shocka Serif", "serif"], //footer
        "footer-small": ["DM Sans", "sans-serif"], //footer small
      },
    },
  },
  plugins: [],
};
