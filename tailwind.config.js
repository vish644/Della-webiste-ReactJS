/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        body: ["Manrope", "sans-serif"],
        subheading: ["Jost", "sans-serif"], //subheading
        heading: ["Noto Sans Display", "sans-serif"], //heading
        italicheading: ["Pinyon Script", "cursive"], //italic heading
      },
    },
  },
  plugins: [],
};
