/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./versionA.html",
    "./versionB.html",
    "./edge-computing.html",
    "./cloudbrute.html",
    "./infrastructure.html",
    "./terraform-security.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brutal': {
          'red': '#E63946',
          'cream': '#F1FAEE',
          'yellow': '#F1C40F',
          'gray': '#D8E2DC',
          'sky': '#A8DADC',
          'blue': '#457B9D',
          'navy': '#1D3557',
          'orange-light': '#F9C74F',
          'orange': '#F3722C',
          'teal': '#2A9D8F',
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

