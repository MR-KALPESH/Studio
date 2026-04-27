

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          300: '#dec395',
          400: '#cfa86f',
          500: '#b98a43',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
      boxShadow: {
        soft: '0 24px 80px rgba(0, 0, 0, 0.35)',
      },
      keyframes: {
        loader: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
      },
      animation: {
        loader: 'loader 1.2s ease-out forwards',
      },
    },
  },
  plugins: [],
}
