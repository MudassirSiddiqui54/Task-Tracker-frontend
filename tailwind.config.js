/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],

  theme: {
    extend: {
      colors: {
        neomorph: {
          light: '#f0f0f3',
          dark: '#e0e5ec',
          shadow: '#d1d5db',
        },
        neon: {
          cyan: '#00ffff',
          pink: '#ff00ff',
          lime: '#00ff00',
          purple: '#9d4edd',
          blue: '#0099ff',
        }
      },
      boxShadow: {
        'neomorph': '9px 9px 16px #d1d5db, -9px -9px 16px #ffffff',
        'neomorph-inset': 'inset 9px 9px 16px #d1d5db, inset -9px -9px 16px #ffffff',
        'neon-cyan': '0 0 10px rgba(0, 255, 255, 0.5), 0 0 20px rgba(0, 255, 255, 0.3)',
        'neon-pink': '0 0 10px rgba(255, 0, 255, 0.5), 0 0 20px rgba(255, 0, 255, 0.3)',
        'neon-lime': '0 0 10px rgba(0, 255, 0, 0.5), 0 0 20px rgba(0, 255, 0, 0.3)',
      },
      borderColor: {
        neon: {
          cyan: '#00ffff',
          pink: '#ff00ff',
          lime: '#00ff00',
          purple: '#9d4edd',
        }
      }
    }
  },

  plugins: []
}

