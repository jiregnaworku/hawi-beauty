/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        premium: {
          bg: "#0B0B0B",
          section: "#181818",
          ivory: "#F8F8F5",
          gold: "#C8A96A",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        "soft-lg": "0 10px 30px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "hero-luxury":
          "linear-gradient(180deg, rgba(11,11,11,0.18), rgba(11,11,11,0.82))",
      },
    },
  },
  plugins: [],
};
