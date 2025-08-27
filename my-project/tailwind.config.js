/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",  // 👈 обязательно для Vite + TS
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
