/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#17211b', cream: '#f7f5ee', lime: '#c9f06b', coral: '#ff7c68' },
      boxShadow: { card: '0 18px 50px rgba(23, 33, 27, 0.10)' },
    },
  },
  plugins: [],
};
