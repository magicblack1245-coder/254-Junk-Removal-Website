/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F15A24',
          'orange-dark': '#D64816',
          black: '#171717',
          charcoal: '#292929',
          gray: '#F3F3F3',
        },
      },
      fontFamily: {
        display: ['"Archivo"', 'Arial Black', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
