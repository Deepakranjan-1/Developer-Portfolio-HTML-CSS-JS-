/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        background: {
          DEFAULT: '#05050A',
          light: '#F8FAFC',
        },
        surface: {
          DEFAULT: '#0F0F16',
          light: '#FFFFFF',
        },
        primary: {
          DEFAULT: '#8B5CF6',
          light: '#7C3AED',
        },
        accent: {
          DEFAULT: '#38BDF8',
          light: '#0EA5E9'
        },
      },
      animation: {
        'blob': 'blob 7s infinite',
        'spin-slow': 'spin 15s linear infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        }
      }
    },
  },
  plugins: [],
}
