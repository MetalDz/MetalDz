/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: '#7C6A3E',
        charcoal: '#4B4B4B',
        'text-weak': '#6B6B6B',
        accent: '#C1B285',
        'stroke-accent': '#C1B285',
        'stroke-light': '#E4DFC7',
        fill: '#F9F9F6',
      },
      fontFamily: {
        poppins: ['Poppins', 'Montserrat', 'sans-serif'],
        body: ['Open Sans', 'Lato', 'sans-serif'],
      },
      maxWidth: {
        site: '1200px',
      },
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [],
}