/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#fbf9f6',
          100: '#f6f0e6',
          200: '#efe5d2',
          300: '#e6d6b8',
          400: '#dcc6a0',
          500: '#c6b18d',
        },
        ink: '#2a2a2a',
        gold: '#c8a24d',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography'), require('@tailwindcss/forms')],
}

