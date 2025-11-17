/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./versionA.html",
    "./versionB.html",
    "./edge-computing.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'vibrant': {
          'cyan': '#7DFAFF',
          'blue': '#3300FF',
          'yellow': '#FFEC00',
          'orange': '#FF4910',
          'turquoise': '#1BEDCA',
          'pink': '#FF01F6',
          // Lighter variants for backgrounds
          'cyan-light': '#B3FDFF',
          'blue-light': '#8066FF',
          'yellow-light': '#FFF566',
          'orange-light': '#FF7A40',
          'turquoise-light': '#5DF5E8',
          'pink-light': '#FF4DF9',
          // Darker variants for text/contrast
          'cyan-dark': '#4DF8FF',
          'blue-dark': '#2600CC',
          'yellow-dark': '#CCBD00',
          'orange-dark': '#CC3A0D',
          'turquoise-dark': '#15BEA8',
          'pink-dark': '#CC01C5',
        }
      },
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

