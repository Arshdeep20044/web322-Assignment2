/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.ejs",
    "./views/*.ejs",
    "./public/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#38bdf8",   // sky blue
        dark: "#0f172a",      // navy/dark slate
        light: "#f1f5f9"      // light background
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        climateblue: {
          "primary": "#38bdf8",
          "secondary": "#0284c7",
          "accent": "#0ea5e9",
          "neutral": "#0f172a",
          "base-100": "#f1f5f9",
          "info": "#3abff8",
          "success": "#22c55e",
          "warning": "#fbbf24",
          "error": "#ef4444",
        },
      },
    ],
  },
};
