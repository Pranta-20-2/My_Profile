/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        bodyFont: ["Poppins", "sans-serif"],
        titleFont: ["Montserrat", "sans-serif"],
      },
      screens: {
        xs: "320px",
        sm: "375px",
        sml: "500px",
        md: "667px",
        mdl: "768px",
        lg: "960px",
        lgl: "1024px",
        xl: "1280px",
      },
      colors: {
        bodyColor: "#F6F5F3",
        lightText: "#1F1F1F",
        mutedText: "#727272",
        surface: "#E0DDD8",
        boxBg: "#E0DDD8",
        designColor: "#E0A028",
      },
      boxShadow: {
        shadowOne: "0 0 0 1px #E0DDD8",
      },
    },
  },
  plugins: [
    require('daisyui'),
  ],
};
