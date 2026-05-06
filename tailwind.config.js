/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "primary-gradient": "linear-gradient(to right, #d4ad68, #aa7215)",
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
