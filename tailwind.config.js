/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./versionA.html",
    "./versionB.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'pulse': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-delayed': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite 1s',
      },
      keyframes: {
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        }
      }
    },
  },
  plugins: [],
}

