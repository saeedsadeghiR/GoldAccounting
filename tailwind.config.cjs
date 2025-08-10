/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazirmatn', 'sans-serif'],
        sahel: ['Sahel', 'sans-serif'],
        shabnam: ['Shabnam', 'sans-serif'],
      },
      colors: {
        gold: "#D4AF37",
        cream: "#FFF8E1",
        darkBrown: "#4E342E",
        lightBrown: "#BCAAA4",
        copper: "#B87333",
        dark: "#1E1E1E",
        primary: "#C28800",      // طلایی گرم
        secondary: "#f5deb3",    // گندمی روشن
        accent: "#8B4513",       // قهوه‌ای تیره
      },
      backgroundImage: {
        'gold-pattern': "url('/src/assets/bg/gold-texture.jpg')",
      },
      animation: {
        fade: "fadeIn 0.5s ease-in-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwind-scrollbar'),
    require('tailwindcss-rtl'),
  ],
  darkMode: 'class',
}
