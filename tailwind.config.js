/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { brandA: "#667eea", brandB: "#764ba2" }
    }
  },
  plugins: []
};
