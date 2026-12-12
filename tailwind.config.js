/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#080C26',
        navy: '#101742',
        card: '#18205C',
        line: '#2E3C96',
        sky: '#2EA8FF',
        sun: '#FFC629',
        pink: '#FF4FA3',
        grape: '#9B6BFF',
        lime: '#4ADE50',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0) rotate(-2deg)' }, '50%': { transform: 'translateY(-14px) rotate(2deg)' } },
        twinkle: { '0%,100%': { opacity: '0.25', transform: 'scale(0.8)' }, '50%': { opacity: '1', transform: 'scale(1.15)' } },
        pop: { '0%': { opacity: '0', transform: 'translate(-50%, -20px) scale(0.8)' }, '15%,85%': { opacity: '1', transform: 'translate(-50%, 0) scale(1)' }, '100%': { opacity: '0', transform: 'translate(-50%, -20px) scale(0.9)' } },
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        twinkle: 'twinkle 2.4s ease-in-out infinite',
        pop: 'pop 3.2s ease forwards',
        blink: 'blink 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
