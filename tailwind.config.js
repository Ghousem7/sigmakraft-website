/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17143A',
        sun: '#FFCF33',
        sky: '#1F9DFF',
        mint: '#9DF0D0',
        rose: '#FFC4DC',
        lilac: '#CDB8FF',
      },
      fontFamily: {
        display: ['"Bagel Fat One"', 'system-ui', 'sans-serif'],
        sans: ['"Onest Variable"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        pop: { '0%': { opacity: '0', transform: 'translate(-50%, -20px) scale(0.8)' }, '15%,85%': { opacity: '1', transform: 'translate(-50%, 0) scale(1)' }, '100%': { opacity: '0', transform: 'translate(-50%, -20px) scale(0.9)' } },
      },
      animation: {
        pop: 'pop 3.2s ease forwards',
      },
    },
  },
  plugins: [],
}
