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
        brand: '#c9a44c',
        charcoal: '#0b0c0e',
        'text-weak': '#b3b0a6',
        accent: '#e6c87a',
        'stroke-accent': '#e6c87a',
        'stroke-light': 'rgba(242,239,231,0.1)',
        fill: '#141519',
      },
      fontFamily: {
        poppins: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        body: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        site: '1180px',
      },
      spacing: {
        18: '4.5rem',
      },
    },
  },
  plugins: [],
}