/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8BD3A8", // verde claro principal
        secondary: "#2D6A4F", // verde escuro de contraste
      },
    },
  },
  plugins: [],
}
